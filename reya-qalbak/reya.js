(() => {
  'use strict';
  const $ = (id) => document.getElementById('rq-' + id);
  const audio = $('audio'), dialog = $('dialog'), seek = $('seek');
  const EPISODES = [
    { id:'salman', art:'salman.svg', ref:'https://sunnah.com/bukhari:1968', n:'1968', ar:{title:'سلمان وأبو الدرداء', kind:'من حياة الصحابة', summary:'حكاية عن الصحبة، وإزاي ندي وقت للصلاة والراحة والناس اللي بنحبهم.', file:'salman-ar.mp4', seconds:418.929}, en:{title:'Salman and Abu al-Darda', kind:'From the lives of the Companions', summary:'A story about friendship and making time for prayer, rest, and the people we love.', file:'salman-en.mp4', seconds:368.400} },
    { id:'jabir', art:'jabir.svg', ref:'https://sunnah.com/bukhari:4102', n:'4102', ar:{title:'جابر وأكل الخندق', kind:'من السيرة · الخندق', summary:'حكاية عن كرم جابر وبركة الأكل لما شاركه مع غيره.', file:'jabir-ar.mp4', seconds:418.502}, en:{title:'Jabir’s Meal at al-Khandaq', kind:'From the Seerah · The Trench', summary:'A story about Jabir’s generosity and the blessing of a shared meal.', file:'jabir-en.mp4', seconds:349.520} },
    {"id":"bilal", "art":"bilal.svg", "ref":"https://sunnah.com/bukhari:1149", "n":"1149", "ar":{"title":"بلال والصلاة بعد الوضوء", "kind":"من حياة الصحابة", "summary":"حكاية عن بلال، وإزاي حافظ على الصلاة بعد الوضوء.", "file":"bilal-ar.mp4", "seconds":323.52}, "en":{"title":"Bilal’s Prayer After Wudu", "kind":"From the lives of the Companions", "summary":"A story about Bilal’s quiet habit of praying after wudu.", "file":"bilal-en.mp4", "seconds":317.68}},
    {"id":"dawud", "art":"dawud.svg", "ref":"https://sunnah.com/bukhari:2072", "n":"2072", "ar":{"title":"داود وعمل إيده", "kind":"من حياة الأنبياء", "summary":"حكاية عن قيمة الشغل والكسب من عمل الإيد.", "file":"dawud-ar.mp4", "seconds":351.68}, "en":{"title":"Dawud and the Work of His Hands", "kind":"From the lives of the Prophets", "summary":"A story about the dignity of earning a living through your own work.", "file":"dawud-en.mp4", "seconds":336.72}},
    {"id":"abu-umayr", "art":"abu-umayr.svg", "ref":"https://sunnah.com/bukhari:6203", "n":"6203", "ar":{"title":"أبو عُمير والعصفور", "kind":"من السيرة", "summary":"حكاية عن اهتمام النبي ﷺ بطفل وبالعصفور اللي كان بيلعب معاه.", "file":"abu-umayr-ar.mp4", "seconds":361.4}, "en":{"title":"Abu Umayr and the Little Bird", "kind":"From the Seerah", "summary":"A story about how the Prophet ﷺ took an interest in a child and his little bird.", "file":"abu-umayr-en.mp4", "seconds":365.12}}
  ];
  const I18N = {
    ar:{home:'إيلاف كيدز', prophets:'قصص الأنبياء', kicker:'حكايات صوتية قبل النوم', title:'ريح قلبك', intro:'حكايات هادية من حياة الأنبياء والسيرة والصحابة، بصوت مصري.', library:'مكتبة الحكايات', all:'الكل', saved:'المفضلة', filter:'عرض الحكايات', empty:'لسه مافيش حكايات في المفضلة. دوس على القلب جنب الحكاية عشان تحفظها.', store:'المفضلة بتتحفظ في نفس المتصفح بس.', sessionStore:'المفضلة هتفضل موجودة طول ما الصفحة مفتوحة.', footer:'فيديوهات قصص الأنبياء', player:'المشغّل المصغّر', close:'ارجع للمكتبة', seek:'موضع التشغيل', back:'ارجع ١٥ ثانية', forward:'قدّم ١٥ ثانية', progress:'تقدّم الحكاية', timer:'مؤقت إيقاف الصوت', timerGroup:'اختيار مدة المؤقت', minutes:['مقفول','٥ دقايق','١٠ دقايق','١٥ دقيقة'], armed:'المؤقت شغّال', stopped:'الصوت وقف بالمؤقت.', finished:'الحكاية خلصت.', next:'شغّل الحكاية الجاية من زر التشغيل.', source:'مصادر الحكاية', transcript:'اقرا الحكاية', book:'صحيح البخاري', muslim:'صحيح مسلم', play:'شغّل', pause:'وقّف مؤقتًا:', save:'احفظ في المفضلة:', unsave:'شيل من المفضلة:', audioError:'ما قدرناش نشغّل الصوت. جرّب تاني.'},
    en:{home:'Elaf Kids', prophets:'Prophet Stories', kicker:'Bedtime audio stories', title:'Reyah Qalbak', intro:'Gentle stories from the lives of the prophets, the Seerah, and the Companions.', library:'Story library', all:'All stories', saved:'Favorites', filter:'Filter stories', empty:'No favorites yet. Tap the heart next to a story to save it.', store:'Favorites are saved only in this browser.', sessionStore:'Favorites will stay until you close this page.', footer:'Prophet Stories videos', player:'Mini player', close:'Back to the library', seek:'Playback position', back:'Back 15 seconds', forward:'Forward 15 seconds', progress:'Story progress', timer:'Sleep timer', timerGroup:'Choose a sleep timer', minutes:['Off','5 min','10 min','15 min'], armed:'Sleep timer is on', stopped:'The sleep timer paused the story.', finished:'The story is finished.', next:'Tap play to start the next story.', source:'Story sources', transcript:'Read the story', book:'Sahih al-Bukhari', muslim:'Sahih Muslim', play:'Play', pause:'Pause', save:'Add to favorites:', unsave:'Remove from favorites:', audioError:'Audio could not play. Try again.'}
  };
  const available = (code) => EPISODES.every(ep => ep[code]?.file && ep[code]?.seconds > 300);
  const key = 'ek-reya-favorites-v1';
  let canStore = true, saved = new Set();
  try { const stored = JSON.parse(localStorage.getItem(key) || '[]'); if (Array.isArray(stored)) saved = new Set(stored); } catch { canStore = false; }
  let lang = null, current = null, detail = null, onlySaved = false, sleeper = null, sleepMin = 0, timerStatus = '', opener = null, queue = [], sleepStopped = false;
  const position = new Map(), clock = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2,'0')}`;
  const t = () => I18N[lang || 'ar'];
  const byId = (id) => EPISODES.find(ep => ep.id === id);
  const posKey = (ep) => `${lang}/${ep.id}`;
  function playLabel(btn, on, title) { btn.textContent = on ? 'Ⅱ' : '▶'; btn.setAttribute('aria-label', `${on ? t().pause : t().play} ${title}`); }
  function localize() {
    for(const [id, k] of Object.entries({kicker:'kicker',title:'title',intro:'intro',library:'library',all:'all',saved:'saved',empty:'empty',prophets:'prophets','timer-label':'timer','source-label':'source','transcript-label':'transcript'})) $(id).textContent = t()[k];
    document.querySelector('.rq-home').lastChild.textContent = t().home;
    $('footer').querySelector('a').textContent = t().footer;
    $('store').textContent = canStore ? t().store : t().sessionStore;
    for(const [id, k] of Object.entries({mini:'player',close:'close',seek:'seek',back:'back',forward:'forward',progress:'progress',timer:'timerGroup'})) $(id).setAttribute('aria-label',t()[k]);
    document.querySelector('.rq-filters').setAttribute('aria-label',t().filter);
    [...$('timer').children].forEach((b,i) => b.textContent=t().minutes[i]);
  }
  function save(ep) {
    if (saved.has(ep.id)) saved.delete(ep.id); else saved.add(ep.id);
    if (canStore) try {localStorage.setItem(key,JSON.stringify([...saved]));} catch {canStore=false;}
    $('store').textContent=canStore?t().store:t().sessionStore;
    renderRows();
    const button = $('rows').querySelector(`[data-favorite="${ep.id}"]`);
    (button || $('saved')).focus({preventScroll:true});
  }
  function renderRows() {
    const box = $('rows'); box.replaceChildren();
    $('all').setAttribute('aria-pressed', String(!onlySaved));
    $('saved').setAttribute('aria-pressed', String(onlySaved));
    const rows=EPISODES.filter(ep => ep[lang] && (!onlySaved || saved.has(ep.id)));
    $('empty').hidden=rows.length!==0;
    for(const ep of rows) {
      const d=ep[lang], row=document.createElement('article'); row.className='rq-row'; row.dataset.episode=ep.id; row.setAttribute('aria-label',d.title);
      const img=document.createElement('img'); img.src=`reya-qalbak/${ep.art}`; img.alt=''; img.width=64; img.height=64;
      const meta=document.createElement('div'); const name=document.createElement('button'); name.type='button'; name.className='rq-title'; name.textContent=d.title; name.addEventListener('click', () => openDetail(ep,name));
      const sub=document.createElement('p'); sub.className='rq-meta'; sub.append(`${d.kind} · `); const len=document.createElement('bdi'); len.dir='ltr'; len.textContent=clock(Math.round(d.seconds)); sub.append(len); meta.append(name,sub);
      const actions=document.createElement('div'); actions.className='rq-actions'; const play=document.createElement('button'); play.type='button'; play.className='rq-round rq-play'; play.dataset.play=ep.id; playLabel(play,current===ep&&!audio.paused,d.title); play.addEventListener('click',()=>toggle(ep));
      const favorite=document.createElement('button'); favorite.type='button'; favorite.className='rq-round'; favorite.dataset.favorite=ep.id; const on=saved.has(ep.id); favorite.textContent=on?'♥':'♡'; favorite.setAttribute('aria-pressed',String(on)); favorite.setAttribute('aria-label',`${on?t().unsave:t().save} ${d.title}`); favorite.addEventListener('click',()=>save(ep));
      actions.append(play,favorite); row.append(img,meta,actions); box.append(row);
    }
  }
  function setLanguage(code) {
    if(!available(code)) return;
    lang=code; onlySaved=false;
    document.documentElement.lang=lang; document.documentElement.dir=lang==='ar'?'rtl':'ltr'; localize();
    $('choices').hidden=true; $('switch').hidden=false; $('library-section').hidden=false; $('footer').hidden=false;
    renderRows(); $('library').tabIndex=-1; $('library').focus();
  }
  function changeLanguage() {
    if (current) {position.set(posKey(current),audio.currentTime); audio.pause();}
    if (dialog.open) dialog.close();
    current=null; detail=null; queue=[]; sleepStopped=false; audio.removeAttribute('src'); audio.load(); lang=null; setTimer(0); onlySaved=false;
    $('mini').hidden=true; $('library-section').hidden=true; $('footer').hidden=true; $('switch').hidden=true; $('choices').hidden=false; $('message').hidden=true;
    document.documentElement.lang='ar'; document.documentElement.dir='rtl'; localize(); $('intro').textContent='حكايات هادية من حياة الأنبياء والسيرة والصحابة.';
    $('choose-title').tabIndex=-1; $('choose-title').focus();
  }
  function setEpisode(ep) {
    if(ep===current) return;
    if(current){position.set(posKey(current),audio.currentTime);audio.pause();}
    current=ep;
    audio.src=`reya-qalbak/${ep[lang].file}`;
    draw();
  }
  function showError(text) { $('message').textContent=text; $('message').hidden=false; }
  function startPlayback(ep, automatic=false) {
    setEpisode(ep); $('message').hidden=true;
    if (audio.ended) {audio.currentTime=0; position.delete(posKey(ep));}
    const thisLang=lang;
    audio.play().catch(err=>{if(err.name!=='AbortError'&&current===ep&&lang===thisLang) showError(automatic&&err.name==='NotAllowedError'?t().next:t().audioError);});
  }
  function toggle(ep) {
    if (!ep?.[lang]) return;
    if (ep===current && !audio.paused && !audio.ended) {audio.pause();draw();return;}
    sleepStopped=false;
    if (ep!==current || !queue.includes(ep) || audio.ended) queue=EPISODES.filter(x=>x[lang]&&(!onlySaved||!saved.has(ep.id)||saved.has(x.id)));
    startPlayback(ep);
  }
  function openDetail(ep, from) {
    detail=ep; showDetail(ep); opener=from; dialog.showModal(); dialog.scrollTop=0; draw();
  }
  function showDetail(ep) {
    const d=ep[lang]; $('detail-title').textContent=d.title; $('summary').textContent=d.summary;
    $('art').src=`reya-qalbak/${ep.art}`;
    const extras={bilal:[['bukhari','3754']], 'abu-umayr':[['bukhari','6129'],['muslim','2150']]};
    const refs=[['bukhari',ep.n,ep.ref],...(extras[ep.id]||[])];
    const sources=$('source-links'); sources.replaceChildren(); sources.closest('details').open=false;
    for(const [book,n,url] of refs){const li=document.createElement('li'), a=document.createElement('a'); a.href=url||`https://sunnah.com/${book}:${n}`;a.target='_blank';a.rel='noopener noreferrer'; a.textContent=book==='bukhari'?t().book:t().muslim;const number=document.createElement('bdi');number.dir='ltr';number.textContent=n;a.append(' ',number);li.append(a);sources.append(li);}
    const blocks=(typeof REYAH_TRANSCRIPTS==='object'?REYAH_TRANSCRIPTS[ep.id]?.[lang]:null)||[];
    $('transcript').hidden=blocks.length===0; $('transcript').open=false; const dest=$('transcript-body'); dest.replaceChildren();
    for(const text of blocks){const para=document.createElement('p'); para.textContent=text;dest.append(para);}
    $('timer-status').textContent=timerStatus;
  }
  function draw() {
    if(!lang) return;
    const panel=detail?.[lang];
    if(panel){
      const active=detail===current, dTime=active?(audio.currentTime||0):(position.get(posKey(detail))||0), dLen=active&&Number.isFinite(audio.duration)?audio.duration:panel.seconds;
      const stamp=`${clock(Math.floor(dTime))} / ${clock(Math.round(dLen))}`;
      playLabel($('detail-play'),active&&!audio.paused&&!audio.ended,panel.title);
      $('time').textContent=stamp; seek.max=dLen; seek.value=dTime; seek.disabled=!active||!Number.isFinite(audio.duration); seek.setAttribute('aria-valuetext',stamp);
      $('forward').disabled=seek.disabled; $('back').disabled=seek.disabled;
    }
    if(!current) return;
    const d=current[lang], playing=!audio.paused && !audio.ended;
    const length=Number.isFinite(audio.duration)?audio.duration:d.seconds, elapsed=audio.currentTime||0;
    const stamp=`${clock(Math.min(Math.round(length),Math.floor(elapsed)))} / ${clock(Math.round(length))}`;
    const label=$('mini-title'); label.textContent=d.title; label.setAttribute('aria-label',d.title);
    playLabel($('mini-play'),playing,d.title);
    $('mini-time').textContent=stamp;
    $('progress').max=length; $('progress').value=elapsed;
    for(const b of $('rows').querySelectorAll('[data-play]')) {const ep=byId(b.dataset.play);playLabel(b,ep===current&&playing,ep[lang].title);}
  }
  function jump(second) { if (Number.isFinite(audio.duration)) {audio.currentTime=Math.min(audio.duration,Math.max(0,second));draw();} }
  function setTimer(minutes) {
    if(sleeper!==null) clearTimeout(sleeper); sleeper=null; sleepMin=minutes;
    for(const b of $('timer').children) b.setAttribute('aria-pressed',String(+b.dataset.min===sleepMin));
    timerStatus=minutes?t().armed:''; $('timer-status').textContent=timerStatus;
    if(minutes) sleeper=setTimeout(()=>{sleepStopped=true;audio.pause();setTimer(0);timerStatus=t().stopped;$('timer-status').textContent=timerStatus;},minutes*60000);
  }
  for(const b of $('choices').querySelectorAll('[data-language]')) {
    const code=b.dataset.language; b.disabled=!available(code);
    b.addEventListener('click',()=>setLanguage(code));
  }
  if(!available('en')||!available('ar')) { $('unavailable').hidden=false; $('unavailable').textContent='اللغة غير المتاحة لسه بتتجهز. / An unavailable language is still being prepared.'; }
  $('switch').addEventListener('click',changeLanguage);
  $('all').addEventListener('click',()=>{onlySaved=false;renderRows();});
  $('saved').addEventListener('click',()=>{onlySaved=true;renderRows();});
  $('mini-play').addEventListener('click',()=>toggle(current));
  $('detail-play').addEventListener('click',()=>toggle(detail));
  $('mini-title').addEventListener('click',()=>{if(current)openDetail(current,$('mini-title'));});
  $('close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>opener?.isConnected&&opener.focus({preventScroll:true}));
  $('forward').addEventListener('click',()=>jump(audio.currentTime+15)); $('back').addEventListener('click',()=>jump(audio.currentTime-15));
  seek.addEventListener('input',()=>jump(+seek.value));
  $('timer').addEventListener('click',e=>{const b=e.target.closest('[data-min]');if(b)setTimer(+b.dataset.min);});
  audio.addEventListener('loadedmetadata',()=>{if(current&&lang){const p=position.get(posKey(current)); if(p>0&&p<audio.duration-1) jump(p); draw();}});
  audio.addEventListener('playing',()=>{$('mini').hidden=false; draw();});
  for(const event of ['pause','seeked','timeupdate']) audio.addEventListener(event,draw);
  audio.addEventListener('ended',()=>{
    if(!current||!lang||!audio.ended) return;
    const previous=current, index=queue.indexOf(current), next=index>=0?queue[index+1]:null;
    position.delete(posKey(previous));
    if(next&&!sleepStopped){
      if(dialog.open&&detail===previous){detail=next;showDetail(next);dialog.scrollTop=0;}
      position.delete(posKey(next)); startPlayback(next,true); return;
    }
    if(!sleepStopped){setTimer(0);timerStatus=t().finished;$('timer-status').textContent=timerStatus;}
    draw();
  });
  audio.addEventListener('error',()=>{if(current&&lang)showError(t().audioError);});
})();
