// Reyah Qalbak TV screen. Keep this ES5-compatible for older webOS browsers.
(function(){
  'use strict';
  var C = window.EKTV_REYAH || [], lang = '', filter = 'stories', timerMin = 0, player = null;
  var storeKey = 'ek-tv-reyah-v1', memory = {};
  try { memory = JSON.parse(localStorage.getItem(storeKey) || '{}') || {}; } catch(e) {}
  var saved = memory.saved || {}, pos = memory.pos || {};
  var sections = ['stories','why','how','body','saved'];
  var text = {
    ar:{title:'ريح قلبك', choose:'اختار لغة الحكايات', note:'حكايات صوتية هادية للصغار', hint:'استخدم الأسهم للتنقّل واضغط OK للاختيار.', stories:'الأنبياء والسيرة والصحابة', why:'لماذا؟', how:'إزاي؟', body:'جسمك', saved:'المفضلة', empty:'لسه مفيش حكايات في المفضلة.', language:'غيّر اللغة', playing:'بتسمع دلوقتي', play:'تشغيل', pause:'إيقاف مؤقت', back:'رجوع للحكايات', earlier:'رجوع ١٥ ثانية', later:'تقديم ١٥ ثانية', next:'الحكاية التالية', save:'حفظ في المفضلة', unsave:'شيل من المفضلة', timer:'مؤقّت النوم', off:'مقفول', min:'د', timerEnd:'المؤقّت خلص. تصبح على خير!', error:'التشغيل ما اشتغلش. اتأكد من الإنترنت واضغط تشغيل تاني.', resume:'كمّل من', ended:'الحكاية خلصت.', loading:'جاري التحميل…'},
    en:{title:'Reyah Qalbak', choose:'Choose a language', note:'Calm audio stories for children', hint:'Use the arrows to move and OK to choose.', stories:'Prophets, Seerah & Companions', why:'Why?', how:'How?', body:'Your Body', saved:'Favorites', empty:'No favorite stories yet.', language:'Change language', playing:'Now listening', play:'Play', pause:'Pause', back:'Back to stories', earlier:'Back 15 seconds', later:'Forward 15 seconds', next:'Next story', save:'Add to favorites', unsave:'Remove from favorites', timer:'Sleep timer', off:'Off', min:'min', timerEnd:'Sleep timer ended. Good night!', error:'Could not play. Check the connection and press Play to try again.', resume:'Resume at', ended:'The story has ended.', loading:'Loading…'}
  };
  function t(){ return text[lang || 'ar']; }
  function es(x){ return String(x == null ? '' : x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function van(n){ n = Math.max(0, Math.floor(Number(n) || 0)); return Math.floor(n/60) + ':' + ('0' + n%60).slice(-2); }
  function st(){ try { localStorage.setItem(storeKey, JSON.stringify({saved:saved,pos:pos})); } catch(e) {} }
  function key(ep){ return ep.id+':'+lang; }
  function sel(){ return C.filter(function(ep){return !!ep[lang] && (filter === 'saved' ? !!saved[ep.id] : ep.section === filter);}); }
  function btn(act,id,label,cls,pressed){ return '<button type="button" class="tvf tv-btn ' + (cls || '') + '" data-act="rq-' + act + '" data-id="' + es(id) + '" data-key="rq:' + act + ':' + es(id) + '"' + (pressed == null ? '' : ' aria-pressed="' + pressed + '"') + '>' + es(label) + '</button>'; }
  function page(){
    var s = t();
    if (!C.length) return '<div id="tvmain" class="tv-main"><p class="tv-empty">الحكايات مش متاحة دلوقتي. جرّب تفتح التطبيق تاني.</p></div>';
    if (!lang) return '<div id="tvmain" class="tv-main tvrq"><div class="tvrq-welcome"><span class="tvrq-moon" aria-hidden="true">☾</span><h1>ريح قلبك</h1><p>اختار لغة الحكايات · Choose a language</p><div class="tvrq-buttons">'+btn('lang','ar','العربية','pri')+btn('lang','en','English','')+'</div><small>الأسهم للتنقّل · OK للاختيار</small></div></div>';
    var items = sel();
    var tags = sections.map(function(k){return btn('filter',k,s[k],k===filter?'pri':'',k===filter);}).join('');
    var cards = items.map(function(ep){ var d=ep[lang], start=Number(pos[key(ep)])||0;
      return '<button type="button" class="tvf tvrq-card" data-act="rq-open" data-id="'+es(ep.id)+'" data-key="rq:open:'+es(ep.id)+'"><img src="/reya-qalbak/'+es(ep.art)+'" alt="" width="128" height="128"><span><strong>'+es(d.title)+'</strong><small>'+es(d.kind) + ' · <bdi dir="ltr">'+van(Math.round(d.seconds))+'</bdi>'+(start>=5?' · '+es(s.resume)+' <bdi dir="ltr">'+van(start)+'</bdi>':'')+'</small></span><b aria-hidden="true">▶</b></button>';
    }).join('');
    return '<div class="tv-main tvrq" id="tvmain" dir="'+(lang==='en'?'ltr':'rtl')+'"><div class="tvrq-head"><div><h1>'+es(s.title)+'</h1><p>'+es(s.note)+'</p></div>'+btn('reset','',s.language,'')+'</div><div class="tvrq-buttons tvrq-filters">'+tags+'</div><div class="tvrq-list">'+(cards||'<p class="tv-empty">'+es(s.empty)+'</p>')+'</div></div>';
  }
  function node(s){return player && player.box.querySelector(s);}
  function sync(){
    if(!player) return;
    var a=player.audio, d=a.duration, p=a.currentTime, s=t(), b=node('[data-act="rq-play"]'), time=node('#tvrqTime');
    b.textContent=a.paused?s.play:s.pause;
    var full=isFinite(d)&&d>0?d:player.ep[lang].seconds;
    time.textContent=van(player.scrub?player.scrub.paint(full):p)+' / '+van(Math.round(full));
    var fav=node('[data-act="rq-fav"]'), on=!!saved[player.ep.id]; fav.textContent=on?s.unsave:s.save; fav.setAttribute('aria-pressed',String(on));
    var left=player.deadline?Math.max(0,Math.ceil((player.deadline-Date.now())/1000)):0;
    node('#tvrqTimer').textContent=s.timer+': '+(player.deadline?van(left):timerMin?timerMin+' '+s.min:s.off);
    [].slice.call(player.box.querySelectorAll('[data-act="rq-timer"]')).forEach(function(el){var on=+el.getAttribute('data-id')===timerMin; el.classList.toggle('pri',on); el.setAttribute('aria-pressed',String(on));});
  }
  function status(msg){ var el=node('#tvrqStatus'); if(el) el.textContent=msg; }
  function savePosition(){ if(!player)return; var a=player.audio,k=key(player.ep),time=a.currentTime,d=a.duration;if(isFinite(d)&&d>0){if(time>=5&&time<d-4)pos[k]=Math.floor(time);else delete pos[k];st();} }
  function play(){
    if(!player) return;
    status(''); var now=player, a=now.audio;
    if(a.ended) a.currentTime=0;
    if(a.error) { var restart=Number(pos[key(now.ep)])||0; loadEpisode(now.ep,restart); }
    try { var p=a.play(); if (p && p.catch) p.catch(function(e){if(player===now&&e.name!=='AbortError') status(t().error);}); } catch(e) {status(t().error);}
  }
  function pause(){if(player){ player.audio.pause(); savePosition(); sync(); }}
  function seek(delta){ if(!player) return; var a=player.audio;if(isFinite(a.duration)&&a.duration>0){a.currentTime=Math.max(0,Math.min(a.duration,a.currentTime+delta));sync();} }
  function loadEpisode(ep,resume){
    var p=player; p.ep=ep; p.resume=resume||0; p.lastSaved=0;
    node('#tvrqTitle').textContent=ep[lang].title; node('#tvrqSummary').textContent=ep[lang].summary;
    node('#tvrqArt').src='/reya-qalbak/'+ep.art;
    var nextButton=node('[data-act="rq-next"]'); nextButton.hidden=p.queue.indexOf(ep)+1>=p.queue.length;
    if(nextButton.hidden&&nextButton.classList.contains('on'))window.EKTV.focus(node('[data-act="rq-play"]'));
    p.audio.src='/reya-qalbak/'+ep[lang].file;
    if(p.scrub)p.scrub.cancel();
    status(t().loading); sync();
  }
  function next(){
    if(!player)return false;
    var i=player.queue.indexOf(player.ep)+1;
    if(i<=0 || i>=player.queue.length) return false;
    loadEpisode(player.queue[i],0);play();return true;
  }
  function open(ep){
    if(player || !ep) return;
    var s=t(), d=document.createElement('section'); d.id='tvrqPlayer'; d.dir=lang==='en'?'ltr':'rtl'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true'); d.setAttribute('aria-labelledby','tvrqTitle');
    d.innerHTML='<div class="tvrq-now"><img id="tvrqArt" width="300" height="300" alt=""><div><p class="tvrq-kicker">'+es(s.playing)+'</p><h1 id="tvrqTitle"></h1><p id="tvrqSummary"></p></div></div><div class="tvrq-track">'+window.EKTV.scrubMarkup('rq:scrub',lang==='en'?'Seek bar':'شريط التقدّم',lang==='en'?'Left / Right to move · OK to confirm':'حرّك بالسهمين، وبعدها دوس OK','tvrqProgress','tvrqBar','tvrqKnob')+'<span id="tvrqTime"></span></div><div class="tvrq-buttons tvrq-primary">'+btn('back','',s.back,'')+btn('earlier','',s.earlier,'')+btn('play','',s.play,'pri')+btn('later','',s.later,'')+btn('next','',s.next,'')+'</div><div class="tvrq-buttons tvrq-player-extra">'+btn('fav','',s.save,'',false)+'<span id="tvrqTimer"></span>'+[0,15,30,60].map(function(m){return btn('timer',m,m?m+' '+s.min:s.off,'',timerMin===m);}).join('')+'</div><p id="tvrqStatus" role="status"></p><audio preload="metadata"></audio>';
    document.body.appendChild(d); document.documentElement.classList.add('tvrq-playing');
    var a=d.querySelector('audio'); player={box:d,audio:a,ep:ep,queue:sel(),resume:0,deadline:0,lastSaved:0,tick:0};
    player.scrub=window.EKTV.scrub(node('#tvrqProgress'),a,node('[data-act="rq-play"]'),sync);
    a.addEventListener('loadedmetadata',function(){ if(!player || player.audio!==a)return; if(player.resume>0&&a.duration>player.resume+4) a.currentTime=player.resume; player.resume=0; sync(); });
    a.addEventListener('playing',function(){ if(!player||player.audio!==a)return; if(timerMin&&!player.deadline)player.deadline=Date.now()+timerMin*60000;status('');sync(); });
    a.addEventListener('pause',sync);
    a.addEventListener('timeupdate',function(){ if(!player || player.audio!==a)return; sync(); if(Math.abs(a.currentTime-player.lastSaved)>8){player.lastSaved=a.currentTime;savePosition();} });
    a.addEventListener('ended',function(){ if(!player || player.audio!==a)return; delete pos[key(player.ep)];st();if(player.deadline&&Date.now()>=player.deadline){player.deadline=0;timerMin=0;sync();status(s.timerEnd);return;}if(!next()){sync();status(s.ended);} });
    a.addEventListener('error',function(){ if(player&&player.audio===a){status(s.error);sync();} });
    player.tick=setInterval(function(){ if(!player)return; if(player.deadline&&Date.now()>=player.deadline){player.deadline=0;timerMin=0;pause();status(s.timerEnd);} sync(); },500);
    loadEpisode(ep, Number(pos[key(ep)])||0);
    window.EKTV.focus(node('[data-act="rq-play"]'));play();
  }
  function close(){
    if(!player)return false;
    var p=player; savePosition(); player=null; clearInterval(p.tick);p.audio.pause();p.audio.removeAttribute('src');p.audio.load();p.box.parentNode.removeChild(p.box);document.documentElement.classList.remove('tvrq-playing');return true;
  }
  function act(el, draw, resetFocus){
    var a=el.getAttribute('data-act').slice(3), id=el.getAttribute('data-id');
    if(a==='lang'){lang=id==='en'?'en':'ar';filter='stories'; resetFocus();draw(true);}
    else if(a==='reset'){lang=''; resetFocus(); draw(true);}
    else if(a==='filter'){filter=sections.indexOf(id)>=0?id:'stories';draw();}
    else if(a==='open'){for(var i=0;i<C.length;i++)if(C[i].id===id){open(C[i]);break;}}
    else if(a==='back'){if(close())draw();}
    else if(a==='play'){if(player){if(player.audio.paused)play();else pause();}}
    else if(a==='earlier')seek(-15);
    else if(a==='later')seek(15);
    else if(a==='next'){savePosition();next();if(el.hidden)window.EKTV.focus(node('[data-act="rq-play"]'));}
    else if(a==='fav'&&player){var e=player.ep.id;if(saved[e])delete saved[e];else saved[e]=true;st();sync();}
    else if(a==='timer'&&player){timerMin=+id;player.deadline=timerMin&&!player.audio.paused?Date.now()+timerMin*60000:0;sync();}
  }
  function keydown(e){
    if(!player)return false;
    var k=e.keyCode,n=e.key;
    if(k===415||n==='MediaPlay') play();
    else if(k===19||n==='MediaPause') pause();
    else if(k===179||n==='MediaPlayPause'||k===32){if(player.audio.paused)play();else pause();}
    else if(k===417||n==='MediaFastForward') seek(30);
    else if(k===412||n==='MediaRewind') seek(-30);
    else return false;
    return true;
  }
  window.EKTVReyah={page:page,act:act,close:close,view:function(){return player&&player.box;},media:function(){return player&&player.audio;},scrubber:function(){return player&&player.scrub;},keydown:keydown};
})();
