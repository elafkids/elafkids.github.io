(() => {
 const labels={moon:'سر القمر',rabbit:'الأرنب', 'magic-city':'مدينة الألعاب',doctor:'إيلاف الدكتورة','elaf-words':'الكلمات السحرية','elaf-kitten':'القطة الضايعة'};
 const safeRead=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
 const box=document.querySelector('#stories'),strip=document.querySelector('#sf-strip'),dialog=document.querySelector('.sf-dialog'),video=document.querySelector('#sf-video'),start=document.querySelector('#sf-start'),status=document.querySelector('#sf-status'),prev=document.querySelector('#sf-prev'),next=document.querySelector('#sf-next');
 const dubaiDay=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dubai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 function publishedShorts(){
  const day=dubaiDay();
  const sec=t=>String(t||'').split(':').reduce((n,s)=>n*60+Number(s),0);
  return VIDEOS.filter(v=>v.cat==='حواديت إيلاف' && v.short && /^\d{4}-\d{2}-\d{2}$/.test(v.published||'') && v.published<=day && !v.draft && !v.private && !v.unlisted && !v.id.endsWith('-en') && (v.short!==v.src || (sec(v.dur)>0 && sec(v.dur)<=120)))
    .sort((a,b)=>b.published.localeCompare(a.published));
 }
 let entries=[],buttons=[],selected=-1,stamp=0,returnedTo=null;
 const seen=new Set();
 function guarded(v){
  if(typeof EK!=='undefined'&&EK.parent){return EK.parent.shorts!==false&&!EK.pBlocked?.()&&!!EK.pAllowed?.(v);}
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
 const enLabels={moon:'Moon Mystery',rabbit:'The Rabbit','magic-city':'Magic City',doctor:'Doctor Elaf','elaf-words':'Magic Words','elaf-kitten':'Lost Kitten'};
 const shortTitle=v=>labels[v.id]||v.title.replace(/^مغامرات إيلاف وصحبتها:\s*/, '');
 const isEn=()=>document.documentElement.lang==='en';
 const isHome=()=>!!document.getElementById('hero') || document.getElementById('herobox')?.dataset.ekHome==='1';
 function setEntries(){
  const en=isEn(); document.getElementById('sf-head').textContent=en?'Story Shorts':'ستوري الحواديت';
  box.querySelector('.sf-heading span').textContent=en?'Pick a story to watch a short':'اختار حدوتة وشوف منها شورت';
  dialog.querySelector('.sf-vhead p').firstChild.textContent=en?'Story Shorts ':'ستوري الحواديت ';
  dialog.querySelector('.sf-close').setAttribute('aria-label',en?'Close story':'إغلاق الستوري');
  prev.textContent=en?'‹ Previous':'❯ السابق';next.textContent=en?'Next ›':'التالي ❮';start.textContent=en?'▶ Play video':'▶ شغّل الفيديو';
  entries=publishedShorts().filter(guarded).slice(0,12);box.hidden=!entries.length||!isHome();
  strip.replaceChildren();buttons=entries.map((v,i)=>{
   const button=document.createElement('button');button.type='button';button.className='sf-item'+(seen.has(v.id)?' is-seen':'');button.setAttribute('aria-label',(en?'Play story short: ':'شغّل شورت: ')+(en?(enLabels[v.id]||v.enTitle||v.title):v.title));
   const ring=document.createElement('span');ring.className='sf-ring';const img=new Image();img.alt='';img.decoding='async';img.src=v.thumb;ring.append(img);
   const play=document.createElement('i');play.textContent='▶';play.setAttribute('aria-hidden','true');ring.append(play);
   const label=document.createElement('span');label.textContent=en?(enLabels[v.id]||v.enTitle||v.title):shortTitle(v);button.append(ring,label);strip.append(button);
   button.onclick=()=>open(i,button);return button;
  });
 }
 function play(){const id=++stamp;start.hidden=true;status.textContent='';video.play().catch(e=>{if(id===stamp&&dialog.open&&e.name!=='AbortError')start.hidden=false});}
 function open(i,trigger){
  const v=entries[i];if(!v||!guarded(v))return;
  selected=i;if(trigger)returnedTo=trigger;
  video.pause();video.poster=v.thumb;video.src=new URL(v.short,document.baseURI).href;
  document.querySelector('#sf-title').textContent=isEn()?(enLabels[v.id]||v.enTitle||v.title):v.title;document.querySelector('#sf-count').textContent=`${i+1} / ${entries.length}`;
  const link=document.querySelector('#sf-full');link.href='watch.html?v='+encodeURIComponent(v.id);link.hidden=v.short===v.src;link.textContent=isEn()?'Watch the full story ›':'شوف الحدوتة كاملة ◀';
  prev.disabled=i===0;next.disabled=i===entries.length-1;
  if(!dialog.open){dialog.showModal();document.body.classList.add('sf-lock');}
  seen.add(v.id);buttons[i].classList.add('is-seen');play();
 }
 prev.onclick=()=>open(selected-1);next.onclick=()=>open(selected+1);start.onclick=play;
 dialog.querySelector('.sf-close').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{stamp++;video.pause();video.removeAttribute('src');video.load();document.body.classList.remove('sf-lock');returnedTo?.focus({preventScroll:true});});
 function stopIfBlocked(){const v=entries[selected];if(dialog.open&&v&&!guarded(v)){dialog.close();setEntries();}}
 video.addEventListener('play',stopIfBlocked);video.addEventListener('timeupdate',stopIfBlocked);
 video.addEventListener('error',()=>{if(dialog.open){start.hidden=true;status.textContent=isEn()?'This short could not play. Try another one.':'مقدرناش نشغّل الشورت. جرّب واحدة تانية.';}});
 video.addEventListener('ended',()=>{if(dialog.open)status.textContent=isEn()?'Finished. Replay or choose another story.':'الشورت خلص. تقدر تعيده أو تختار حدوتة تانية.';});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()});
 window.addEventListener('pagehide',()=>video.pause());
 window.addEventListener('storage',e=>{if(e.key?.startsWith('ek-')){if(dialog.open)dialog.close();setEntries()}});
 document.addEventListener('ek-home-render',()=>{if(!isHome()&&dialog.open)dialog.close();setEntries()});
 new MutationObserver(()=>setEntries()).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
 let lastDay=dubaiDay(), needsRefresh=false;
 function daily(){const today=dubaiDay();if(today===lastDay)return;lastDay=today;if(dialog.open)needsRefresh=true;else setEntries();}
 setInterval(daily,60000);document.addEventListener('visibilitychange',daily);
 dialog.addEventListener('close',()=>{if(needsRefresh){needsRefresh=false;setEntries()}});
 setEntries();
})();
