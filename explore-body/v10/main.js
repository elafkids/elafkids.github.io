$('#zones4').innerHTML=regions4.slice(0,7).map(([key,title],i)=>'<button data-region="'+i+'">'+([0,3].includes(i)?'<span class="long4">'+title+'</span><span class="short4">'+(i?'البطن':'الكل')+'</span>':title)+'</button>').join('')
let active,sex='M',solo=false,brainData,bodyData,navOpen,expanded=false,historyIds=[],revision=0,sysChoice=-1
const mobile=matchMedia('(max-width:760px)'),nav=$('#nav'),card=$('#card'),load=$('#loading'),q=$('#q')
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const ref=(url,name)=>'<a target="_blank" rel="noopener" href="'+url+'">'+name+'</a>'
const gotoBtn=(id,cls='item',text=parts[id].ar)=>'<button class="'+cls+'" data-go="'+id+'">'+text+'</button>'
const allowed=visibleSex
function route(id,remember=true,sys=-1){
 const prevRoute=active+(micro?'/'+stages[micro]:'')
 if(active==='body'&&models.length)atlasPose={zoom,yaw,pitch,dx,dy}
 let [baseId,layer,zone]=id.split('/')
 id=baseId;levelWanted=Math.max(0,stages.indexOf(layer))
 micro=0;microKind='';focusPart='';specimen=null;callouts.replaceChildren();document.body.classList.remove('micro')
 if(!Object.hasOwn(parts,id))id='body'
 if(id==='body'){
  if(layer||!depth4.length||active==='body'&&remember){choose4(layer);if(zone)region4=Math.max(0,regions4.findIndex(v=>v[0]===zone));atlasPose=null}
  if(mark4&&!allowed(mark4))mark4=''
  master=null
 }
 if(active&&id!==active&&remember)historyIds.push(prevRoute)
 sysChoice=sys
 if(!allowed(id))sex=sex==='M'?'F':'M'
 if(location.hash!=='#'+id)history.replaceState(null,'','#'+id)
 cut=false;stopSpeech();active=id;document.body.classList.toggle('overview',active==='body');expanded=false;solo=internal.includes(active)||['lens','retina','ligaments','optic','gallbladder','patella'].includes(id)
 navOpen=!mobile.matches
 document.title=parts[id].ar+' · أطلس جسم الإنسان بالمصري'
 update()
}
function toggleNav(open){navOpen=open;nav.hidden=!open;$('#showNav').hidden=open;$('#showNav span').textContent=active==='body'?'الطبقات':'الأجزاء';if(active==='body')$('#bones').setAttribute('aria-pressed',open)}
function toggleInfo(open){card.hidden=!open;$('#showInfo').hidden=open||active==='body'}
function systemIndex(){return sysChoice>=0?sysChoice:systems.findIndex(x=>x.ids.includes(active))}
function list(){
 let all=active==='body'
 let top='<div class="toprow">'+(all?'<span class="category">أجهزة الجسم</span>':'<button id="back">رجوع</button>'+gotoBtn('body','',icon('person')+'الجسم كله'))+'<button id="fold" aria-label="اقفل القائمة">'+icon(mobile.matches?'x':'panel')+'</button></div>'
 if(all){
 nav.innerHTML=panel4()
 }else{
 let ids=systems[systemIndex()].ids.filter(id=>id!==active&&allowed(id)&&(active==='brain'||id!=='brain'))
 if(ids.length<4)ids=[...new Set([...ids,...['heart','lungs','brain','liver','kidneys','eye','muscle','pelvis'].filter(id=>id!==active)])].slice(0,6)
 nav.innerHTML=top+'<div class="caption">أجزاء مرتبطة</div>'+ids.slice(0,expanded?ids.length:8).map(id=>gotoBtn(id)).join('')+(ids.length>8?'<button class="more" aria-expanded="'+expanded+'">'+(expanded?'اعرض أقل':'أجزاء تانية')+icon('chev')+'</button>':'')
 }
 toggleNav(navOpen)
}
function detail(){
 let p=parts[active],b=neuro.includes(active),all=active==='body'
 if(all){card.innerHTML='';toggleInfo(false);return}
 let links=b?ref('https://www.hopkinsmedicine.org/health/conditions-and-diseases/anatomy-of-the-brain','تشريح المخ · جونز هوبكنز')+ref('https://pmc.ncbi.nlm.nih.gov/articles/PMC6754743/','مناطق اللغة والحركة في المخ'):ref('https://my.clevelandclinic.org/health/body/human-body-anatomy','جسم الإنسان · كليفلاند كلينك')
 if(['heart','ca','valves','atria','left-ventricle','right-ventricle'].includes(active))links+=ref('https://www.nhlbi.nih.gov/health/heart/blood-flow','الدم وصمامات القلب · NHLBI')
 if(sheet7.includes(active))links+=ref('https://www.ncbi.nlm.nih.gov/books/NBK519558/','تشريح الحجاب الحاجز · NCBI')
 if(active==='pericardium')links+=ref('https://teachmeanatomy.info/thorax/areas/middle-mediastinum/','المنصف الأوسط · TeachMeAnatomy')
 if(active==='thyroid')links+=ref('https://teachmeanatomy.info/neck/viscera/thyroid-gland/','الغدة الدرقية · TeachMeAnatomy')
 if(['lungs','trachea','bronchi'].includes(active))links+=ref('https://my.clevelandclinic.org/health/body/21607-bronchi','الشعب الهوائية · كليفلاند كلينك')
 if(['stomach','esophagus'].includes(active))links+=ref('https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works','الهضم · NIDDK')
 if(['skull','ribs','spine'].includes(active))links+=ref('https://my.clevelandclinic.org/health/body/22344-axial-skeleton','الهيكل المحوري · كليفلاند كلينك')
 for(const url of atlasStoryRefs[active]||[]){if(!links.includes(url))links+=ref(url,'مرجع الشرح · '+new URL(url).hostname.replace(/^www\./,''));}
 let parent=b&&active!=='brain'?'brain':'body'
 card.innerHTML='<div class="toprow"><span class="category">'+systems[systemIndex()].title+'</span><button id="dismiss" aria-label="خبي الشرح">'+icon('x')+'</button></div><h1 class="'+(p.ar.length>16?'long':'')+'">'+p.ar+'</h1><div class="en" lang="en">'+p.en+'</div><div class="audioRow"><button id="say">'+icon('sound')+'اسمع الشرح</button><span id="phase"></span></div><div id="speechNote" role="status"></div><p>'+p.info+'</p><details><summary>المصادر '+icon('chev')+'</summary>'+links+'<button id="credits">مصادر المجسمات والحقوق</button></details>'+gotoBtn(parent,'parent',icon(parent==='brain'?'cube':'person')+(parent==='brain'?'المخ كله':'الجسم كله'))
 if(['brainstem','muscle','right-ventricle','left-ventricle','valves','pyramids'].includes(active)||layerSets.some(set=>set.includes(active)))card.insertAdjacentHTML('beforeend','<button id="position4">'+icon('person')+'مكانه في الجسم</button>')
 if(active==='lens')card.querySelector('p').insertAdjacentHTML('afterend','<p class="noBed">العدسة السليمة مفيهاش شعيرات دموية. كبّر عشان تشوف خلية من بطانتها الأمامية.</p>')
 if(sheet7.includes(active))$('.audioRow').insertAdjacentHTML('afterend','<button class="link8" data-go="body/section">شوف المقطع مع الكبد والرئتين</button><button class="link8" data-go="body/domes">الفتحات والوتر المركزي</button>')
 if(['prostate','urethra','bladder','rectum','uterus'].includes(active))$('.audioRow').insertAdjacentHTML('afterend','<button class="link8" data-go="body/midpelvis">شوف المقطع الطولي للحوض</button>')
 if(active==='pericardium')$('.audioRow').insertAdjacentHTML('afterend','<button class="link8" data-go="body/window">افتح نافذة في التامور</button>')
 if(reveal[active])$('.audioRow').insertAdjacentHTML('afterend','<button id="reveal">'+icon('layers')+'<span></span></button>')
 toggleInfo(true);card.scrollTop=0;syncSpeech();
}
function soloText(){
 $('#single').hidden=bodyTypes.has(active)||cut||['body','brain','skin'].includes(active)||(!solo&&models.length===1)
 $('#single span').textContent=solo?'شوف مكانه':'اعرضه لوحده'
 $('#single').setAttribute('aria-pressed',solo)
}
const initialLoad7=load.innerHTML
function beginProgress7(){
 if(!load.querySelector('progress'))load.innerHTML=initialLoad7
 const meter=$('#progress7'),label=$('#percent7'),phase=$('#stage7')
 const full=active==='body'||bodyTypes.has(active)&&!usingReference8()
 pending7=active==='body'?required10():[...(neuro.includes(active)?['brain']:[]),...(full?['organs','frame','vessels','tracts','fibres']:neuro.includes(active)?[]:[sex]),...((active==='pyramids'||active==='kidneys'&&cut||['bronchi','trachea'].includes(active))?['inner'+sex]:[])]
 const total=pending7.reduce((a,k)=>a+lengths7[k],0)
 let last=-1
 progressHook7=()=>{
  let size=pending7.reduce((a,k)=>a+(received7[k]||0),0)
  const pct=total?Math.min(100,Math.floor((active==='body'?95:100)*size/total)):100
  if(last===pct)return
  last=pct;meter.value=pct;label.textContent=pct+'%'
  phase.textContent=pct===(active==='body'?95:100)?'تركيب المجسم':'تحميل المجسم'
 }
 progressHook7()
}
async function update(){
 const rev=++revision;models=[];rendered=null;pins.hidden=true
 if(active==='body'){renderPins();updateWaves();$('.trace b').textContent=bpm9;$('.breathing b').textContent=rpm9}
 document.querySelectorAll('[data-sex]').forEach(btn=>btn.setAttribute('aria-pressed',sex===btn.dataset.sex))
 list();detail();syncControls();nav.scrollTop=0
 tag.hidden=true;locator.style.display="none";load.hidden=false;beginProgress7();canvas.style.visibility='hidden';$('#single').hidden=true
 try{
 let [a,b,inner]=await Promise.all([neuro.includes(active)?dataset('brain'):null,active==='body'||bodyTypes.has(active)&&!usingReference8()?load4():neuro.includes(active)?null:dataset(sex),(active==='pyramids'||active==='kidneys'&&cut||['bronchi','trachea'].includes(active))?dataset('inner'+sex):[]])
 if(rev!==revision)return
 brainData=a;bodyData=b?.concat(inner)
 if(active==='body'){
  if(required10().some(f=>!b?.packs?.has(f))){update();return}
  $('#progress7').value=98;$('#percent7').textContent='98%';$('#stage7').textContent='رسم الجسم'
 }
 setup();soloText();progressHook7=null;if(levelWanted)changeLevel(levelWanted)
 const revealFrame8=()=>{if(rev!==revision)return;if(!rendered){requestAnimationFrame(revealFrame8);return}if(active==='body'){
   $('#progress7').value=100;$('#percent7').textContent='100%';$('#stage7').textContent='المجسم جاهز'
   stamp4='';schedule()
  }
  canvas.style.visibility='';load.hidden=true}
 requestAnimationFrame(revealFrame8)
 }catch(e){if(rev!==revision)return;progressHook7=null;console.error(e);load.innerHTML='<button id="retry">المجسم محملش، جرب تاني</button>'}
}
function toggleSolo(){cut=false;if(!models.length||$('#single').hidden)return;solo=!solo;setup();soloText()}
const normalize=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[ً-ْـ]/g,'').trim()
function results(){
 let query=normalize(q.value),found=Object.values(parts).filter(p=>normalize([p.ar,p.en,p.alias,p.id,...systems.filter(x=>x.ids.includes(p.id)).map(s=>s.title)].join(' ')).includes(query))
 $('#hits').innerHTML=found.map(p=>gotoBtn(p.id,'',p.ar+'<small lang="en">'+p.en+'</small>')).join('')||'<p>مفيش نتيجة بالاسم ده. جرب كلمة أقصر.</p>'
 $('#hits').scrollTop=0
}
function search(){q.value='';results();$('#lookup').showModal();q.focus()}
q.oninput=results
q.onkeydown=e=>{if(e.key==='Enter')$('#hits button')?.click()}
document.addEventListener('click',e=>{
 const target=e.target.closest('button')
 if(!target){
 if(e.target.tagName==='DIALOG')e.target.close()
 if(mobile.matches&&navOpen&&!nav.contains(e.target))toggleNav(false)
 return
 }
 const {go,system,sex:chosen,close}=target.dataset
 if(close!==undefined||go)target.closest('dialog')?.close()
 if(target.dataset.level!=null)return changeLevel(+target.dataset.level)
 if(target.dataset.structure)return inspectPart(target.dataset.structure)
 if(active==='body'&&handle4(target))return
 if(target.id==='position4'){
  const old=({brainstem:'stem',muscle:'thigh','right-ventricle':'heart','left-ventricle':'heart',valves:'heart',pyramids:'kidneys'})[active]||active
  const i=layerSets.findIndex(set=>set.includes(old))
  if(i>=0){
   choose4(catalog4[i]);mark4=chosenName(old);atlasPose=null
   region4=sheet7.includes(old)?11:great7.includes(old)?12:old==='urethra'?7:['cauda','l12'].includes(old)?9:old==='pericardium'?12:layerSets[5].includes(old)||['skull','brain','jaw','tooth','pituitary'].includes(old)?1:['lungs','heart','atria','ca','larynx','trachea','bronchi','diaphragm','thymus','ribs','sternum','clavicle','chest','costal','scapula'].includes(old)?2:['hands','arms','biceps','shoulder','triceps','forearm'].includes(old)?4:['thigh','feet','femur','patella','shin','calf','legMuscle'].includes(old)?5:['spine','skin','arteries','veins','nerves','cord','fat','lymph','nodes','aorta','tendons','vagus','duct','joint','ligaments','discs','deep','back'].includes(old)?0:3
   route('body');return
  }
 }
 if(go)return route(go)
 if(chosen){if(chosen!==sex){sex=chosen;route(allowed(active)?(active==='body'?'body':location.hash.slice(1)):sex==='M'?'prostate':'uterus',false,sysChoice)}return}
 if(system!=null){
 let i=Number(system),id=systems[i].ids.find(allowed);return route(id,true,i)
 }
 if(target.classList.contains('more')){expanded=!expanded;list();if(!expanded)nav.scrollTop=0;return}
 switch(target.id){
 case 'motion':playing=!playing;lastTime=0;syncControls();schedule();break
 case 'speed':rate=rate===1?.5:rate===.5?.25:rate===.25?1.5:1;syncControls();schedule();break
 case 'spin':rotateOn=!rotateOn;lastTime=0;syncControls();schedule();break
 case 'say':speakPart();break
 case 'extent':if(!models.length)break;wide=!wide;reset();break
 case 'pinsToggle':labelsOn=!labelsOn;syncControls();schedule();break
 case 'reveal':if(!models.length)break;cut=!cut;solo=false;if(['kidneys','liver'].includes(active)){update();break}setup();soloText();break
 case 'bones':anatomy=!anatomy;setupLayers();break
 case 'help':case 'credits':$('#about').showModal();break
 case 'find':search();break
 case 'dismiss':stopSpeech();toggleInfo(false);break
 case 'showInfo':toggleInfo(true);break
 case 'fold':toggleNav(false);break
 case 'showNav':toggleNav(true);break
 case 'expand':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>$('#expand').hidden=true);break
 case 'back':if(micro){changeLevel(micro>1&&tissueMap[active].bed!=='none'?1:0);break}route(historyIds.pop()||(neuro.includes(active)&&active!=='brain'?'brain':'body'),false);break
 case 'inc':magnify(1.22);break
 case 'dec':magnify(1/1.22);break
 case 'home':reset();break
 case 'tag':case 'single':toggleSolo();break
 case 'retry':update();break
 }
})
if(!document.fullscreenEnabled)$('#expand').hidden=true
document.addEventListener('keydown',e=>{
 if($('dialog[open]'))return
 if(e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();search()}
 if(e.key==='Escape')toggleNav(false)
 if(e.key==='+')magnify(1.2);if(e.key==='-')magnify(1/1.2)
 if(e.key.startsWith('Arrow')&&document.activeElement===canvas){
 e.preventDefault();yaw+=e.key==='ArrowLeft'?-.15:e.key==='ArrowRight'?.15:0;pitch+=e.key==='ArrowUp'?-.15:e.key==='ArrowDown'?.15:0;schedule()
 }
})
let pointers=new Map(),start,dragged,finish
function magnify(f,fast=false){if(microMagnify(f,fast))return;zoom=Math.max(.55,Math.min(active==='body'?9:5,zoom*f));schedule(fast)}
function zoomAt4(x,y,fac){
 const rect=canvas.getBoundingClientRect(),old=zoom
 magnify(fac,true)
 if(active==='body'){
  dx+=(x-rect.left-rect.width/2-dx)*(1-zoom/old)
  dy+=(y-rect.top-rect.height/2-dy)*(1-zoom/old)
 }
}
canvas.onwheel=e=>{e.preventDefault();zoomAt4(e.clientX,e.clientY,Math.exp(-e.deltaY*.0015));clearTimeout(finish);finish=setTimeout(()=>schedule(),140)}
canvas.onpointerdown=e=>{
 if(mobile.matches&&navOpen){toggleNav(false);return}
 if(rotateOn){rotateOn=false;syncControls()}
 canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);start=[e.clientX,e.clientY];dragged=pointers.size>1
}
canvas.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return
 let [a,b]=pointers.get(e.pointerId),x=e.clientX,y=e.clientY
 if(Math.hypot(x-start[0],y-start[1])>4)dragged=true
 if(pointers.size===2){
 const [cx,cy]=[...pointers].find(([i])=>i!==e.pointerId)[1]
 dx+=(x-a)/2;dy+=(y-b)/2;zoomAt4((x+cx)/2,(y+cy)/2,Math.hypot(x-cx,y-cy)/Math.max(2,Math.hypot(a-cx,b-cy)))
 }else if(dragged){
 if(e.shiftKey||active==='body'&&pan4){dx+=x-a;dy+=y-b}else{yaw+=(x-a)*.008;pitch+=.008*(y-b)}
 schedule(true)
 }
 pointers.set(e.pointerId,[x,y])
}
canvas.onpointerup=e=>{
 if(!pointers.delete(e.pointerId))return
 if(!dragged&&rendered&&load.hidden){
 const {labels,w,h,models:seen}=rendered,rect=canvas.getBoundingClientRect()
 let x=Math.floor((e.clientX-rect.left)*w/rect.width),y=Math.floor((e.clientY-rect.top)*h/rect.height)
 let id=gl?drawGL(true,x,h-1-y):pickedOrgan9(seen[labels[x+y*w]-1])
 if(micro){if(id)inspectPart(id.slice(6));return}
 if(active==='body'&&id)id=chosenName(id)
 id=redirects[id]||id;if(id==='arterial')id='arteries';if(id==='venous')id='veins'
 if(!parts[id])id=null
 if(id&&id!==active){
 if(active!=='body'&&temporal.includes(id)&&active!=='temporal-lobe'&&!solo)id='temporal-lobe'
 if(active==='body'&&heartIds.includes(id))id='heart'

 route(id)
 }
 }
 if(!pointers.size){if(active==='body')sync4();schedule()}
}
canvas.onpointercancel=e=>{pointers.delete(e.pointerId);schedule()}
new ResizeObserver(()=>schedule()).observe(canvas)
mobile.addEventListener('change',()=>{navOpen=!mobile.matches;list();syncControls()})
window.onhashchange=()=>route(location.hash.slice(1))
route(location.hash.slice(1)||'body')
