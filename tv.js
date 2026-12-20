(function(){ try {
  window.__ekLog = []; var t0 = Date.now(); function L(x){ window.__ekLog.push(((Date.now() - t0) / 1000).toFixed(1) + ' ' + x); if (window.__ekLog.length > 14) window.__ekLog.shift(); }
  var op = HTMLMediaElement.prototype.pause;
  HTMLMediaElement.prototype.pause = function(){ var st = ''; try { st = (new Error().stack || '').split('\n').slice(2, 4).map(function(l){ return l.replace(/^.*?at /, '').replace(/https?:\/\/[^\/]+\//, '').trim(); }).join(' < '); } catch (e) {} L('PAUSE() by ' + (this.id || this.tagName) + ' ' + st); return op.apply(this, arguments); };
  document.addEventListener('keydown', function(e){ L('key ' + e.keyCode); }, true);
  document.addEventListener('click', function(e){ L('click ' + ((e.target && (e.target.id || e.target.className)) || '')); }, true);
  document.addEventListener('visibilitychange', function(){ L('vis ' + document.visibilityState); });
  window.addEventListener('blur', function(){ L('blur'); }); window.addEventListener('focus', function(){ L('focus'); });
} catch (e) {} })();
// Elaf Kids TV mode: remote-first interface (arrow keys + OK + Back), series/seasons, QR sign-in
(function(){
  var SUPA_H = { apikey: SUPA_KEY, 'Content-Type': 'application/json' };
  var root = document.getElementById('tv');
  var $ = function(s, r){ return (r || document).querySelector(s); };
  var stack = [], cur = { s: 'home', a: {} }, lastKey = {};
  var tvTok = localStorage.getItem('ek-tvtok') || '', tvMail = localStorage.getItem('ek-tvmail') || '';

  // ---------- helpers ----------
  function okV(v){ return !EK.pAllowed || EK.pAllowed(v); }
  function vids(){ return VIDEOS.filter(okV); }
  function dsec(v){ var p = String(v.dur || '0:0').split(':').map(Number); return p.length === 2 ? p[0] * 60 + p[1] : (p[0] || 0); }
  function prog(v){ var d = dsec(v), p = EK.pos[v.id]; return p && d ? Math.min(1, p / d) : 0; }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function toast(t){
    var b = $('#tvtoast'); b.innerHTML = '<span>' + esc(t) + '</span>';
    var s = b.firstChild; setTimeout(function(){ s.classList.add('show'); }, 10); setTimeout(function(){ s.classList.remove('show'); }, 2600);
  }
  function rpc(name, body){
    return fetch(SUPA_URL + '/rest/v1/rpc/' + name, { method: 'POST', headers: SUPA_H, body: JSON.stringify(body) })
      .then(function(r){ return r.ok ? r.text().then(function(t){ return t ? JSON.parse(t) : null; }) : Promise.reject(r.status); });
  }
  function contEp(s){ // episode to play for a series: resume, else next unwatched, else first
    var eps = seriesEps(s.id).filter(okV); if (!eps.length) return null;
    var r = eps.find(function(e){ var p = prog(e); return p > 0 && p < .95; });
    if (r) return { v: r, resume: true };
    var nu = eps.find(function(e){ return !EK.hist[e.id]; });
    return { v: nu || eps[0], resume: false };
  }

  // ---------- cards ----------
  function card(v, o){
    o = o || {}; var p = prog(v), ser = seriesOf(v);
    return '<div class="tvf tv-card" data-key="v:' + v.id + '" data-act="play" data-id="' + v.id + '">' +
      '<div class="im"><img src="' + esc(v.thumb) + '" alt="">' +
      (o.ep && v.ep ? '<span class="b">' + epW(v) + '</span>' : (v.badge ? '<span class="b">' + esc(v.badge) + '</span>' : '')) +
      '<span class="d">' + esc(v.dur) + '</span>' + (p ? '<div class="pg"><i style="width:' + Math.round(p * 100) + '%"></i></div>' : '') + '</div>' +
      '<div class="t">' + esc(v.title) + '</div></div>';
  }
  function scard(s){
    var n = seriesEps(s.id).filter(okV).length;
    return '<div class="tvf tv-card wide" data-key="s:' + s.id + '" data-act="series" data-id="' + s.id + '"><div class="im"><img src="' + esc(s.art) + '" alt=""><span class="d">' + n + ' حلقة</span></div><div class="t">' + esc(s.title) + '</div></div>';
  }
  function row(title, html){ return '<section class="tv-row"><h2>' + title + '</h2><div class="tv-rail">' + html + '</div></section>'; }
  function top(tab){
    var t = function(k, label){ return '<div class="tvf tv-tab' + (tab === k ? ' cur' : '') + '" data-key="t:' + k + '" data-act="nav" data-id="' + k + '">' + label + '</div>'; };
    return '<div class="tv-top' + (tab === 'home' ? ' ov' : '') + '"><div class="tv-logo"><i></i><span>إيلاف <em>كيدز</em></span></div>' +
      t('home', 'الرئيسية') + t('series', 'المسلسلات') + t('all', 'كل الحكايات') + t('reyah', 'ريح قلبك') + t('prot', '🛡️ الحماية') + t('pair', tvTok ? 'حسابي' : 'تسجيل الدخول') + '</div>';
  }

  // ---------- screens ----------
  function home(){
    var h = top('home'), body = '';
    var s0 = SERIES[0], ce = s0 && contEp(s0);
    var sl = HERO.map(function(x, i){
      if (x.v) { var vv = VIDEOS.find(function(q){ return q.id === x.v; }); return vv && okV(vv) ? { art: x.art, tag: x.tag, title: vv.title, line: x.line, baked: !!(x.baked || x.full), act: 'play', id: vv.id } : null; }
      var ss = SERIES.find(function(q){ return q.id === x.s; }); if (!ss || !seriesEps(ss.id).filter(okV).length) return null;
      return { art: x.art, tag: x.tag, title: ss.title, line: x.line || ss.desc, baked: false, act: 'series', id: ss.id };
    }).filter(Boolean);
    if (sl.length) body += '<div class="tv-ban" id="tvban">' + sl.map(function(x, i){
      return '<div class="tv-bs' + (i === 0 ? ' on' : '') + '"><img src="' + esc(x.art) + '" alt="">' + (x.baked ? '' : '<div class="tv-bt"><span class="tg">▶ ' + esc(x.tag) + '</span><h1>' + esc(x.title) + '</h1><p>' + esc(x.line) + '</p></div>') +
        '<div class="tv-bb"><div class="tvf tv-btn pri" data-key="ban:' + i + '" data-act="' + x.act + '" data-id="' + esc(x.id) + '">▶ شاهد الآن</div></div></div>';
    }).join('') + '<div class="tv-bd">' + sl.map(function(x, i){ return '<i' + (i === 0 ? ' class="on"' : '') + '></i>'; }).join('') + '</div></div>';
    var ce = null;
    var all = vids();
    var cont = all.filter(function(v){ var p = prog(v); return p > 0 && p < .95; }).sort(function(a, b){ return (EK.hist[b.id] || 0) - (EK.hist[a.id] || 0); });
    if (cont.length) body += row('▶ أكمل المشاهدة', cont.map(function(v){ return card(v, { ep: 1 }); }).join(''));
    if (SERIES.length) body += row('📺 المسلسلات', SERIES.map(scard).join(''));
    SERIES.forEach(function(s){
      var eps = seriesEps(s.id).filter(okV);
      if (eps.length) body += row('🌟 ' + esc(s.title), eps.map(function(v){ return card(v, { ep: 1 }); }).join(''));
    });
    var loose = all.filter(function(v){ return !v.series; });
    if (loose.length) body += row('🌙 حكايات تانية', loose.map(function(v){ return card(v); }).join(''));
    return h + '<div class="tv-main" id="tvmain">' + (body || '<div class="tv-empty">قريباً! لسه بنحضّر حكايات جديدة 🌙</div>') + '</div>';
  }
  function seriesList(){
    return top('series') + '<div class="tv-main" id="tvmain"><div class="tv-grid">' +
      SERIES.map(function(s){ return scard(s); }).join('') + '</div></div>';
  }
  function allList(){
    return top('all') + '<div class="tv-main" id="tvmain"><div class="tv-grid">' + vids().map(function(v){ return card(v, { ep: 1 }); }).join('') + '</div></div>';
  }
  function seriesPage(id, sn){
    var s = SERIES.find(function(x){ return x.id === id; }); if (!s) return home();
    var all = seriesEps(id).filter(okV);
    var seasons = []; all.forEach(function(e){ var n = e.season || 1; if (seasons.indexOf(n) < 0) seasons.push(n); });
    seasons.sort(function(a, b){ return a - b; });
    var csn = seasons.indexOf(sn) >= 0 ? sn : (seasons[0] || 1);
    var eps = all.filter(function(e){ return (e.season || 1) === csn; });
    var ce = contEp(s);
    var stitle = function(n){ var x = (s.seasons || []).find(function(z){ return z.n === n; }); return x ? x.title : 'الموسم ' + n; };
    return top('series') + '<div class="tv-main" id="tvmain"><div class="tv-hero"><img src="' + esc(s.art) + '" alt=""><div class="tv-hero-b"><h1>' + esc(s.title) + '</h1><p>' + esc(s.desc) + '</p><div class="tv-btns">' +
      (ce ? '<div class="tvf tv-btn pri" data-key="sp:play" data-act="play" data-id="' + ce.v.id + '">▶ ' + (ce.resume ? 'كمّل الحلقة ' + ce.v.ep : 'شغّل الحلقة ' + ce.v.ep) + '</div>' : '') + '</div></div></div>' +
      (seasons.length > 1 ? '<div class="tv-seasons">' + seasons.map(function(n){ return '<div class="tvf tv-btn' + (n === csn ? ' pri' : '') + '" data-key="sn:' + n + '" data-act="season" data-id="' + id + '" data-n="' + n + '">' + esc(stitle(n)) + '</div>'; }).join('') + '</div>' : '') +
      row(esc(stitle(csn)), eps.map(function(v){ return card(v, { ep: 1 }); }).join('') || '<div class="tv-empty">قريباً حلقات جديدة 🌙</div>') + '</div>';
  }
  var pairTimer = 0, pairOpenT = 0, pairCode = '', pairSec = '';
  function rnd(n){ var a = 'abcdefghijkmnpqrstuvwxyz23456789', o = '', b = new Uint8Array(n); (window.crypto || window.msCrypto).getRandomValues(b); for (var i = 0; i < n; i++) o += a[b[i] % a.length]; return o; }
  function pairPage(){
    if (tvTok) {
      return top('pair') + '<div class="tv-pair"><div><h1>✅ التلفزيون مربوط</h1><p style="font-size:1.8rem">الحساب: <b dir="ltr">' + esc(tvMail || '') + '</b><br>المشاهدة والمفضلة وإعدادات ولي الأمر بتتزامن مع الموبايل.</p>' +
        '<div class="tv-btns"><div class="tvf tv-btn pri" data-key="p:back" data-act="nav" data-id="home">رجوع للرئيسية</div><div class="tvf tv-btn" data-key="p:unlink" data-act="unlink">فصل الحساب</div></div></div></div>';
    }
    return top('pair') + '<div class="tv-pair"><div class="tv-qr" id="tvqr"></div><div><h1>سجّل دخولك بالموبايل 📱</h1><ol><li>افتح كاميرا الموبايل وصوّب على الكود</li><li>سجّل دخولك بحسابك (نفس حساب الموقع)</li><li>دوس "ربط التلفزيون" وخلاص!</li></ol>' +
      '<div class="tv-btns"><div class="tvf tv-btn pri" data-key="p:skip" data-act="skip">كمّل من غير حساب</div></div><div class="st" id="tvpst">في انتظار المسح…</div></div></div>';
  }
  function startPair(){
    stopPair();
    pairSec = rnd(32);
    function open(){
      pairCode = rnd(20);
      rpc('tv_open', { p_code: pairCode, p_token: pairSec }).then(function(){
        var url = 'https://elafkids.com/pair.html?c=' + pairCode;
        var q = qrcode(0, 'M'); q.addData(url); q.make();
        var el = $('#tvqr'); if (el) el.innerHTML = q.createSvgTag({ cellSize: 6, margin: 0, scalable: true });
      }).catch(function(){ var e = $('#tvpst'); if (e) e.textContent = 'مشكلة في الاتصال.. هنحاول تاني'; });
    }
    open();
    pairOpenT = setInterval(open, 9 * 60 * 1000);
    pairTimer = setInterval(function(){
      rpc('tv_check', { p_token: pairSec }).then(function(mail){
        if (!mail) return;
        stopPair();
        tvTok = pairSec; tvMail = mail; localStorage.setItem('ek-tvtok', tvTok); localStorage.setItem('ek-tvmail', tvMail);
        toast('تم ربط حسابك ✅');
        pull(true).then(function(changed){ if (changed) location.reload(); else go('home', {}, true); });
      }).catch(function(){});
    }, 3000);
  }
  function stopPair(){ clearInterval(pairTimer); clearInterval(pairOpenT); pairTimer = pairOpenT = 0; }

  // ---------- cloud sync (linked-device token, no password on the TV) ----------
  var KEYS = ['likes', 'hist', 'pos', 'later', 'pls', 'viewed', 'parent'];
  var pushT = 0;
  EK.cloudPush = function(){
    if (!tvTok) return; clearTimeout(pushT);
    pushT = setTimeout(function(){
      var st = { updatedAt: Date.now() }, kid = EK.activeKid || '_shared';
      KEYS.forEach(function(k){ st[kid + ':' + k] = EK[k]; });
      st.kids = EK.kids || []; st.activeKid = EK.activeKid || '';
      rpc('tv_put_state', { p_token: tvTok, p_state: st }).then(function(){ localStorage.setItem('ek-sync-ts', '' + st.updatedAt); }).catch(function(){});
    }, 2500);
  };
  var _save = EK.save.bind(EK);
  EK.save = function(k){ _save(k); EK.cloudPush(); };
  EK.kids = JSON.parse(localStorage.getItem('ek-kids') || '[]');
  EK.activeKid = localStorage.getItem('ek-active-kid') || '';
  function pull(force){
    if (!tvTok) return Promise.resolve(false);
    return rpc('tv_get_state', { p_token: tvTok }).then(function(st){
      if (!st || !st.updatedAt) return false;
      if (!force && st.updatedAt <= +(localStorage.getItem('ek-sync-ts') || 0)) return false;
      var kid = st.activeKid || '_shared';
      KEYS.forEach(function(k){
        var v = st[kid + ':' + k]; if (!v) return;
        EK[k] = (typeof v === 'object' && !Array.isArray(v)) ? Object.assign({}, v, EK[k]) : v;
        _save(k);
      });
      if (st.kids) localStorage.setItem('ek-kids', JSON.stringify(st.kids));
      localStorage.setItem('ek-active-kid', st.activeKid || '');
      localStorage.setItem('ek-sync-ts', '' + st.updatedAt);
      return true;
    }).catch(function(e){ if (e === 200 || e === 401) return false; return false; });
  }

  // ---------- navigation ----------
  var banT = 0;
  function reya(){ return window.EKTVReyah; }
  function reyaView(){ return reya() && reya().view(); }
  function render(storyFocus){
    if (reyaView()) return;
    var h = cur.s === 'series' ? seriesList() : cur.s === 'all' ? allList() : cur.s === 'reyah' && reya() ? top('reyah') + reya().page() : cur.s === 'sp' ? seriesPage(cur.a.id, cur.a.n) : cur.s === 'pair' ? pairPage() : cur.s === 'prot' ? top('prot') + '<div class="tv-main" id="tvmain">' + (window.EKProt ? EKProt.page() : '') + '</div>' : home();
    root.innerHTML = '<div class="tvs">' + h + '</div>';
    clearInterval(banT); var bn = $('#tvban'); if (bn && bn.querySelectorAll('.tv-bs').length > 1) { banT = setInterval(function(){ if (playerOpen() || document.hidden) return; var ss = bn.querySelectorAll('.tv-bs'), dd = bn.querySelectorAll('.tv-bd i'), k = 0, j; for (j = 0; j < ss.length; j++) if (ss[j].classList.contains('on')) k = j; var nx = (k + 1) % ss.length; for (j = 0; j < ss.length; j++) { ss[j].classList.toggle('on', j === nx); dd[j].classList.toggle('on', j === nx); } }, 6000); }
    if (cur.s === 'pair' && !tvTok) startPair(); else stopPair();
    var want = lastKey[cur.s + (cur.a.id || '')], el = want && $('.tvf[data-key="' + want.replace(/"/g, '') + '"]');
    if (!el) el = (storyFocus && $('.tvrq-card')) || $('.tv-main .tvf') || $('.tvf');
    focus(el, true);
  }
  function go(s, a, replace){
    if (!replace) { stack.push({ s: cur.s, a: cur.a }); if (stack.length > 20) stack.shift(); }
    cur = { s: s, a: a || {} }; render();
  }
  function exitOpen(){ return !!$('#tvexit'); }
  function exitClose(){ var d = $('#tvexit'); if (d) d.remove(); if (!playerOpen()) { var f = $('.tvf.on'); if (!f) focus($('.tvf')); } }
  function exitAsk(){
    if (exitOpen()) return;
    var d = document.createElement('div'); d.id = 'tvexit';
    d.innerHTML = '<div class="tvx-box"><div class="tvx-t">تخرج من إيلاف كيدز؟</div><div class="tvx-b"><div class="tvf tv-btn pri" data-key="ex:no" data-act="ex-no">▶ كمّل</div><div class="tvf tv-btn" data-key="ex:yes" data-act="ex-yes">✕ خروج</div></div></div>';
    document.body.appendChild(d); focus($('[data-act=ex-no]', d));
  }
  function exitApp(){
    try { if (window.webOS && webOS.platformBack) { webOS.platformBack(); } } catch (e) {}
    try { if (window.PalmSystem && PalmSystem.platformBack) { PalmSystem.platformBack(); } } catch (e) {}
    try { if (window.tizen && tizen.application) tizen.application.getCurrentApplication().exit(); } catch (e) {}
    try { window.close(); } catch (e) {}
    setTimeout(function(){ try { history.back(); } catch (e) {} }, 300);
  }
  function back(){
    if (exitOpen()) { exitClose(); return true; }
    if (qMenuClose()) return true;
    var scrub = activeScrub(); if (scrub && scrub.active() && scrub.pending()) { scrub.leave(); if(P)showOv(); return true; }
    if (playerOpen()) { closePlayer(); return true; }
    if (reyaView()) { reya().close(); render(); return true; }
    if (!stack.length) { exitAsk(); return true; }
    cur = stack.pop(); render(); return true;
  }
  function focus(el, instant){
    if (!el) return;
    var old = $('.tvf.on'), scrub = activeScrub();
    if (old && old !== el) { old.classList.remove('on'); if (scrub && scrub.el === old) { scrub.cancel(); if (document.activeElement === old) old.blur(); } }
    el.classList.add('on');
    var k = el.getAttribute('data-key'); if (k && !playerOpen() && !reyaView()) lastKey[cur.s + (cur.a.id || '')] = k;
    if (!playerOpen() && el.getAttribute('data-act') === 'play') warm(el);
    try {
      var main = $('#tvmain');
      if (main && !playerOpen() && !reyaView()) {
        var list = el.closest('.tvrq-list');
        if (list) {
          var itemBox = el.getBoundingClientRect(), listBox = list.getBoundingClientRect(), pad = 12;
          if (itemBox.top < listBox.top + pad) list.scrollTop -= listBox.top + pad - itemBox.top;
          else if(itemBox.bottom > listBox.bottom - pad) list.scrollTop += itemBox.bottom - listBox.bottom + pad;
        }
        if (cur.s === 'reyah') return;
        var rail = el.closest('.tv-rail');
        if (rail) { var rr = rail.getBoundingClientRect(), er = el.getBoundingClientRect(); rail.scrollLeft += (er.left + er.width / 2) - (rr.left + rr.width / 2); }
        var mr = main.getBoundingClientRect(), r2 = el.getBoundingClientRect();
        var target = main.scrollTop + (r2.top + r2.height / 2) - (mr.top + mr.height * 0.45);
        main.scrollTop = (el.closest('.tv-top') || el.closest('.tv-ban')) ? 0 : Math.max(0, target);
      }
    } catch (e) {}
  }
  var warmT = 0, warmId = '';
  function warm(el){
    var id = el && el.getAttribute('data-id'); if (!id || id === warmId) return;
    clearTimeout(warmT);
    warmT = setTimeout(function(){
      var v = VIDEOS.find(function(x){ return x.id === id; }); if (!v) return;
      warmId = id;
      /* warm fetch removed: it competed with the real playback request on the TV */
    }, 120);
  }
  function vis(el){ return el.offsetParent !== null || el.getClientRects().length; }
  function move(dir){
    var scope = exitOpen() ? $('#tvexit') : playerOpen() ? $('#tvplayer') : reyaView() || root;
    var all = [].slice.call(scope.querySelectorAll('.tvf')).filter(vis);
    var c = $('.tvf.on'); if (!c || all.indexOf(c) < 0) { focus(all[0]); return; }
    if (scope === root && cur.s === 'reyah' && moveReyah(dir,c)) return;
    var r = c.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, best = null, bs = 1e9;
    all.forEach(function(el){
      if (el === c) return;
      var b = el.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, dx = x - cx, dy = y - cy, prim, sec;
      if (dir === 'left') { prim = -dx; sec = Math.abs(dy); if (sec > Math.max(r.height, b.height) * .7) return; }
      else if (dir === 'right') { prim = dx; sec = Math.abs(dy); if (sec > Math.max(r.height, b.height) * .7) return; }
      else if (dir === 'up') { prim = -dy; sec = Math.abs(dx); if (prim < 8) return; }
      else { prim = dy; sec = Math.abs(dx); if (prim < 8) return; }
      if (prim < 2) return;
      var sc = prim + sec * (dir === 'up' || dir === 'down' ? 2.2 : 3);
      if (sc < bs) { bs = sc; best = el; }
    });
    if (best) focus(best);
  }

  function moveReyah(dir,c){
    var list=$('.tvrq-list'); if(!list) return false;
    var cards=[].slice.call(list.querySelectorAll('.tvrq-card'));
    var i=cards.indexOf(c), cols=cards.length>1 && Math.abs(cards[0].offsetTop-cards[1].offsetTop)<4?2:1;
    if(i>=0){
      var next=i;
      if(dir==='up'){
        if(i>=cols)next=i-cols;
        else {focus($('[data-act="rq-filter"].pri') || $('.tvrq-filters .tvf'));return true;}
      } else if(dir==='down')next=i+cols;
      else {
        var rtl=getComputedStyle(list).direction==='rtl', delta=(dir==='right'?1:-1)*(rtl?-1:1);
        if(cols===2 && Math.floor(i/cols)===Math.floor((i+delta)/cols))next=i+delta;
      }
      if(cards[next]&&next!==i)focus(cards[next]);
      return true;
    }
    if(c.getAttribute('data-act')==='rq-filter' && dir==='down' && cards.length){
      var x=c.getBoundingClientRect().left+c.offsetWidth/2;
      var first=cards[0], other=cols===2?cards[1]:null;
      var dist=function(e){return Math.abs(e.getBoundingClientRect().left+e.offsetWidth/2-x);};
      focus(other&&dist(other)<dist(first)?other:first);
      return true;
    }
    return false;
  }

  // ---------- actions ----------
  function act(el){
    var a = el.getAttribute('data-act'), id = el.getAttribute('data-id');
    if (a === 'p-q') { qMenuOpen(); return; }
    if (a === 'p-qset') { qSet(id); return; }
    if (a === 'ex-no') { exitClose(); return; }
    if (a === 'ex-yes') { exitApp(); return; }
    if (!a) return;
    if (a.indexOf('rq-') === 0) { if (reya()) reya().act(el, render, function(){ delete lastKey.reyah; }); return; }
    if (a === 'play') openPlayer(id);
    else if (a === 'series') go('sp', { id: id });
    else if (a === 'season') go('sp', { id: id, n: +el.getAttribute('data-n') }, true);
    else if (a === 'nav') { if (id === 'reyah') { if (cur.s !== 'reyah') go('reyah'); return; } stack = []; if (id === 'home') cur = { s: 'home', a: {} }; else if (id === 'series') cur = { s: 'series', a: {} }; else if (id === 'all') cur = { s: 'all', a: {} }; else if (id === 'prot') cur = { s: 'prot', a: {} }; else cur = { s: 'pair', a: {} }; render(); }
    else if (a === 'skip') { localStorage.setItem('ek-tv-skip', '1'); stack = []; cur = { s: 'home', a: {} }; render(); }
    else if (a === 'unlink') {
      rpc('tv_unlink', { p_token: tvTok }).catch(function(){});
      tvTok = ''; tvMail = ''; localStorage.removeItem('ek-tvtok'); localStorage.removeItem('ek-tvmail'); toast('اتفصل الحساب');
      cur = { s: 'pair', a: {} }; render();
    }
    else if (a.indexOf('pr-') === 0) { if (window.EKProt) EKProt.act(el); }
    else if (a === 'p-play') { togglePlay(); showOv(); }
    else if (a === 'p-prev') stepEp(-1);
    else if (a === 'p-next') stepEp(1);
    else if (a === 'p-back10') seekBy(-10);
    else if (a === 'p-fwd10') seekBy(10);
    else if (a === 'p-cc') cycleCC();
    else if (a === 'p-aud') cycleAud();
    else if (a === 'p-rep') { var rn = localStorage.getItem('ek-repeat') !== 'on'; try { localStorage.setItem('ek-repeat', rn ? 'on' : 'off'); } catch (e) {} if (P) P.vid.loop = rn; el.textContent = rn ? '🔁 تكرار: شغّال' : '🔁 تكرار: مقفول'; el.classList.toggle('pri', rn); showOv(); }
    else if (a === 'p-exit') closePlayer();
    else if (a === 'n-now') nextNow();
    else if (a === 'n-cancel') { cancelNext(); }
  }

  // ---------- shared TV seek bar ----------
  function activeScrub(){ return P ? P.scrub : reyaView() ? reya().scrubber() : null; }
  function makeScrub(el, media, fallback, redraw){
    var to = null, from = null, repeatedAt = 0;
    function duration(){return isFinite(media.duration)&&media.duration>0?media.duration:0;}
    function seconds(){return to===null?media.currentTime:to;}
    function active(){return el.classList.contains('on');}
    function enter(old){if(!active()){from=old||fallback;focus(el);try{el.focus({preventScroll:true});}catch(e){}}redraw();}
    function cancel(){to=null;repeatedAt=0;redraw();}
    function leave(){var target=from&&document.documentElement.contains(from)&&!from.hidden?from:fallback;focus(target);}
    function slide(delta,e){
      var d=duration(); if(!d)return;
      if(!e.repeat||!repeatedAt)repeatedAt=Date.now();
      var step=e.repeat?(Date.now()-repeatedAt>1300?30:10):5;
      to=Math.max(0,Math.min(d,Math.round(seconds())+step*delta));redraw();
    }
    function commit(){
      var d=duration(); if(to===null||!d)return;
      var dest=Math.max(0,Math.min(Math.max(0,d-.2),to)); to=null;repeatedAt=0;
      try{media.currentTime=dest;}catch(e){}
      redraw();
    }
    function point(e){
      if(!e||!e.detail)return;
      var rect=el.getBoundingClientRect(), d=duration();
      if(!rect.width||!d)return;
      to=(e.clientX-rect.left)/rect.width*d;commit();
    }
    function paint(total){
      var d=duration(), value=seconds(), tick=d?Math.max(0,Math.min(100,value/d*100)):0;
      el.querySelector('i').style.width=tick+'%';el.querySelector('u').style.left=tick+'%';
      el.classList.toggle('tv-seek-pending',to!==null);
      el.setAttribute('aria-disabled',String(!d));
      el.setAttribute('aria-valuenow',String(Math.round(value||0)));
      el.setAttribute('aria-valuemax',String(Math.round(d||total||0)));
      el.setAttribute('aria-valuetext',fmt(value)+' / '+fmt(d||total||0));
      var preview=el.querySelector('.tv-scrub-preview');
      preview.textContent=to===null?'':fmt(to);preview.style.left=Math.min(97.5,Math.max(2.5,tick))+'%';
      return value;
    }
    function key(e,dir){
      if(!active())return false;
      if(dir==='left'||dir==='right')slide(dir==='left'?-1:1,e);
      else if(dir==='down')leave();
      else if(dir==='up'){}
      else if(e.keyCode===13||e.key==='Enter')commit();
      else return false;
      return true;
    }
    return {el:el,enter:enter,leave:leave,cancel:cancel,pending:function(){return to!==null;},active:active,point:point,paint:paint,key:key};
  }
  function scrubMarkup(key,label,hint,id,fill,knob,buffer){
    return '<div class="tvf tv-scrub" data-key="'+key+'" data-act="tv-scrub" id="'+id+'" role="slider" tabindex="-1" aria-orientation="horizontal" aria-label="'+esc(label)+'" aria-describedby="'+id+'-hint" aria-valuemin="0" aria-valuemax="0" aria-valuenow="0"><span id="'+id+'-hint" class="tv-scrub-hint" dir="auto">'+esc(hint)+'</span><span class="tv-scrub-preview"></span><div class="tv-bar">'+(buffer?'<b id="'+buffer+'"></b>':'')+'<i id="'+fill+'"></i><u id="'+knob+'"></u></div></div>';
  }

  // ---------- player ----------
  var P = null; // {v, vid, aud, hideT, saveT, nextT, ...}
  function playerOpen(){ return !!P; }
  function fmt(t){ t = Math.max(0, t | 0); var h = (t / 3600) | 0, m = ((t % 3600) / 60) | 0, s = t % 60; return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function epList(v){ return v.series ? seriesEps(v.series).filter(okV) : vids(); }
  var QS = [['auto', 'تلقائي'], ['720', '720p HD'], ['480', '480p'], ['360', '360p']];
  function qPref(){ var q = ''; try { q = localStorage.getItem('ek-quality') || 'auto'; } catch (e) {} return /^(720|480|360)$/.test(q) ? q : 'auto'; }
  function qLabel(q){ return q === 'auto' ? 'تلقائي' : q + 'p'; }
  var TVOK = {'elaf-words': 1,'elaf-kitten': 1,'elaf-seed': 1,'elaf-hands': 1,'elaf-glass': 1,'prophet-salih': 1,'prophet-ibrahim': 1,'prophet-lut': 1,'prophet-ismail': 1,'prophet-ishaq': 1,'prophet-yaqub': 1,'prophet-yusuf': 1,'prophet-ayyub': 1,'prophet-shuayb': 1,'prophet-musa': 1,'prophet-harun': 1,'prophet-dawud': 1,'prophet-sulayman': 1}; // 1 = site file is already TV-safe (432x768 CFR), 0 = tv file failed
  var TVSTD = {'elaf-islam-1': 1, 'elaf-islam-1-en': 1, 'elaf-islam-2': 1, 'elaf-islam-2-en': 1, 'prophet-ibrahim-1': 1, 'prophet-ibrahim-1-en': 1, 'prophet-ibrahim-2': 1, 'prophet-ibrahim-2-en': 1, 'prophet-ibrahim-3': 1, 'prophet-ibrahim-3-en': 1, 'prophet-musa-1': 1, 'prophet-musa-2': 1, 'prophet-musa-3': 1, 'prophet-musa-1-en': 1, 'prophet-musa-2-en': 1, 'prophet-musa-3-en': 1, 'dubai': 1, 'dubai-en': 1, 'prophet-dhulkifl': 1, 'prophet-yahya': 1, 'prophet-isa': 1, 'prophet-muhammad-1': 1, 'prophet-muhammad-2': 1, 'prophet-dhulkifl-en': 1, 'prophet-yahya-en': 1, 'prophet-isa-en': 1, 'prophet-muhammad-1-en': 1, 'prophet-muhammad-2-en': 1, 'prophet-yusuf-1': 1, 'prophet-yusuf-1-en': 1, 'prophet-yusuf-2': 1, 'prophet-yusuf-2-en': 1, 'prophet-muhammad-3': 1, 'prophet-muhammad-3-en': 1}; // 1 = standard -480/-360 files are TV-safe (clean h264 yuv420p): no tv/ copy needed
  function qSrc(v, q, base){ var b = String(base || v.src).replace(/\?.*$/, ''); if (document.documentElement.className.indexOf('tv-os') > -1 && /(^|\/)videos\/[^\/]+\.mp4$/.test(b)) { var vid2 = b.replace(/^.*videos\//, '').replace(/\.mp4$/, ''); if (TVSTD[vid2]) return b.replace(/\.mp4$/, '-' + ((q === '360' || q === 'auto') ? '360' : '480') + '.mp4'); if (TVOK[vid2] === undefined) return b.replace(/videos\/([^\/]+)\.mp4$/, 'videos/tv/$1-' + ((q === '360' || q === 'auto') ? '360' : '480') + '.mp4'); } return (q === 'auto' || q === '720') ? b : b.replace(/\.mp4$/, '-' + q + '.mp4'); }
  function qMenuClose(){ var m = $('#tvqm'); if (m) { m.remove(); focus($('#tvq')); return true; } return false; }
  function qMenuOpen(){
    if (!P || $('#tvqm')) return; var cur = qPref();
    var m = document.createElement('div'); m.id = 'tvqm';
    m.innerHTML = '<div class="tvq-h">جودة الفيديو</div>' + QS.map(function(x){ return '<div class="tvf tv-btn' + (x[0] === cur ? ' pri' : '') + '" data-key="q:' + x[0] + '" data-act="p-qset" data-id="' + x[0] + '">' + (x[0] === cur ? '✓ ' : '') + x[1] + '</div>'; }).join('');
    $('#tvplayer').appendChild(m); showOv(true); clearTimeout(P.hideT); focus($('.tvf[data-id="' + cur + '"]', m));
  }
  function qSet(q){
    try { localStorage.setItem('ek-quality', q); } catch (e) {}
    var m = $('#tvqm'); if (m) m.remove();
    if (!P) return; var vid = P.vid, t = vid.currentTime || 0, was = !vid.paused, ns = qSrc(P.v, q, P.lang === 'en' && P.v.srcEn ? P.v.srcEn : null);
    var b = $('#tvq'); if (b) b.textContent = '⚙ ' + qLabel(q);
    if (vid.getAttribute('src') !== ns) {
      var sp = $('#tvspin'); if (sp) sp.classList.add('show');
      vid.src = ns; vid.load();
      vid.addEventListener('loadedmetadata', function f(){ vid.removeEventListener('loadedmetadata', f); try { vid.currentTime = t; } catch (e) {} if (was) { var p = vid.play(); if (p && p.catch) p.catch(function(){}); } });
    }
    focus($('#tvq')); showOv();
  }
  function openPlayer(id){
    var v = VIDEOS.find(function(x){ return x.id === id; }); if (!v || !okV(v)) return;
    if (EK.pBlocked && EK.pBlocked()) { document.dispatchEvent(new Event('ek-block')); }
    closePlayer(true);
    var el = $('#tvplayer'); if (!el) { el = document.createElement('div'); el.id = 'tvplayer'; document.body.appendChild(el); }
    var ser = seriesOf(v), enAud = !!EN_AUDIO_IDS[v.id], en = enAud || !!v.srcEn;
    var startEn = !!v.srcEn && localStorage.getItem('ek-al') === 'en';
    el.innerHTML = '<video id="tvvid" playsinline preload="auto" src="' + esc(qSrc(v, qPref(), startEn ? v.srcEn : null)) + '" style="background:#000">' +
      (enAud ? '<track kind="subtitles" srclang="ar" label="عربي" src="subs/' + v.id + '.vtt"><track kind="subtitles" srclang="en" label="English" src="subs/' + v.id + '.en.vtt">' : '') + '</video>' +
      '<div class="tv-spin" id="tvspin"></div><div class="tv-flash" id="tvflash">▶</div><div class="tv-err" id="tverr"></div>' +
      '<div class="tv-seek" id="tvseek"></div>' +
      '<div class="tv-ov" id="tvov"><div class="tt">' + esc(v.title) + '<small>' + (ser && v.ep ? esc(ser.title) + ' · ' + esc(epTxt(v)) : esc(v.cat || '')) + '</small></div>' +
      '<div class="tv-ctl">' + scrubMarkup('pl:scrub','شريط التقدّم','حرّك بالسهمين، وبعدها دوس OK','tvprogress','tvbar','tvknob','tvbuf') +
      '<div class="tv-cb"><div class="tv-l">' +
      '<div class="tvf tv-btn tv-ic" data-key="pl:play" data-act="p-play" id="tvpp">⏸</div>' +
      '<div class="tvf tv-btn tv-ic" data-key="pl:prev" data-act="p-prev">⏮</div>' +
      '<div class="tvf tv-btn tv-ic" data-key="pl:next" data-act="p-next">⏭</div>' +
      '<div class="tvf tv-btn tv-ic" data-key="pl:b10" data-act="p-back10">⏪10</div>' +
      '<div class="tvf tv-btn tv-ic" data-key="pl:f10" data-act="p-fwd10">10⏩</div>' +
      '<div class="tv-time"><span id="tvt1">0:00</span> / <span id="tvt2">' + esc(v.dur) + '</span></div></div>' +
      '<div class="tv-r">' +
      (enAud ? '<div class="tvf tv-btn" data-key="pl:cc" data-act="p-cc" id="tvcc">CC: مقفولة</div>' : '') + (en ? '<div class="tvf tv-btn" data-key="pl:aud" data-act="p-aud" id="tvaud">' + (startEn ? '🔊 English (AI)' : '🔊 عربي') + '</div>' : '') +
      '<div class="tvf tv-btn' + (localStorage.getItem('ek-repeat') === 'on' ? ' pri' : '') + '" data-key="pl:rep" data-act="p-rep" id="tvrep">' + (localStorage.getItem('ek-repeat') === 'on' ? '🔁 تكرار: شغّال' : '🔁 تكرار: مقفول') + '</div>' +
      '<div class="tvf tv-btn" data-key="pl:q" data-act="p-q" id="tvq">⚙ ' + esc(qLabel(qPref())) + '</div>' +
      '<div class="tvf tv-btn" data-key="pl:exit" data-act="p-exit">✕ خروج</div></div></div></div></div>' +
      '<div class="tv-next" id="tvnext"></div>';
    el.classList.add('show'); document.documentElement.classList.add('tv-playing');
    var vid = $('#tvvid'); P = { openT: Date.now(), v: v, vid: vid, aud: null, lang: startEn ? 'en' : 'ar', en: en, cc: 'off', hideT: 0, saveT: 0, nextT: 0, played: false };
    P.scrub=makeScrub($('#tvprogress'),vid,$('#tvpp'),onTime);
    EK.hist[v.id] = Date.now(); EK.save('hist');
    function fitVid(){ try {
      var W = window.innerWidth || 1920, H = window.innerHeight || 1080, vw = vid.videoWidth || 360, vh = vid.videoHeight || 640, k = Math.min(W / vw, H / vh), w = Math.round(vw * k), h = Math.round(vh * k);
      var st = vid.style; st.position = 'absolute'; st.right = 'auto'; st.bottom = 'auto'; st.left = Math.round((W - w) / 2) + 'px'; st.top = Math.round((H - h) / 2) + 'px'; st.width = w + 'px'; st.height = h + 'px'; st.objectFit = 'fill';
    } catch (e) {} }
    fitVid(); vid.addEventListener('loadedmetadata', fitVid); vid.addEventListener('resize', fitVid); window.addEventListener('resize', fitVid);
    vid.addEventListener('loadedmetadata', function(){
      /* TV: always start from 0 (no stale resume seek) */
      var t2 = $('#tvt2'); if (t2 && vid.duration) t2.textContent = fmt(vid.duration);
      setCC('off'); onTime();
    });
    vid.loop = localStorage.getItem('ek-repeat') === 'on';
    vid.addEventListener('timeupdate', onTime);
    vid.addEventListener('play', function(){ var b = $('#tvpp'); if (b) b.textContent = '⏸'; audSync(); });
    vid.addEventListener('pause', function(){ var b = $('#tvpp'); if (b) b.textContent = '▶'; saveNow(); audSync(); showOv(true); });
    vid.addEventListener('ended', onEnded);
    var spin = $('#tvspin'), flash = $('#tvflash'), errEl = $('#tverr'), tried = 0;
    function sp(on){ if (spin) spin.classList[on ? 'add' : 'remove']('show'); }
    sp(true);
    vid.addEventListener('waiting', function(){ sp(true); });
    vid.addEventListener('stalled', function(){ if (!vid.paused) sp(true); });
    vid.addEventListener('pause', function(){
      sp(false);
      // Not caused by the user (OK press): resume, up to 3 times in the first 8 s.
      if (P && P.vid === vid && !vid.ended && Date.now() - P.openT < 8000 && Date.now() - (P.userT || 0) > 1500 && (P.autoRes = (P.autoRes || 0) + 1) <= 3) {
        try { window.__ekLog.push('AUTO-RESUME ' + P.autoRes); } catch (e) {}
        setTimeout(function(){ if (P && P.vid === vid && vid.paused) { var rp = vid.play(); if (rp && rp.catch) rp.catch(function(){}); } }, 150);
      }
    });
    ['playing', 'canplay', 'seeked'].forEach(function(n){ vid.addEventListener(n, function(){ sp(false); if (errEl) errEl.classList.remove('show'); }); });
    vid.addEventListener('progress', function(){ try { var bf = $('#tvbuf'); if (bf && vid.duration && vid.buffered.length) bf.style.width = (vid.buffered.end(vid.buffered.length - 1) / vid.duration * 100) + '%'; } catch (e) {} });
    vid.addEventListener('play', function(){ if (flash) { flash.textContent = '▶'; flash.classList.add('show'); clearTimeout(P && P.flT); if (P) P.flT = setTimeout(function(){ flash.classList.remove('show'); }, 500); } });
    vid.addEventListener('pause', function(){ if (flash && !vid.ended) { flash.textContent = '⏸'; flash.classList.add('show'); clearTimeout(P && P.flT); if (P) P.flT = setTimeout(function(){ flash.classList.remove('show'); }, 500); } });
    // If the file will not play, retry with the lighter versions before giving up.
    vid.addEventListener('error', function(){
      if (!P || P.vid !== vid) return;
      var lsrc = (P.lang === 'en' && v.srcEn) ? v.srcEn : v.src, base = lsrc.replace(/\.mp4.*$/, ''), alt = [base + '-480.mp4', base + '-360.mp4'][tried++]; if (/\/videos\/tv\//.test(vid.currentSrc || vid.src)) { TVOK[lsrc.replace(/^.*videos\//, '').replace(/\.mp4.*$/, '')] = 0; alt = lsrc; base = ''; }
      if (alt && !/-(480|360)$/.test(base)) { sp(true); var t0 = vid.currentTime || 0; vid.src = alt; vid.load(); vid.addEventListener('loadedmetadata', function f(){ vid.removeEventListener('loadedmetadata', f); try { vid.currentTime = t0; } catch (e) {} var q = vid.play(); if (q && q.catch) q.catch(function(){}); }); return; }
      sp(false); if (errEl) { errEl.textContent = 'الفيديو مش راضي يشتغل 😔 (' + ((vid.error && vid.error.code) || '?') + ') اضغط OK تجرب تاني'; errEl.classList.add('show'); }
      showOv(true);
    });
    vid.addEventListener('seeked', function(){ audSync(true); });
    vid.addEventListener('ratechange', function(){ audSync(); });
    var pr = vid.play(); if (pr && pr.catch) pr.catch(function(){ showOv(true); });
    // Startup watchdog: if nothing plays after 7 s, reload the file once (fresh connection).
    if (true) {
      var dg = document.createElement('pre'); dg.style.cssText = 'position:fixed;left:5%;right:5%;top:30px;z-index:99999;color:#8f8;font:bold 30px monospace;background:rgba(0,0,0,.85);padding:10px;margin:0;direction:ltr;text-align:left;white-space:pre-wrap;pointer-events:none'; document.body.appendChild(dg); dg.id = 'tvdbgl'; dg.style.display = localStorage.getItem('ek-tvdbg') === '1' ? 'block' : 'none';
      var dev = [], dt0 = Date.now();
      ['loadstart','loadedmetadata','loadeddata','canplay','playing','waiting','stalled','error','suspend','pause','play'].forEach(function(n){ vid.addEventListener(n, function(){ dev.push(n + '@' + ((Date.now() - dt0) / 1000).toFixed(1)); }); });
      var dti = setInterval(function(){ if (!P || P.vid !== vid) { clearInterval(dti); dg.remove(); return; } var bf = ''; try { if (vid.buffered.length) bf = vid.buffered.end(0).toFixed(1); } catch (e) {} dg.textContent = 'build ' + (window.EK_BUILD || '?') + '  src ' + (vid.currentSrc || '').replace(/^.*videos\//, '') + '\nelapsed ' + ((Date.now() - dt0) / 1000).toFixed(1) + 's  ready ' + vid.readyState + '  net ' + vid.networkState + '  err ' + (vid.error ? vid.error.code : 'none') + '  t ' + vid.currentTime.toFixed(1) + '  buf ' + bf + '  paused ' + vid.paused + '\n' + dev.join(' ') + '\n' + (window.__ekLog || []).join(' | ') + ' | vis ' + document.visibilityState; }, 500);
    }
    var wdT = setTimeout(function(){ if (!P || P.vid !== vid || vid.currentTime > 0.1 || vid.paused === false && vid.readyState > 2) return; var s0 = (vid.getAttribute('src') || '').replace(/[?&]r=\d+/, ''); sp(true); vid.src = s0 + (s0.indexOf('?') > -1 ? '&' : '?') + 'r=' + Date.now(); vid.load(); var q2 = vid.play(); if (q2 && q2.catch) q2.catch(function(){}); }, 7000);
    vid.addEventListener('playing', function(){ clearTimeout(wdT); });
    P.saveT = setInterval(saveNow, 30000);
    showOv(); focus($('#tvpp'));
    setTimeout(function(){ if (P && P.v === v && !P.played) EK.bump && EK.bump(v.id), P.played = true; }, 3500);
  }
  function onTime(){
    if (!P) return; var vid = P.vid, d = vid.duration || 0;
    var time=P.scrub?P.scrub.paint(d):vid.currentTime;
    var t1 = $('#tvt1'); if (t1) t1.textContent = fmt(time);
    audSync(false);
  }
  function saveNow(){
    if (!P) return; var vid = P.vid;
    if (vid.currentTime > 3 && vid.duration && vid.currentTime < vid.duration - 8) { EK.pos[P.v.id] = vid.currentTime; EK.save('pos'); }
  }
  function showOv(keep){
    var ov = $('#tvov'); if (!ov) return; ov.classList.add('show'); clearTimeout(P && P.hideT);
    if (P && !keep && !(P.scrub&&P.scrub.active())) P.hideT = setTimeout(function(){ if (P && !P.vid.paused) ov.classList.remove('show'); }, 5000);
  }
  function ovShown(){ var ov = $('#tvov'); return ov && ov.classList.contains('show'); }
  function togglePlay(){ if (!P) return; P.userT = Date.now(); if (Date.now() - P.openT < 3500 && !P.vid.paused) return; /* ignore the impatient / duplicate OK press right after start */ if (P.vid.error) { var u = P.vid.currentSrc || P.v.src; P.vid.src = P.v.src; P.vid.load(); } if (P.vid.paused) { var p = P.vid.play(); if (p && p.catch) p.catch(function(){}); } else P.vid.pause(); }
  function seekBy(s){
    if (!P) return; var vid = P.vid; try { vid.currentTime = Math.max(0, Math.min((vid.duration || 1e9) - 1, vid.currentTime + s)); } catch (e) {}
    var sk = $('#tvseek'); if (sk) { sk.textContent = (s > 0 ? '+' : '') + s + ' ث  ' + fmt(vid.currentTime); sk.classList.add('show'); clearTimeout(P.skT); P.skT = setTimeout(function(){ sk.classList.remove('show'); }, 900); }
    onTime();
  }
  function stepEp(d){
    if (!P) return; var l = epList(P.v), i = l.findIndex(function(x){ return x.id === P.v.id; }), n = l[i + d];
    if (d < 0 && P.vid.currentTime > 5) { P.vid.currentTime = 0; return; }
    if (n) { openPlayer(n.id); } else toast(d > 0 ? 'دي آخر حلقة' : 'دي أول حلقة');
  }
  function setCC(l){
    if (!P || !P.en) return; P.cc = l; var tt = P.vid.textTracks;
    for (var i = 0; i < tt.length; i++) tt[i].mode = (tt[i].language === l) ? 'showing' : 'disabled';
    var b = $('#tvcc'); if (b) b.textContent = 'CC: ' + (l === 'ar' ? 'عربي' : l === 'en' ? 'English' : 'مقفولة');
  }
  function cycleCC(){ if (P) setCC(P.cc === 'off' ? 'ar' : P.cc === 'ar' ? 'en' : 'off'); }
  function cycleAud(){
    if (!P) return; P.lang = P.lang === 'ar' ? 'en' : 'ar';
    if (P.v.srcEn) {
      try { localStorage.setItem('ek-al', P.lang); } catch (e) {}
      var vid = P.vid, ratio = vid.duration ? vid.currentTime / vid.duration : 0, was = !vid.paused;
      var sp = $('#tvspin'); if (sp) sp.classList.add('show');
      vid.src = qSrc(P.v, qPref(), P.lang === 'en' ? P.v.srcEn : null); vid.load();
      vid.addEventListener('loadedmetadata', function f(){ vid.removeEventListener('loadedmetadata', f); try { vid.currentTime = ratio * (vid.duration || 0); } catch (e) {} if (was) { var p = vid.play(); if (p && p.catch) p.catch(function(){}); } });
      var b = $('#tvaud'); if (b) b.textContent = P.lang === 'en' ? '🔊 English (AI)' : '🔊 عربي';
      return;
    }
    if (P.lang === 'en' && !P.aud) { P.aud = new Audio('audio/' + P.v.id + '.en.m4a?v=' + (typeof EK_BUILD !== 'undefined' ? EK_BUILD : 1)); P.aud.preload = 'auto'; }
    var b = $('#tvaud'); if (b) b.textContent = P.lang === 'en' ? '🔊 English (AI)' : '🔊 عربي';
    audSync(true);
  }
  function audSync(force){
    if (P && P.v.srcEn) { P.vid.muted = false; return; }
    if (!P || !P.aud) { if (P) P.vid.muted = false; return; }
    var on = P.lang === 'en', a = P.aud, vid = P.vid;
    P.vid.muted = on; if (!on) { a.pause(); return; }
    a.playbackRate = vid.playbackRate;
    if (force || Math.abs(a.currentTime - vid.currentTime) > .35) { try { a.currentTime = vid.currentTime; } catch (e) {} }
    if (vid.paused || vid.seeking) a.pause(); else { var p = a.play(); if (p && p.catch) p.catch(function(){}); }
  }
  function onEnded(){
    if (!P) return; var v = P.v; delete EK.pos[v.id]; EK.save('pos');
    var l = epList(v), i = l.findIndex(function(x){ return x.id === v.id; }), n = l[i + 1];
    if (!n) { closePlayer(); return; }
    var box = $('#tvnext'), left = 6; if (!box) return;
    var paint = function(){ box.innerHTML = '<div>الحلقة الجاية: <b>' + esc(n.title) + '</b></div><div>بتشتغل بعد ' + left + ' ثواني</div><div class="tv-btns"><div class="tvf tv-btn pri" data-key="nx:now" data-act="n-now">▶ شغّلها دلوقتي</div><div class="tvf tv-btn" data-key="nx:no" data-act="n-cancel">إلغاء</div></div>'; };
    box.classList.add('show'); paint(); P.nextId = n.id; focus($('[data-act=n-now]', box));
    clearInterval(P.nextT); P.nextT = setInterval(function(){ left--; if (left <= 0) { nextNow(); } else { var d = box.children[1]; if (d) d.textContent = 'بتشتغل بعد ' + left + ' ثواني'; } }, 1000);
  }
  function nextNow(){ if (!P || !P.nextId) return; var id = P.nextId; clearInterval(P.nextT); openPlayer(id); }
  function cancelNext(){ if (!P) return; clearInterval(P.nextT); var b = $('#tvnext'); if (b) b.classList.remove('show'); showOv(true); focus($('#tvpp')); }
  function closePlayer(silent){
    if (!P) return; saveNow();
    clearInterval(P.saveT); clearInterval(P.nextT); clearTimeout(P.hideT);
    try { P.vid.pause(); P.vid.removeAttribute('src'); P.vid.load(); } catch (e) {}
    if (P.aud) { try { P.aud.pause(); P.aud.src = ''; } catch (e) {} }
    P = null; document.documentElement.classList.remove('tv-playing'); var el = $('#tvplayer'); if (el) { el.classList.remove('show'); el.innerHTML = ''; }
    if (!silent) render();
  }

  // ---------- idle showcase (cinematic screensaver) ----------
  var IDLE = { ms: 90000, last: Date.now(), on: false, list: [], i: 0, t: 0, el: null, cur: 0 };
  function idleItems(){
    var a = vids().filter(function(v){ return !/^cc-/.test(v.id) && v.thumb; });
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    var f = a.filter(function(v){ return window.EK_IDLE && window.EK_IDLE[v.id]; });
    if (f.length >= 6) a = f;
    return a.slice(0, 24);
  }
  function idleEsc(s){ return String(s || '').replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function idleSlide(v){
    var src = (window.EK_IDLE && window.EK_IDLE[v.id]) ? '/idle/' + encodeURIComponent(v.id) + '.jpg' : String(v.thumb);
    var u = 'url(' + src.replace(/[()'" ]/g, encodeURIComponent) + ')';
    var s = document.createElement('div'); s.className = 'ti-s';
    s.innerHTML = '<div class="ti-bg" style="background-image:' + u + '"></div><div class="ti-art" style="background-image:' + u + '"></div><div class="ti-shade"></div>' +
      '<div class="ti-txt"><div class="ti-tag">' + idleEsc(v.badge || v.cat) + '</div><div class="ti-h">' + idleEsc(v.title) + '</div><div class="ti-d">' + idleEsc(v.desc) + '</div><div class="ti-m">' + idleEsc(v.cat) + (v.dur ? ' · ' + idleEsc(v.dur) : '') + '</div></div>';
    return s;
  }
  function idleShow(){
    var it = IDLE.list[IDLE.i % IDLE.list.length]; IDLE.i++;
    var s = idleSlide(it), old = IDLE.el.querySelector('.ti-s.on');
    IDLE.el.insertBefore(s, IDLE.el.firstChild);
    setTimeout(function(){ s.classList.add('on'); if (old) { old.classList.remove('on'); setTimeout(function(){ if (old.parentNode) old.parentNode.removeChild(old); }, 1600); } }, 60);
  }
  function idleStart(){
    if (IDLE.on || P || reyaView() || $('#pblock') || document.hidden) return;
    IDLE.list = idleItems(); if (!IDLE.list.length) return;
    IDLE.on = true; IDLE.i = 0;
    var el = document.createElement('div'); el.id = 'tvidle';
    el.innerHTML = '<img class="ti-logo" src="/icon-192.png" alt=""><div class="ti-hint">اضغط أي زرار للرجوع</div>';
    document.body.appendChild(el); IDLE.el = el;
    document.documentElement.classList.add('tv-idle');
    el.offsetWidth; el.classList.add('show');
    idleShow(); IDLE.t = setInterval(idleShow, 9000);
  }
  function idleStop(){
    if (!IDLE.on) return;
    IDLE.on = false; clearInterval(IDLE.t);
    document.documentElement.classList.remove('tv-idle');
    if (IDLE.el && IDLE.el.parentNode) IDLE.el.parentNode.removeChild(IDLE.el); IDLE.el = null;
  }
  setInterval(function(){ if (!IDLE.on && !P && !reyaView() && Date.now() - IDLE.last > IDLE.ms) idleStart(); }, 5000);
  document.addEventListener('keydown', function(e){
    IDLE.last = Date.now();
    if (IDLE.on) { idleStop(); e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  ['mousedown', 'wheel', 'touchstart'].forEach(function(n){ document.addEventListener(n, function(e){ IDLE.last = Date.now(); if (IDLE.on) { idleStop(); e.preventDefault(); e.stopImmediatePropagation(); } }, true); });
  var _mx = -1, _my = -1;
  document.addEventListener('mousemove', function(e){ if (Math.abs(e.clientX - _mx) + Math.abs(e.clientY - _my) > 12) { _mx = e.clientX; _my = e.clientY; IDLE.last = Date.now(); if (IDLE.on) idleStop(); } }, true);

  // ---------- input ----------
  function isBack(e){ var k = e.keyCode; return k === 27 || k === 10009 || k === 461 || k === 166 || e.key === 'GoBack' || e.key === 'BrowserBack' || (k === 8 && !/INPUT|TEXTAREA/.test((e.target || {}).tagName || '')); }
  document.addEventListener('keydown', function(e){
    if ($('#pblock') && !isBack(e)) return; // parental PIN overlay handles its own keys
    var k = e.keyCode, d = k === 37 ? 'left' : k === 38 ? 'up' : k === 39 ? 'right' : k === 40 ? 'down' : null;
    if (isBack(e)) { if (back()) e.preventDefault(); return; }
    if (reyaView() && (k === 413 || e.key === 'MediaStop')) { reya().close(); render(); e.preventDefault(); return; }
    var scrub=activeScrub(), focused=$('.tvf.on'), nextPanel=$('#tvnext');
    if(scrub&&!$('#tvqm')&&!(nextPanel&&nextPanel.classList.contains('show'))){
      if(scrub.key(e,d)){if(P)showOv();e.preventDefault();return;}
      if(d==='up'&&(P||focused&&focused.closest('.tvrq-primary'))){
        if(P)showOv(true);
        scrub.enter(P&&(!focused||!focused.closest('#tvplayer'))?$('#tvpp'):focused);e.preventDefault();return;
      }
    }
    if (reyaView() && reya().keydown(e)) { e.preventDefault(); return; }
    if (P) {
      if (k === 415 || k === 19 || k === 179 || e.key === 'MediaPlayPause' || e.key === 'MediaPlay' || e.key === 'MediaPause') { togglePlay(); showOv(); e.preventDefault(); return; }
      if (k === 417 || e.key === 'MediaFastForward') { seekBy(30); showOv(); e.preventDefault(); return; }
      if (k === 412 || e.key === 'MediaRewind') { seekBy(-30); showOv(); e.preventDefault(); return; }
      if (k === 413 || e.key === 'MediaStop') { closePlayer(); e.preventDefault(); return; }
      if ($('#tvnext') && $('#tvnext').classList.contains('show')) { if (d) { move(d); e.preventDefault(); } else if (k === 13) { var o = $('.tvf.on'); if (o) act(o); e.preventDefault(); } return; }
      if (!ovShown() && !$('#tvqm')) {
        if (d === 'left') { seekBy(-10); e.preventDefault(); return; }
        if (d === 'right') { seekBy(10); e.preventDefault(); return; }
        if (d === 'up' || d === 'down') { showOv(); e.preventDefault(); return; }
        if (k === 13 || k === 32) { togglePlay(); showOv(); e.preventDefault(); return; }
      } else {
        showOv();
        if (k === 32) { togglePlay(); e.preventDefault(); return; }
      }
    }
    if ((k === 405 || k === 121) && P) { var on2 = localStorage.getItem('ek-tvdbg') !== '1'; try { localStorage.setItem('ek-tvdbg', on2 ? '1' : '0'); } catch (e2) {} var dgl = document.getElementById('tvdbgl'); if (dgl) dgl.style.display = on2 ? 'block' : 'none'; e.preventDefault(); return; }
    if (k === 405 || k === 121) { location.href = '/tvtest.html'; e.preventDefault(); return; } // yellow key: diagnostics
    if (d) { move(d); e.preventDefault(); return; }
    if (k === 13 || k === 32) { var el = $('.tvf.on'); if (el) { act(el); e.preventDefault(); } }
  });
  root.addEventListener('click', function(e){ var el = e.target.closest('.tvf'); if (el) { focus(el); act(el); } });
  document.addEventListener('click', function(e){ var ex = e.target.closest('#tvexit .tvf'); if (ex) { focus(ex); act(ex); return; } var el = e.target.closest('#tvplayer .tvf, #tvrqPlayer .tvf'); if (el) { if(el.getAttribute('data-act')==='tv-scrub'){var scrub=activeScrub();if(scrub){scrub.enter($('.tvf.on'));scrub.point(e);if(P)showOv(true);}return;} focus(el); act(el); } else if (P && e.target.closest('#tvplayer')) { if (ovShown()) { togglePlay(); } showOv(); } });
  document.addEventListener('mouseover', function(e){ var el = e.target.closest('#tv .tvf, #tvrqPlayer .tvf'); if (el && !el.classList.contains('on') && !(activeScrub()&&activeScrub().active())) { var old = $('.tvf.on'); if (old) old.classList.remove('on'); el.classList.add('on'); } });
  try { if (window.tizen && tizen.tvinputdevice) ['MediaPlayPause', 'MediaPlay', 'MediaPause', 'MediaStop', 'MediaFastForward', 'MediaRewind'].forEach(function(k){ try { tizen.tvinputdevice.registerKey(k); } catch (e) {} }); } catch (e) {}

  window.EKTV = { scrub:makeScrub, scrubMarkup:scrubMarkup, render: function(){ render(); }, toast: toast, focus: focus, player: function(){ return P || (reyaView() ? {vid:reya().media()} : null); }, closePlayer: function(){ if (reyaView()) { reya().close(); render(); } else closePlayer(); } };

  // ---------- boot ----------
  try { if (/Web0S|webOS|NetCast|SmartTV/i.test(navigator.userAgent)) document.documentElement.classList.add('tv-os'); } catch (e) {}
  var booted = false;
  function boot(){
    if (booted) return; booted = true;
    var s = location.hash.replace('#', '');
    if (s === 'reyah' && reya()) { stack.push(cur); cur = {s:'reyah',a:{}}; }
    else if (!tvTok && !localStorage.getItem('ek-tv-skip')) cur = { s: 'pair', a: {} };
    render();
    if (tvTok) pull(false).then(function(ch){ if (ch && !P) render(); });
  }

  // Remote diagnostics: press 0 three times (or the yellow button) to show device info.
  (function(){
    var seq = 0, last = 0;
    function info(){
      var m = /Chrome\/([\d.]+)/.exec(navigator.userAgent) || [];
      var sup = function(a, b){ try { return CSS.supports(a, b) ? 'yes' : 'no'; } catch(e){ return '?'; } };
      var v = document.createElement('video');
      var lines = [
        'Elaf Kids TV  build ' + (window.EK_BUILD || '?'),
        'Chromium ' + (m[1] || '?'),
        'Screen ' + screen.width + 'x' + screen.height + '  window ' + innerWidth + 'x' + innerHeight + '  dpr ' + devicePixelRatio,
        'aspect-ratio ' + sup('aspect-ratio', '1/1') + '  flex-gap ' + sup('gap', '1px') + '  inset ' + sup('inset', '0'),
        'mp4/h264 ' + (v.canPlayType('video/mp4; codecs="avc1.42E01E,mp4a.40.2"') || 'no') + '  hls ' + (v.canPlayType('application/vnd.apple.mpegurl') || 'no'),
        'online ' + navigator.onLine + '  webOS ' + (window.webOS ? 'api' : (window.PalmSystem ? 'palm' : 'none')),
        'UA ' + navigator.userAgent
      ];
      var d = document.getElementById('tvdiag');
      if (d) { d.remove(); return; }
      d = document.createElement('pre'); d.id = 'tvdiag';
      d.style.cssText = 'position:fixed;left:3%;right:3%;top:8%;z-index:99999;background:rgba(0,0,40,.94);color:#fff;font:26px/1.5 monospace;padding:28px;border-radius:16px;white-space:pre-wrap;word-break:break-all;direction:ltr;text-align:left';
      d.textContent = lines.join('\n') + '\n\n(press 0 three times or yellow to close)';
      document.body.appendChild(d);
    }
    document.addEventListener('keydown', function(e){
      var t = Date.now();
      if (e.keyCode === 405) { info(); return; }
      if (e.keyCode === 48 || e.keyCode === 96) { seq = (t - last < 1500) ? seq + 1 : 1; last = t; if (seq >= 3) { seq = 0; info(); } }
    }, true);
  })();
  document.addEventListener('ek-catalog', function(){ if (!booted) boot(); else if (!P && (cur.s === 'home' || cur.s === 'all' || cur.s === 'series')) render(); });
  setTimeout(boot, 3500);
  if (/[?&]idle=1/.test(location.search)) setTimeout(idleStart, 6500);
  if (navigator.serviceWorker) addEventListener('load', function(){ navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(function(){}); });
})();
