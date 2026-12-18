let active,sex='M',solo=false,brainData,bodyData,navOpen,expanded=false,historyIds=[],revision=0,sysChoice=-1
const mobile=matchMedia('(max-width:760px)'),nav=$('#nav'),card=$('#card'),load=$('#loading'),q=$('#q')
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const ref=(url,name)=>'<a target="_blank" rel="noopener" href="'+url+'">'+name+'</a>'
const gotoBtn=(id,cls='item',text=parts[id].ar)=>'<button class="'+cls+'" data-go="'+id+'">'+text+'</button>'
const allowed=id=>sex==='M'?!['uterus','ovaries'].includes(id):id!=='prostate'
function route(id,remember=true,sys=-1){
 if(!Object.prototype.hasOwnProperty.call(parts,id))id='temporal-lobe'
 if(active&&id!==active&&remember)historyIds.push(active)
 sysChoice=sys
 if(!allowed(id))sex=sex==='M'?'F':'M'
 if(location.hash!=='#'+id)history.replaceState(null,'','#'+id)
 active=id;expanded=false;solo=internal.includes(active)||['lens','retina','ligaments','optic','gallbladder','patella'].includes(id)
 navOpen=!mobile.matches
 document.title=parts[id].ar+' · أطلس جسم الإنسان بالمصري'
 update()
}
function toggleNav(open){navOpen=open;nav.hidden=!open;$('#showNav').hidden=open;$('#showNav span').textContent=active==='body'?'أجهزة الجسم':'الأجزاء'}
function toggleInfo(open){card.hidden=!open;$('#showInfo').hidden=open||active==='body'}
function systemIndex(){return sysChoice>=0?sysChoice:systems.findIndex(x=>x.ids.includes(active))}
function list(){
 let all=active==='body'
 let top='<div class="toprow">'+(all?'<span class="category">أجهزة الجسم</span>':'<button id="back">رجوع</button>'+gotoBtn('body','',icon('person')+'الجسم كله'))+'<button id="fold" aria-label="اقفل القائمة">'+icon(mobile.matches?'x':'panel')+'</button></div>'
 if(all){
 nav.innerHTML=top+systems.map(({title,ids},i)=>'<button class="item system" data-system="'+i+'"><i style="--c:#'+(palette[ids[0]]||'dfad91')+'"></i>'+title+'</button>').join('')
 }else{
 let ids=systems[systemIndex()].ids.filter(id=>id!==active&&allowed(id)&&(active==='brain'||id!=='brain'))
 if(ids.length<4)ids=[...new Set([...ids,...['heart','lungs','brain','liver','kidneys','eye','muscle','pelvis'].filter(id=>id!==active)])].slice(0,6)
 nav.innerHTML=top+'<div class="caption">أجزاء مرتبطة</div>'+ids.slice(0,expanded?ids.length:8).map(id=>gotoBtn(id)).join('')+(ids.length>8?'<button class="more" aria-expanded="'+expanded+'">'+(expanded?'اعرض أقل':'أجزاء تانية')+icon('chev')+'</button>':'')
 }
 toggleNav(navOpen)
}
function detail(){
 let p=parts[active],b=neuro.includes(active),all=active==='body'
 if(all){atlasVoice.stop();card.innerHTML='';toggleInfo(false);return}
 let links=b?ref('https://www.hopkinsmedicine.org/health/conditions-and-diseases/anatomy-of-the-brain','تشريح المخ · جونز هوبكنز')+ref('https://pmc.ncbi.nlm.nih.gov/articles/PMC6754743/','مناطق اللغة والحركة في المخ'):ref('https://my.clevelandclinic.org/health/body/human-body-anatomy','جسم الإنسان · كليفلاند كلينك')
 let parent=b&&active!=='brain'?'brain':'body'
 card.innerHTML='<div class="toprow"><span class="category">'+systems[systemIndex()].title+'</span><button id="dismiss" aria-label="خبي الشرح">'+icon('x')+'</button></div><h1 class="'+(p.ar.length>16?'long':'')+'">'+p.ar+'</h1><div class="en" lang="en">'+p.en+'</div><button class="atlas-voice-button" type="button" data-state="idle" aria-pressed="false"><svg data-icon="play" viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 12 7-12 7Z" fill="currentColor" stroke="none"/></svg><svg data-icon="pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14m6-14v14" stroke-width="2.5"/></svg><span class="atlas-voice-label">اسمع الشرح بصوت إيلاف</span></button><div class="atlas-voice-status" role="status"></div><p class="atlas-explanation"></p><details><summary>المصادر '+icon('chev')+'</summary>'+links+'<button id="credits">مصادر المجسمات والحقوق</button></details>'+gotoBtn(parent,'parent',icon(parent==='brain'?'cube':'person')+(parent==='brain'?'المخ كله':'الجسم كله'))
 card.querySelector(".atlas-explanation").textContent=p.info;atlasVoice.bind(active,card);toggleInfo(true);card.scrollTop=0
}
function soloText(){
 $('#single').hidden=['body','brain','skin'].includes(active)||(!solo&&models.length===1)
 $('#single span').textContent=solo?'شوف مكانه':'اعرضه لوحده'
 $('#single').setAttribute('aria-pressed',solo)
}
async function update(){
 const rev=++revision;models=[];rendered=null
 document.querySelectorAll('[data-sex]').forEach(btn=>btn.setAttribute('aria-pressed',sex===btn.dataset.sex))
 list();detail();nav.scrollTop=0
 tag.hidden=true;locator.style.display="none";load.hidden=false;load.textContent='بنجهز المجسم…';canvas.style.visibility='hidden';$('#single').hidden=true
 try{
 let [a,b]=await Promise.all([active==='body'||neuro.includes(active)?dataset('brain'):null,neuro.includes(active)?null:dataset(sex)])
 if(rev!==revision)return
 brainData=a;bodyData=b;setup();soloText();canvas.style.visibility='';load.hidden=true
 }catch(e){console.error(e);load.innerHTML='<button id="retry">المجسم محملش، جرب تاني</button>'}
}
function toggleSolo(){if(!models.length||$('#single').hidden)return;solo=!solo;setup();soloText()}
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
 if(go)return route(go)
 if(chosen){if(chosen!==sex){sex=chosen;route(allowed(active)?active:sex==='M'?'prostate':'uterus',false,sysChoice)}return}
 if(system!=null){
 let i=Number(system),id=systems[i].ids.find(allowed);return route(id,true,i)
 }
 if(target.classList.contains('more')){expanded=!expanded;list();if(!expanded)nav.scrollTop=0;return}
 switch(target.id){
 case 'help':case 'credits':$('#about').showModal();break
 case 'find':search();break
 case 'dismiss':atlasVoice.stop();toggleInfo(false);break
 case 'showInfo':toggleInfo(true);break
 case 'fold':toggleNav(false);break
 case 'showNav':toggleNav(true);break
 case 'expand':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>$('#expand').hidden=true);break
 case 'back':route(historyIds.pop()||(neuro.includes(active)&&active!=='brain'?'brain':'body'),false);break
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
function magnify(f,fast=false){zoom=Math.max(.55,Math.min(5,zoom*f));schedule(fast)}
canvas.onwheel=e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.0015),true);clearTimeout(finish);finish=setTimeout(()=>schedule(),140)}
canvas.onpointerdown=e=>{
 if(mobile.matches&&navOpen){toggleNav(false);return}
 canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);start=[e.clientX,e.clientY];dragged=pointers.size>1
}
canvas.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return
 let [a,b]=pointers.get(e.pointerId),x=e.clientX,y=e.clientY
 if(Math.hypot(x-start[0],y-start[1])>4)dragged=true
 if(pointers.size===2){
 const [cx,cy]=[...pointers].find(([i])=>i!==e.pointerId)[1]
 dx+=(x-a)/2;dy+=(y-b)/2;magnify(Math.hypot(x-cx,y-cy)/Math.max(2,Math.hypot(a-cx,b-cy)),true)
 }else if(dragged){
 if(e.shiftKey){dx+=x-a;dy+=y-b}else{yaw+=(x-a)*.008;pitch+=.008*(y-b)}
 schedule(true)
 }
 pointers.set(e.pointerId,[x,y])
}
canvas.onpointerup=e=>{
 if(!pointers.delete(e.pointerId))return
 if(!dragged&&rendered){
 const {labels,w,h,models:seen}=rendered,rect=canvas.getBoundingClientRect()
 let x=Math.floor((e.clientX-rect.left)*w/rect.width),y=Math.floor((e.clientY-rect.top)*h/rect.height)
 let id=seen[labels[x+y*w]-1]?.id
 if(id&&id!==active){
 if(temporal.includes(id)&&active!=='temporal-lobe'&&!solo)id='temporal-lobe'
 if(active==='body'&&systems[1].ids.slice(0,4).includes(id))id='heart'
 route(id)
 }
 }
 if(!pointers.size)schedule()
}
canvas.onpointercancel=e=>{pointers.delete(e.pointerId);schedule()}
new ResizeObserver(()=>schedule()).observe(canvas)
mobile.addEventListener('change',()=>{navOpen=!mobile.matches;list()})
window.onhashchange=()=>route(location.hash.slice(1))
route(location.hash.slice(1)||'temporal-lobe')
