(() => {
 const labels={moon:'سر القمر',rabbit:'الأرنب', 'magic-city':'مدينة الألعاب',doctor:'إيلاف الدكتورة','elaf-words':'الكلمات السحرية','elaf-kitten':'القطة الضايعة'};
 const safeRead=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
 const box=document.querySelector('#stories'),strip=document.querySelector('#sf-strip'),dialog=document.querySelector('.sf-dialog'),video=document.querySelector('#sf-video'),start=document.querySelector('#sf-start'),status=document.querySelector('#sf-status'),prev=document.querySelector('#sf-prev'),next=document.querySelector('#sf-next');
 const all=Object.keys(labels).map(id=>VIDEOS.find(v=>v.id===id && v.cat==='حواديت إيلاف' && v.short));
 let entries=[],buttons=[],selected=-1,stamp=0,returnedTo=null;
 const seen=new Set();
 function guarded(v){
  if(window.EK?.pBlocked?.())return false;
  if(window.EK?.parent?.shorts===false)return false;
  if(window.EK?.pAllowed)return window.EK.pAllowed(v);
  const p=safeRead('ek-parent',{});if(p.shorts===false||p.blocked?.[v.id]||(p.approvedOnly&&!p.approved?.[v.id]))return false;
  const today=new Date().toISOString().slice(0,10);let child;try{child=localStorage.getItem('ek-active-kid')}catch{}
  const kids=safeRead('ek-kids',[]),kid=Array.isArray(kids)?kids.find(k=>k.id===child):null;
  const ages=s=>String(s||'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).match(/\d+/g)?.map(Number);
  const a=ages(kid?.age||p.age),b=ages(v.age);if(a&&b&&(a[0]>(b[1]??b[0])||b[0]>(a[1]??a[0])))return false;
  if(p.unlockDate===today)return true;
  const d=new Date(),minutes=d.getHours()*60+d.getMinutes(),parse=s=>{const [h,m]=s.split(':').map(Number);return h*60+m};
  if(p.bedOn){const a=parse(p.bedFrom||'20:00'),b=parse(p.bedTo||'07:00');if(a<=b?minutes>=a&&minutes<b:minutes>=a||minutes<b)return false}
  const log=safeRead('ek-usage-'+(child||'_shared'),{}),limit=Number(kid?.limitMin||p.limitMin)||0;
  return !(limit&&log.d===today&&log.secs>=limit*60);
 }
 function setEntries(){
  entries=all.filter(v=>v&&guarded(v));box.hidden=!entries.length;
  strip.replaceChildren();buttons=entries.map((v,i)=>{
   const button=document.createElement('button');button.type='button';button.className='sf-item'+(seen.has(v.id)?' is-seen':'');button.setAttribute('aria-label','شغّل شورت: '+v.title);
   const ring=document.createElement('span');ring.className='sf-ring';const img=new Image();img.alt='';img.decoding='async';img.src='../'+v.thumb;ring.append(img);
   const play=document.createElement('i');play.textContent='▶';play.setAttribute('aria-hidden','true');ring.append(play);
   const label=document.createElement('span');label.textContent=labels[v.id];button.append(ring,label);strip.append(button);
   button.onclick=()=>open(i,button);return button;
  });
 }
 function play(){const id=++stamp;start.hidden=true;status.textContent='';video.play().catch(e=>{if(id===stamp&&dialog.open&&e.name!=='AbortError')start.hidden=false});}
 function open(i,trigger){
  const v=entries[i];if(!v||!guarded(v))return;
  selected=i;if(trigger)returnedTo=trigger;
  video.pause();video.poster='../'+v.thumb;video.src=new URL(v.short,new URL('../',location.href)).href;
  document.querySelector('#sf-title').textContent=v.title;document.querySelector('#sf-count').textContent=`${i+1} / ${entries.length}`;
  const link=document.querySelector('#sf-full');link.href='../watch.html?v='+encodeURIComponent(v.id);link.hidden=v.short===v.src;
  prev.disabled=i===0;next.disabled=i===entries.length-1;
  if(!dialog.open){dialog.showModal();document.body.classList.add('sf-lock');}
  seen.add(v.id);buttons[i].classList.add('is-seen');play();
 }
 prev.onclick=()=>open(selected-1);next.onclick=()=>open(selected+1);start.onclick=play;
 dialog.querySelector('.sf-close').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{stamp++;video.pause();video.removeAttribute('src');video.load();document.body.classList.remove('sf-lock');returnedTo?.focus({preventScroll:true});});
 video.addEventListener('error',()=>{if(dialog.open){start.hidden=true;status.textContent='مقدرناش نشغّل الشورت. جرّب واحدة تانية.';}});
 video.addEventListener('ended',()=>{if(dialog.open)status.textContent='الشورت خلص. تقدر تعيده أو تختار حدوتة تانية.';});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()});
 window.addEventListener('pagehide',()=>video.pause());
 window.addEventListener('storage',e=>{if(e.key?.startsWith('ek-')){if(dialog.open)dialog.close();setEntries()}});
 setEntries();
})();
