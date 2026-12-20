const levelbar=$('#levels'),callouts=$('#callouts'),hints=$('#hint')
const originalHint=hints.innerHTML
const stages=['','capillaries','cell','blood']
const partFacts={
 nucleus:'النواة فيها معظم المادة الوراثية، وبتشارك في تنظيم شغل الخلية.',
 mito:'الميتوكوندريا بتساعد الخلية تنتج الطاقة اللي محتاجاها.',
 membrane:'الغشاء بيفصل جوه الخلية عن اللي حواليها وبينظم دخول وخروج المواد.',
 fibers:'التخطيط ده ناتج عن ترتيب خيوط البروتين المسؤولة عن الانقباض.',
 edge:'الحافة أسمك من النص، وده بيدي الكرية شكل القرص المقعر.',
 shape:'الوسط أرفع من الأطراف. الشكل ده بيزود مساحة السطح بالنسبة لحجم الكرية.',
 branch:'الزوائد امتدادات من جسم الخلية. شكلها ووظيفتها بيختلفوا حسب نوع الخلية.',
 fringe:'الزوائد دي موجودة على السطح المواجه للتجويف.',
 granules:'الحبيبات بتخزن مواد بتفرزها الخلية وقت ما تحتاجها.'
}
function microCard(){
 const tissue=tissueMap[active]
 let page=micro===1?{ar:tissue.ar,en:'Microcirculation',info:tissue.info}:cellInfo[microKind]
 const r=histRefs[microKind]||histRefs[tissue.kind]
 let link=r?ref(histBase+r,'شوف النسيج تحت الميكروسكوب'):''
 if(tissue.kind==='lens')link=ref('https://pmc.ncbi.nlm.nih.gov/articles/PMC2919496/','تركيب عدسة العين')
 if(micro===1&&tissue.kind!=='endo')link+=ref(histBase+histRefs.endo,'شريحة لشعيرات دموية')
 let controls=micro===1?'<button class="inspect" data-level="2">'+icon('magnify')+'كبّر الخلية</button><button data-level="3">كرية دم حمرا</button>':
 (microKind==='rbc'?'<button data-level="2">'+cellInfo[tissue.kind].ar+'</button>':tissue.bed!=='none'?'<button data-level="3">شوف كرية دم حمرا</button>':'')
 card.innerHTML='<div class="toprow"><button data-level="0" class="category">'+parts[active].ar+'</button><button id="dismiss" aria-label="خبي الشرح">'+icon('x')+'</button></div><h1>'+page.ar+'</h1><div class="en" lang="en">'+page.en+'</div><div class="audioRow"><button id="say">'+icon('sound')+'اسمع الشرح</button></div><div id="speechNote" role="status"></div><p>'+page.info+'</p><div id="fact" role="status"></div><div class="microActions">'+controls+'</div><small>نموذج تعليمي مكبّر. الألوان والمقاسات والحركة تقريبية.</small><details><summary>المراجع '+icon('chev')+'</summary>'+link+ref('https://openstax.org/books/anatomy-and-physiology-2e/pages/20-1-structure-and-function-of-blood-vessels','تركيب الأوعية · OpenStax')+'</details>'
 toggleInfo(true);card.scrollTop=0;syncSpeech();
}
function changeLevel(n,fast=false){
 if(active==='body'||!models.length)return
 let t=tissueMap[active]
 if(!t)return
 if(t.bed==='none'&&(n===1||n===3))n=2
 stopSpeech();focusPart='';rendered=null
 const previous=micro
 micro=n;microKind=n===3?'rbc':t.kind
 document.body.classList.toggle('micro',!!micro)
 callouts.replaceChildren()
 if(n===0){
  detail();setup();soloText()
 }else{
  specimen=n===1?capillaryBed(t.bed):cellModel(microKind)
  models=specimen.items.sort((a,b)=>a.type-b.type)
  bounds={mid:[0,0,0],span:[specimen.span,specimen.span,specimen.span]}
  selected=[];microCard();$('#single').hidden=true;reset()
  for(let {text,part} of specimen.marks){
   callouts.insertAdjacentHTML('beforeend','<button data-structure="'+part+'">'+text+'</button><svg><path/><circle r="7"/><circle r="3"/></svg>')
  }
 }
 if(!fast&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  canvas.getAnimations().forEach(a=>a.cancel())
  canvas.animate([{opacity:.16,transform:'scale('+(micro>previous?.81:1.13)+')'},{opacity:1,transform:'scale(1)'}],{duration:380,easing:'ease-out'})
 }
 history.replaceState(null,'','#'+active+(n?'/'+stages[n]:''))
 document.title=(n?$('article h1').textContent+' · ':'')+parts[active].ar+' · أطلس جسم الإنسان بالمصري'
 syncControls();schedule()
}
function updateLevels(){
 const t=tissueMap[active]
 levelbar.hidden=!t
 if(!t){hints.innerHTML=originalHint;return}
 for(let b of levelbar.children){
  const k=Number(b.dataset.level)
  b.hidden=k===1&&t.bed==='none'
  b.setAttribute('aria-pressed',k===Math.min(2,micro))
 }
 $('#levelCap span').textContent=active==='valves'?'حول الصمام':'الشعيرات'
 hints.innerHTML=micro===1?'كبّر تاني عشان تشوف الخلية':micro?'اسحب عشان تلف الخلية ودوس على أي تسمية':t.bed==='none'?'العدسة مفيهاش أوعية. كبّر عشان تشوف الخلية':'كبّر عشان تشوف الشعيرات وبعدين الخلية'
}
function updateCallouts(){
 if(!micro)return
 let {w,h}=cam,last={}
 specimen.marks.forEach(({p,dir,dy},i)=>{
  let a=microKind==='heart'&&micro===2?pulse:0
  let [x,y]=project([p[0]*(1-a*.062),p[1]*(1+a*.048),p[2]*(1+a*.038)]),b=callouts.children[2*i],s=b.nextElementSibling
  let by=Math.max(22,Math.min(h-23,y+dy*h)),bx=dir<0?5:w-b.offsetWidth-5
  if(last[dir]!==undefined&&Math.abs(last[dir]-by)<41)by=last[dir]+41<h-20?last[dir]+41:last[dir]-41
  last[dir]=by
  let ex=dir<0?bx+b.offsetWidth+6:bx-6,dist=dir*(ex-x)
  b.style.visibility=s.style.visibility=dist<10||x<0||x>w||y<0||y>h?'hidden':'visible'
  b.style.left=bx+'px';b.style.top=by+'px'
  s.children[0].setAttribute('d','M'+x+' '+y+' L'+(x+dir*Math.min(dist*.68,Math.abs(by-y)))+' '+by+' H'+ex)
  for(const c of s.querySelectorAll('circle')){c.setAttribute('cx',x);c.setAttribute('cy',y)}
 })
}
function inspectPart(name){
 if(micro===1){changeLevel(name==='rbc'?3:2);return}
 if(micro===3&&name==='rbc')name='shape'
 if(!partFacts[name])return
 stopSpeech();focusPart=focusPart===name?'':name;syncSpeech()
 $('#fact').textContent=partFacts[focusPart]||''
 for(const b of callouts.querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.structure===focusPart)
 if(focusPart){toggleInfo(true);$('#fact').scrollIntoView({block:'nearest'})}
 schedule()
}
function microAppearance(m){
 let shift=m.flow?m.flow((ticks*m.velocity+m.phase)%1):[0,0,0]
 let rgb=m.rgb
 if(focusPart===m.part)rgb=rgb.map(x=>Math.min(255,x*1.36+18))
 let k=microKind==='heart'&&micro===2?pulse:0
 return {rgb,shift,type:m.type,scale:[1-k*.062,1+k*.048,1+k*.038],turn:m.flow?.14*sin(3*ticks+m.phase*8):0,base:[0,0,0],sel:true,ghost:false}
}
function microMagnify(f,fast){
 let t=tissueMap[active]
 const n=zoom*f
 if(!t||!models.length)return false
 if(f>1&&micro<2&&n>=(micro===0?2.45:1.81)){
  changeLevel(micro+1,fast);return true
 }
 if(micro&&f<1&&n<.73){
  changeLevel(micro===1||t.bed==='none'?0:1,fast);return true
 }
 return false
}
