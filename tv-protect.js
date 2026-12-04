// Elaf Kids Screen Protection (TV mode). ES5 only: no ?. / ?? / spread, safe for Chromium 79 (webOS 6).
(function(){
  var KEY = 'ek-tv-prot';
  var DEF = { sleepEnd: 0, limitMin: 0, night: 'off', blackMin: 5, bg: 0 };
  var S = {};
  try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { S = {}; }
  for (var k in DEF) if (S[k] == null) S[k] = DEF[k];
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  var SS_MIN = 2;                 // screensaver after 2 min without activity (video not playing)
  var BG_EVERY = 10 * 60 * 1000;  // change whole background every 10 min
  var DRIFT_EVERY = 60 * 1000;    // move the top bar / logo every minute
  var $ = function(s){ return document.querySelector(s); };
  var T = function(){ return window.EKTV || {}; };

  var lastAct = Date.now(), mode = 'none', sessPlayed = 0, lastBg = Date.now(), lastDrift = 0, warned = false, driftI = 0;
  var PAL = [
    'radial-gradient(120% 90% at 80% 0%,#2f45d6 0%,#1b2a8f 45%,#0d1450 100%)',
    'radial-gradient(120% 90% at 20% 0%,#7a3fd1 0%,#3f2a8f 45%,#190f50 100%)',
    'radial-gradient(120% 90% at 80% 100%,#1fa5b8 0%,#17508f 45%,#0a1f50 100%)',
    'radial-gradient(120% 90% at 50% 0%,#c2457a 0%,#6a2a8f 45%,#220f50 100%)',
    'radial-gradient(120% 90% at 20% 100%,#2fa56a 0%,#1b6a6f 45%,#0d3050 100%)'
  ];
  var DRIFT = [[0, 0], [14, 6], [-12, 10], [10, -8], [-14, -4], [6, 12]];

  // ---------- overlays ----------
  function el(id, cls){ var d = document.createElement('div'); d.id = id; if (cls) d.className = cls; document.body.appendChild(d); return d; }
  var bg = el('tvbg'), night = el('tvnight'), ss = el('tvss'), blk = el('tvblack'), lock = el('tvlock'), pad = el('prpad');
  bg.innerHTML = '<div class="l on"></div><div class="l"></div>';
  bg.firstChild.style.background = PAL[S.bg % PAL.length];
  ss.innerHTML = '<div class="sl on"></div><div class="sl"></div><div class="sl"></div><div class="sl"></div>' +
    '<span class="st s1">⭐</span><span class="st s2">🌙</span><span class="st s3">✨</span><span class="st s4">☁️</span><span class="st s5">⭐</span><span class="st s6">✨</span><span class="st s7">🌙</span><span class="st s8">☁️</span>' +
    '<div class="sbub"><i></i><span>إيلاف <em>كيدز</em></span></div>';
  var SSBG = ['linear-gradient(135deg,#1b2a8f,#4b2a8f)', 'linear-gradient(135deg,#0a3a6b,#1b8f8f)', 'linear-gradient(135deg,#5a1f7a,#c2457a)', 'linear-gradient(135deg,#0d3050,#2f8f6a)'];
  var sls = ss.querySelectorAll('.sl'); for (var i = 0; i < sls.length; i++) sls[i].style.background = SSBG[i];

  // ---------- helpers ----------
  function playing(){
    var P = T().player && T().player();
    return !!(P && P.vid && !P.vid.paused && !P.vid.ended);
  }
  function setMode(m){
    mode = m;
    ss.className = m === 'ss' ? 'on' : ''; blk.className = m === 'black' ? 'on' : ''; lock.className = m === 'lock' ? 'on' : '';
    document.body.classList.toggle('tv-prot-off', m !== 'none' && m !== 'pad');
  }
  function nightOn(){
    if (S.night === 'on') return true;
    if (S.night === 'auto') { var h = new Date().getHours(); return h >= 19 || h < 6; }
    return false;
  }
  function applyNight(){ night.className = nightOn() ? 'on' : ''; document.body.classList.toggle('tv-night', nightOn()); }
  function remaining(){ return S.sleepEnd ? Math.max(0, Math.round((S.sleepEnd - Date.now()) / 60000)) : 0; }

  // ---------- parent gate (PIN, or a small sum when no PIN is set) ----------
  var padCb = null, padBuf = '', padAns = '', padIdx = 0;
  function askParent(msg, cb){
    var hasPin = !!(window.EK && EK.parent && EK.parent.pinHash && EK.pCheckPin);
    var a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
    padAns = hasPin ? '' : String(a + b); padBuf = ''; padCb = cb; padIdx = 4;
    var keys = [1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '✔'], h = '';
    for (var i = 0; i < keys.length; i++) h += '<div class="tvf tv-btn pk" data-i="' + i + '" data-k="' + keys[i] + '">' + keys[i] + '</div>';
    pad.innerHTML = '<div class="pbox"><h2>' + msg + '</h2><p>' + (hasPin ? 'اكتب البين كود بتاع ولي الأمر' : 'سؤال لولي الأمر: كام ' + a + ' + ' + b + ' ؟') + '</p><div class="pval" id="pval">&nbsp;</div><div class="pgrid">' + h + '</div><div class="tvf tv-btn pk" data-i="12" data-k="x">✕ إلغاء</div></div>';
    pad.className = 'on'; prevMode = mode; mode = 'pad'; padFocus(4);
  }
  var prevMode = 'none';
  function padFocus(i){
    padIdx = i; var all = pad.querySelectorAll('.pk');
    for (var j = 0; j < all.length; j++) all[j].classList.toggle('on', +all[j].getAttribute('data-i') === i);
  }
  function padShow(){
    var v = $('#pval'); if (!v) return;
    var hasPin = !padAns; v.textContent = padBuf ? (hasPin ? padBuf.replace(/./g, '●') : padBuf) : '\u00a0';
  }
  function padClose(ok){
    pad.className = ''; pad.innerHTML = ''; mode = prevMode === 'pad' ? 'none' : prevMode;
    var cb = padCb; padCb = null; if (ok && cb) cb();
    if (T().render && !(mode === 'lock')) {}
  }
  function padKey(k){
    if (k === 'x') { padClose(false); return; }
    if (k === '⌫') { padBuf = padBuf.slice(0, -1); padShow(); return; }
    if (k === '✔') {
      var ok = padAns ? padBuf === padAns : !!(EK.pCheckPin && EK.pCheckPin(padBuf));
      if (ok) padClose(true); else { padBuf = ''; padShow(); var v = $('#pval'); if (v) v.textContent = 'غلط ❌'; setTimeout(padShow, 900); }
      return;
    }
    if (padBuf.length < 8) { padBuf += k; padShow(); }
  }
  function padNav(code){
    var i = padIdx;
    if (i === 12) { if (code === 38) i = 10; else return; }
    else if (code === 37) i = i % 3 === 0 ? i : i - 1;
    else if (code === 39) i = i % 3 === 2 ? i : i + 1;
    else if (code === 38) i = i >= 3 ? i - 3 : i;
    else if (code === 40) i = i >= 9 ? 12 : i + 3;
    padFocus(i);
  }

  // ---------- screens ----------
  function wake(){ if (mode === 'ss' || mode === 'black') setMode('none'); lastAct = Date.now(); }
  function showSS(){ setMode('ss'); }
  function showBlack(msg){
    blk.innerHTML = msg ? '<div class="bm">' + msg + '</div>' : '';
    setMode('black');
  }
  function showLock(){
    var P = T().player && T().player(); if (P && T().closePlayer) T().closePlayer();
    lock.innerHTML = '<div class="lbox"><div class="lm">🌙</div><h1>خلصنا وقت المشاهدة النهاردة</h1><p>يلا نلعب ونرتاح شوية!</p><div class="tvf tv-btn on" id="lkbtn">👨‍👩‍👧 ولي الأمر: كمّل</div></div>';
    setMode('lock');
  }
  function sleepEnded(){
    S.sleepEnd = 0; S.sleepMin = 0; save(); warned = false;
    var P = T().player && T().player(); if (P && T().closePlayer) T().closePlayer();
    showBlack('تصبح على خير يا إيلاف 🌙');
  }

  // ---------- settings page (rendered by tv.js) ----------
  function opts(act, arr, curVal, labelFn){
    var h = '';
    for (var i = 0; i < arr.length; i++) h += '<div class="tvf tv-btn' + (String(arr[i]) === String(curVal) ? ' pri' : '') + '" data-key="pr:' + act + ':' + arr[i] + '" data-act="pr-' + act + '" data-v="' + arr[i] + '">' + labelFn(arr[i]) + '</div>';
    return h;
  }
  var mins = function(v){ return +v ? v + ' د' : 'إيقاف'; };
  function page(){
    var rem = remaining(), sl = S.sleepEnd ? Math.max(1, rem) : 0;
    var sleepCur = S.sleepEnd ? (S.sleepMin || 0) : 0;
    return '<div class="tv-prot"><h1>🛡️ حماية الشاشة</h1>' +
      '<div class="pr"><h3>⏰ مؤقت النوم' + (S.sleepEnd ? ' <small>(فاضل ' + sl + ' دقيقة)</small>' : '') + '</h3><div class="tv-btns">' + opts('sleep', [0, 30, 60, 90, 120], sleepCur, mins) + '</div></div>' +
      '<div class="pr"><h3>🔒 إيقاف تلقائي بعد مدة مشاهدة (لولي الأمر)</h3><div class="tv-btns">' + opts('limit', [0, 30, 60, 90, 120], S.limitMin, mins) + '</div></div>' +
      '<div class="pr"><h3>🌙 الوضع الليلي (ألوان هادية)</h3><div class="tv-btns">' + opts('night', ['off', 'on', 'auto'], S.night, function(v){ return v === 'off' ? 'إيقاف' : v === 'on' ? 'شغّال' : 'تلقائي (٧م - ٦ص)'; }) + '</div></div>' +
      '<div class="pr"><h3>⬛ شاشة سودا بعد عدم الاستخدام (التلفزيون يشغّل توفير الطاقة)</h3><div class="tv-btns">' + opts('black', [5, 10, 20, 0], S.blackMin, function(v){ return +v ? v + ' دقايق' : 'مفيش'; }) + '</div></div>' +
      '<p class="pn">شاشة التوقف المتحركة بتشتغل بعد دقيقتين من غير استخدام، ولما الفيديو يشتغل بتتأجل. اضغط أي زرار علشان ترجع.</p></div>';
  }
  function act(elm){
    var a = elm.getAttribute('data-act'), v = elm.getAttribute('data-v'), T_ = T();
    if (a === 'pr-sleep') {
      S.sleepEnd = +v ? Date.now() + (+v) * 60000 : 0; S.sleepMin = +v; warned = false; save();
      if (T_.toast) T_.toast(+v ? 'مؤقت النوم: ' + v + ' دقيقة' : 'اتلغى مؤقت النوم');
    } else if (a === 'pr-night') { S.night = v; save(); applyNight(); }
    else if (a === 'pr-black') { S.blackMin = +v; save(); }
    else if (a === 'pr-limit') {
      var nv = +v;
      askParent('🔒 للتأكيد', function(){ S.limitMin = nv; sessPlayed = 0; save(); if (T_.toast) T_.toast(nv ? 'إيقاف تلقائي بعد ' + nv + ' دقيقة' : 'اتلغى الإيقاف التلقائي'); if (T_.render) T_.render(); });
      return;
    }
    if (T_.render) T_.render();
  }

  // ---------- input ----------
  window.addEventListener('keydown', function(e){
    var c = e.keyCode;
    if (mode === 'pad') {
      e.preventDefault(); e.stopPropagation(); lastAct = Date.now();
      if (c === 27 || c === 10009 || c === 461 || c === 8 && !padBuf) { padClose(false); return; }
      if (c >= 48 && c <= 57) { padKey(String(c - 48)); return; }
      if (c >= 96 && c <= 105) { padKey(String(c - 96)); return; }
      if (c === 8) { padKey('⌫'); return; }
      if (c >= 37 && c <= 40) { padNav(c); return; }
      if (c === 13) { var cur = pad.querySelector('.pk.on'); if (cur) padKey(cur.getAttribute('data-k')); }
      return;
    }
    if (mode === 'ss' || mode === 'black') { e.preventDefault(); e.stopPropagation(); wake(); return; }
    if (mode === 'lock') {
      e.preventDefault(); e.stopPropagation(); lastAct = Date.now();
      if (c === 13 || c === 32) askParent('🔒 كمّل المشاهدة', function(){ sessPlayed = 0; setMode('none'); });
      return;
    }
    lastAct = Date.now();
  }, true);
  function pointer(e){
    if (mode === 'pad') {
      if (e.type === 'click') { var b = e.target.closest ? e.target.closest('.pk') : null; if (b) { e.stopPropagation(); padFocus(+b.getAttribute('data-i')); padKey(b.getAttribute('data-k')); } }
      return;
    }
    if (mode === 'ss' || mode === 'black') { if (e.type !== 'mousemove') { e.preventDefault(); e.stopPropagation(); } wake(); return; }
    if (mode === 'lock') { if (e.type === 'click' && e.target.closest && e.target.closest('#lkbtn')) { e.stopPropagation(); askParent('🔒 كمّل المشاهدة', function(){ sessPlayed = 0; setMode('none'); }); } else if (e.type === 'click') e.stopPropagation(); return; }
    lastAct = Date.now();
  }
  window.addEventListener('click', pointer, true);
  window.addEventListener('touchstart', pointer, true);
  var lmx = -1, lmy = -1;
  window.addEventListener('mousemove', function(e){ if (Math.abs(e.clientX - lmx) + Math.abs(e.clientY - lmy) < 6) return; lmx = e.clientX; lmy = e.clientY; pointer(e); }, true);

  // ---------- ticker ----------
  function tick(){
    var now = Date.now(), pl = playing();
    applyNight();
    // keep-alive while a video really plays
    if (pl && (mode === 'none')) { lastAct = now; sessPlayed++; }
    if (!pl && now - lastAct > 10 * 60000 && mode !== 'lock') sessPlayed = 0; // a long break resets the watch session
    // parent auto-stop
    if (S.limitMin && sessPlayed >= S.limitMin * 60 && mode !== 'lock' && mode !== 'pad') { sessPlayed = 0; showLock(); return; }
    // sleep timer
    if (S.sleepEnd) {
      if (now >= S.sleepEnd) sleepEnded();
      else if (!warned && S.sleepEnd - now <= 60000) { warned = true; if (T().toast) T().toast('فاضل دقيقة وينتهي مؤقت النوم 🌙'); }
    }
    var idle = now - lastAct;
    if (mode === 'none' && !pl) {
      if (S.blackMin && idle >= S.blackMin * 60000) showBlack('');
      else if (idle >= SS_MIN * 60000) showSS();
    } else if (mode === 'ss' && S.blackMin && idle >= S.blackMin * 60000) showBlack('');
    // slow background change + pixel drift (burn-in protection)
    if (mode === 'none') {
      if (now - lastBg >= BG_EVERY) { lastBg = now; S.bg = (S.bg + 1) % PAL.length; save(); var ls = bg.querySelectorAll('.l'), on = bg.querySelector('.l.on'), nx = on === ls[0] ? ls[1] : ls[0]; nx.style.background = PAL[S.bg]; nx.className = 'l on'; on.className = 'l'; }
      if (now - lastDrift >= DRIFT_EVERY) { lastDrift = now; driftI = (driftI + 1) % DRIFT.length; var d = DRIFT[driftI]; document.documentElement.style.setProperty('--dx', d[0] + 'px'); document.documentElement.style.setProperty('--dy', d[1] + 'px'); }
    }
  }
  setInterval(tick, 1000);
  document.addEventListener('visibilitychange', function(){ if (!document.hidden) lastAct = Date.now(); });
  applyNight();
  window.EKProt = { page: page, act: act, state: S, _tick: tick, _askParent: askParent };
})();
