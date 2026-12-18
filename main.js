const grid = document.getElementById('grid');
const chipsEl = document.getElementById('chips');
const q = document.getElementById('q');
const params = new URLSearchParams(location.search);
const requestedCategory = params.get('cat');
let cat = CATS.includes(requestedCategory) ? requestedCategory : 'الكل';
if (requestedCategory && cat !== requestedCategory) {
  const url = new URL(location.href);
  url.searchParams.delete('cat');
  history.replaceState(history.state, '', url);
}
let view = params.get('view') || '';

function card(v, prog){
  return `<a class="ek-card" href="watch.html?v=${v.id}">
    <div class="ek-thumb">
      <img src="${v.thumb}" alt="${v.title}" loading="lazy">
      ${v.short ? `<video class="ek-pv" muted loop playsinline webkit-playsinline preload="none" poster="${v.thumb}" data-src="${v.short}"></video>` : ''}
      ${v.badge ? `<span class="ek-new">${v.badge}</span>` : ''}
      <span class="ek-dur">${v.dur}</span>
      ${prog != null ? `<div class="ek-prog"><i style="width:${Math.round(prog * 100)}%"></i></div>` : ''}
    </div>
    <div class="ek-cmeta">
      <img class="ek-av" src="${chanOf(v).avatar}" alt="${chanOf(v).name}">
      <div>
        <div class="ek-title">${v.title}</div>
        <div class="ek-sub">${chanOf(v).name} ✓${seriesOf(v) && v.ep ? ` · <b class="ek-ep">${epTxt(v)}</b>` : ''}</div>
        <div class="ek-sub"><span class="vw" data-v="${v.id}">${EK.vtxt(v)}</span> · ${EK.relDate(v.published)}</div>
      </div>
    </div>
    <div class="ek-cacts" data-vid="${v.id}">
      <span role="button" class="ek-cact${EK.likes[v.id] ? ' on' : ''}" data-act="like" title="حبيتها"><svg viewBox="0 0 24 24"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg></span>
      <span role="button" class="ek-cact" data-act="comments" title="تعليقات"><svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg></span>
      <span role="button" class="ek-cact${EK.later[v.id] ? ' on' : ''}" data-act="save" title="حفظ"><svg viewBox="0 0 24 24"><path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg></span>
      <span role="button" class="ek-cact" data-act="more" title="المزيد"><svg viewBox="0 0 24 24"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg></span>
    </div>
  </a>`;
}
// card action row (like / comments / save / more), works on every listing
document.addEventListener('click', e => {
  const b = e.target.closest('.ek-cact');
  if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const vid = b.parentElement.dataset.vid;
  const act = b.dataset.act;
  if (act === 'like') {
    EK.likes[vid] = !EK.likes[vid]; if (!EK.likes[vid]) delete EK.likes[vid];
    EK.save('likes'); b.classList.toggle('on', !!EK.likes[vid]);
  } else if (act === 'save') {
    EK.later[vid] = !EK.later[vid]; if (!EK.later[vid]) delete EK.later[vid];
    EK.save('later'); b.classList.toggle('on', !!EK.later[vid]);
  } else if (act === 'comments') {
    location.href = 'watch.html?v=' + vid + '#comments';
  } else if (act === 'more') {
    const old = document.getElementById('cardmore'); if (old) old.remove();
    const ov = document.createElement('div');
    ov.className = 'ek-sheet-ov'; ov.id = 'cardmore';
    ov.innerHTML = `<div class="ek-sheet"><div class="ek-sheet-h">خيارات إضافية ⋮</div>
      <button class="ek-sheet-row" data-m="share"><span class="ic">📤</span><span>شير الفيديو</span></button>
      <button class="ek-sheet-row" data-m="pl"><span class="ic">📋</span><span>أضف لقايمة</span></button>
      <button class="ek-sheet-row" data-m="report"><span class="ic">🚩</span><span>إبلاغ عن الفيديو</span></button></div>`;
    document.body.appendChild(ov);
    ov.addEventListener('click', ev => { if (ev.target === ov) ov.remove(); });
    ov.querySelectorAll('.ek-sheet-row').forEach(r => r.addEventListener('click', () => {
      const m = r.dataset.m;
      if (m === 'share') {
        ov.remove();
        const vv = VIDEOS.find(x => x.id === vid);
        EK_SHARE.open(vid, vv ? vv.title : '');
      } else if (m === 'pl') {
        location.href = 'watch.html?v=' + vid + '&pl=1';
      } else {
        try { const l = JSON.parse(localStorage.getItem('ek-reports') || '[]'); l.push({ id: vid, reason: 'card', ts: Date.now() }); localStorage.setItem('ek-reports', JSON.stringify(l)); } catch (x) {}
        ov.querySelector('.ek-sheet').innerHTML = '<div class="ek-sheet-h">شكرًا! هنراجع الفيديو ده. 🙏</div>';
        setTimeout(() => ov.remove(), 1400);
      }
    }));
  }
}, true);
function plCard(pid){
  const p = EK.pls[pid];
  const first = VIDEOS.find(v => v.id === p.vids[0]);
  return `<a class="ek-card" href="index.html?view=playlist&id=${pid}">
    <div class="ek-thumb ek-plthumb">${first ? `<img src="${first.thumb}" alt="" loading="lazy">` : ''}
      <span class="ek-plcount">📋 ${p.vids.length} فيديو</span></div>
    <div class="ek-cmeta"><div>
      <div class="ek-title">${p.name}</div>
      <div class="ek-sub">${p.vids.length ? p.vids.length + ' فيديو' : 'فاضية لسه'}</div>
    </div></div>
  </a>`;
}
function renderPlaylists(){
  const ids = Object.keys(EK.pls).sort((a, b) => EK.pls[b].ts - EK.pls[a].ts);
  grid.innerHTML = `<div class="ek-plnew"><input id="plname" placeholder="اسم القايمة الجديدة..." maxlength="40"><button class="ek-pill" id="plmake">＋ اعمل قايمة</button></div>` +
    (ids.length ? ids.map(plCard).join('') : `<div class="ek-empty">مفيش قوائم لسه.. اعمل أول قايمة من فوق 👆</div>`);
  const mk = document.getElementById('plmake');
  const inp = document.getElementById('plname');
  mk.addEventListener('click', () => { const n = inp.value.trim(); if (!n) return; EK.plsNew(n); render(); });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') mk.click(); });
}
function renderPlaylist(pid){
  const p = EK.pls[pid];
  if (!p) { grid.innerHTML = '<div class="ek-empty">القايمة دي مش موجودة 🤔</div>'; return; }
  const list = VIDEOS.filter(v => p.vids.includes(v.id))
    .sort((a, b) => p.vids.indexOf(a.id) - p.vids.indexOf(b.id));
  grid.innerHTML = `<div class="ek-plbar"><span>📋 ${p.name}</span><button class="ek-pill" id="pldel">امسح القايمة 🗑</button></div>` +
    (list.length ? list.map(card).join('') : `<div class="ek-empty">القايمة فاضية.. ضيفلها حلقات من زرار "أضف لقايمة" في صفحة الفيديو</div>`);
  document.getElementById('pldel').addEventListener('click', () => {
    delete EK.pls[pid]; EK.save('pls');
    history.replaceState(null, '', 'index.html?view=playlists'); view = 'playlists'; render();
  });
}

// ---------- Phase 7: home recommendation shelves ----------
function durSec(v){
  const p = String(v.dur || '0:0').split(':').map(Number);
  return p.length === 2 ? p[0] * 60 + p[1] : (p[0] || 0);
}
function shelf(icon, title, cards){
  return `<section class="ek-shelf"><h2 class="ek-shelf-title">${icon} ${title}</h2><div class="ek-shelf-row">${cards}</div></section>`;
}
// ---------- hero carousel ----------
let heroTimer = 0;
function heroSlides(){
  const okV = x => !(typeof EK !== 'undefined' && EK.pAllowed) || EK.pAllowed(x);
  return HERO.map(h => {
    if (h.v) { const v = VIDEOS.find(x => x.id === h.v); return v && okV(v) ? Object.assign({}, h, { vid: v, title: v.title }) : null; }
    const s = SERIES.find(x => x.id === h.s); if (!s) return null;
    const eps = seriesEps(s.id).filter(okV); if (!eps.length) return null;
    return Object.assign({}, h, { ser: s, title: s.title, line: h.line || s.desc, first: eps[0] });
  }).filter(Boolean).concat([{comingSoon:true,title:'إيلاف وسر المحيط'}]);
}
function heroHtml(){
  const sl = heroSlides(); if (!sl.length) return '';
  const slide = (h, i) => {
    if (h.comingSoon) return `<div class="hs-slide hs-coming${i === 0 ? ' on' : ''}" data-i="${i}" lang="ar">
      <div class="hs-art"><img src="/banners/elaf-ocean-soon-1440.webp" srcset="/banners/elaf-ocean-soon-720.webp 720w, /banners/elaf-ocean-soon-1440.webp 1440w" sizes="100vw" width="1440" height="810" alt="${h.title}" decoding="async"><span class="ek-film-soon">قريبا</span></div>
    </div>`;
    const go = h.vid ? 'watch.html?v=' + h.vid.id : 'watch.html?v=' + h.first.id;
    const fav = h.vid ? `<button class="hs-btn" data-fav="${h.vid.id}">${EK.likes[h.vid.id] ? '♥ في المفضلة' : '♡ أضف للمفضلة'}</button>`
                      : `<a class="hs-btn" href="index.html?series=${h.ser.id}">كل الحلقات</a>`;
    return `<div class="hs-slide${i === 0 ? ' on' : ''}" data-i="${i}">
      <div class="hs-art"><img src="${h.art}" alt="${h.title}" decoding="async" onerror="if(!this.dataset.r){this.dataset.r=1;var s=this.src;this.src='';this.src=s.split('?')[0]+'?r='+Date.now();}">${h.full ? `<a class="hs-hot" style="left:${(h.hot||[77.3,22.4])[0]}%;width:${(h.hot||[77.3,22.4])[1]}%;top:63.5%;height:12.5%" href="${go}" aria-label="شاهد الآن"></a>` + (h.vid && !h.nofav ? `<button class="hs-hot" style="left:${(h.fhot||[55.5,20.6])[0]}%;width:${(h.fhot||[55.5,20.6])[1]}%" data-fav="${h.vid.id}" aria-label="أضف للمفضلة"></button>` : '') : ''}</div>
      <div class="hs-txt${h.full ? ' hs-hide' : ''}${h.baked ? ' baked' : ''}">
        <span class="hs-tag">▶ ${h.tag}</span>
        ${h.baked ? '' : `<h2 class="hs-title">${h.title}</h2>`}
        <p class="hs-line">${h.line}</p>
        <div class="hs-btns"><a class="hs-btn pri" href="${go}">▶ شاهد الآن</a>${fav}</div>
      </div></div>`;
  };
  return `<section class="ek-hero" id="hero" aria-roledescription="carousel">
    <div class="hs-track">${sl.map(slide).join('')}</div>
    <button class="hs-arrow hs-l" data-d="1" aria-label="التالي">‹</button>
    <button class="hs-arrow hs-r" data-d="-1" aria-label="السابق">›</button>
    <div class="hs-dots">${sl.map((_, i) => `<i class="${i === 0 ? 'on' : ''}" data-i="${i}"></i>`).join('')}</div>
  </section>`;
}
function initHero(){
  clearInterval(heroTimer);
  const el = document.getElementById('hero'); if (!el) return;
  const sl = [...el.querySelectorAll('.hs-slide')], dots = [...el.querySelectorAll('.hs-dots i')];
  if (sl.length < 2) { el.classList.add('single'); }
  let cur = 0, paused = false;
  const show = i => { cur = (i + sl.length) % sl.length; sl.forEach((s, k) => s.classList.toggle('on', k === cur)); dots.forEach((d, k) => d.classList.toggle('on', k === cur)); };
  const start = () => { clearInterval(heroTimer); heroTimer = setInterval(() => { if (!paused && !document.hidden) show(cur + 1); }, 6000); };
  el.addEventListener('click', e => {
    const a = e.target.closest('.hs-arrow'), dt = e.target.closest('.hs-dots i'), f = e.target.closest('[data-fav]');
    if (a) { show(cur + +a.dataset.d); start(); }
    else if (dt) { show(+dt.dataset.i); start(); }
    else if (f) { const id = f.dataset.fav; EK.likes[id] = !EK.likes[id]; if (!EK.likes[id]) delete EK.likes[id]; EK.save('likes'); f.textContent = EK.likes[id] ? '♥ في المفضلة' : '♡ أضف للمفضلة'; }
  });
  el.addEventListener('mouseenter', () => paused = true); el.addEventListener('mouseleave', () => paused = false);
  let tx = null;
  el.addEventListener('touchstart', e => { tx = e.touches[0].clientX; paused = true; }, { passive: true });
  el.addEventListener('touchend', e => { paused = false; if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 40) { show(cur + (dx < 0 ? 1 : -1)); start(); } }, { passive: true });
  start();
}
function renderHome(list){
  const byPub = [...list].sort((a, b) => String(b.published).localeCompare(String(a.published)));
  const hb = document.getElementById('herobox'); if (hb) { hb.innerHTML = heroHtml(); hb.dataset.ekHome = '1'; document.dispatchEvent(new Event('ek-home-render')); }
  const parts = [];
  // أكمل المشاهدة: started but not finished (watch.js deletes pos when done)
  const cont = list
    .filter(v => EK.pos[v.id] && durSec(v) && EK.pos[v.id] / durSec(v) < 0.95)
    .sort((a, b) => (EK.hist[b.id] || 0) - (EK.hist[a.id] || 0));
  if (cont.length)
    parts.push(shelf('▶', 'أكمل المشاهدة', cont.map(v => card(v, EK.pos[v.id] / durSec(v))).join('')));
  // YouTube-style vertical feed: every video as a full-width row, newest first
  const seenIds = new Set(cont.map(v => v.id));
  if (typeof CHANNELS !== 'undefined' && CHANNELS.length > 1) {
    const chRow = CHANNELS.map(c => `<a class="ek-chdot" href="index.html?ch=${c.id}"><img src="${c.avatar}" alt="${c.name}"><span>${c.name}</span></a>`).join('');
    parts.push(`<section class="ek-shelf"><h2 class="ek-shelf-title">📺 القنوات <a class="ek-seeall" href="index.html?view=channels">المزيد</a></h2><div class="ek-shelf-row">${chRow}</div></section>`);
  }
  if (typeof SERIES !== 'undefined' && SERIES.length)
    parts.push(`<section class="ek-shelf"><h2 class="ek-shelf-title">📺 المسلسلات <a class="ek-seeall" href="index.html?view=series">المزيد</a></h2><div class="ek-sgrid">${SERIES.map(seriesCard).join('')}</div></section>`);
  parts.push(byPub.map(v => card(v, seenIds.has(v.id) ? EK.pos[v.id] / durSec(v) : undefined)).join(''));
  grid.innerHTML = parts.join('') || `<div class="ek-empty">قريباً! لسه بنحضّر حكايات جديدة 🌙</div>`;
  initHero();
}


// ---------- Phase 9: channels ----------
function renderChannels(){
  grid.innerHTML = CHANNELS.map(c => {
    const n = VIDEOS.filter(v => (v.ch || 'elaf') === c.id).length;
    return `<a class="ek-card ek-chcard" href="index.html?ch=${c.id}">
      <div class="ek-chhero"><img src="${c.avatar}" alt="${c.name}"></div>
      <div class="ek-cmeta"><div>
        <div class="ek-title">${c.name} ✓</div>
        <div class="ek-sub">${c.tagline}</div>
        <div class="ek-sub">${n} فيديو</div>
      </div></div>
    </a>`;
  }).join('') || '<div class="ek-empty">مفيش قنوات لسه</div>';
}
function renderChannel(list, cid){
  const c = CHANNELS.find(x => x.id === cid);
  if (!c) { grid.innerHTML = '<div class="ek-empty">القناة دي مش موجودة 🤔</div>'; return; }
  const vids = list.filter(v => (v.ch || 'elaf') === cid)
    .sort((a, b) => String(b.published).localeCompare(String(a.published)));
  grid.innerHTML = `<div class="ek-chbanner">
      <img src="${c.avatar}" alt="${c.name}">
      <div><div class="ek-chname">${c.name} ✓</div>
      <div class="ek-sub">${c.desc || c.tagline}</div>
      <div class="ek-sub">${vids.length} فيديو</div></div>
    </div>` + (vids.length ? vids.map(v => card(v)).join('') : '<div class="ek-empty">لسه مفيش فيديوهات في القناة دي</div>');
}

// ---------- series & seasons ----------
function seriesCard(s){
  const eps = seriesEps(s.id);
  const nS = new Set(eps.map(e => e.season || 1)).size || 1;
  return `<a class="ek-scard" href="index.html?series=${s.id}">
    <img src="${s.art}" alt="${s.title}" loading="lazy">
    <div class="ek-scard-b"><b>${s.title}</b><span>${nS > 1 ? nS + ' مواسم · ' : ''}${eps.length} حلقة</span></div>
  </a>`;
}
function renderAllSeries(){
  grid.innerHTML = `<div class="ek-sgrid">${SERIES.map(seriesCard).join('')}</div>` || '';
}
function renderSeries(sid, sn){
  const s = SERIES.find(x => x.id === sid);
  if (!s) { grid.innerHTML = '<div class="ek-empty">المسلسل ده مش موجود 🤔</div>'; return; }
  const okV = x => !(typeof EK !== 'undefined' && EK.pAllowed) || EK.pAllowed(x);
  const all = seriesEps(sid).filter(okV);
  const seasons = [...new Set(all.map(e => e.season || 1))].sort((a, b) => a - b);
  const cur = seasons.includes(sn) ? sn : (seasons[0] || 1);
  const eps = all.filter(e => (e.season || 1) === cur);
  const stitle = n => ((s.seasons || []).find(x => x.n === n) || {}).title || ('الموسم ' + n);
  const resume = all.find(e => EK.pos[e.id] && durSec(e) && EK.pos[e.id] / durSec(e) < 0.95);
  const first = resume || eps[0];
  const row = e => {
    const p = EK.pos[e.id] && durSec(e) ? Math.min(1, EK.pos[e.id] / durSec(e)) : 0;
    return `<a class="ek-ep-row" href="watch.html?v=${e.id}">
      <span class="ek-ep-n">${e.special ? '★' : e.ep}</span>
      <span class="ek-ep-th"><img src="${e.thumb}" alt="" loading="lazy"><span class="ek-dur">${e.dur}</span>${p ? `<div class="ek-prog"><i style="width:${Math.round(p * 100)}%"></i></div>` : ''}</span>
      <span class="ek-ep-t"><b>${epW(e)}: ${e.title}</b><span>${e.desc || ''}</span></span>
    </a>`;
  };
  grid.innerHTML = `<div class="ek-shero">
      <img src="${s.art}" alt="${s.title}">
      <div class="ek-shero-b"><h1>${s.title}</h1><p>${s.desc}</p>
      ${first ? `<a class="ek-splay" href="watch.html?v=${first.id}">▶ ${resume ? 'كمّل المشاهدة · الحلقة ' + first.ep : 'شغّل الحلقة ' + first.ep}</a>` : ''}</div>
    </div>
    ${seasons.length > 1 ? `<div class="ek-seasons">${seasons.map(n => `<a class="ek-spill${n === cur ? ' on' : ''}" href="index.html?series=${sid}&season=${n}">${stitle(n)}</a>`).join('')}</div>` : `<h2 class="ek-shelf-title">${stitle(cur)}</h2>`}
    <div class="ek-eplist">${eps.map(row).join('') || '<div class="ek-empty">قريباً حلقات جديدة 🌙</div>'}</div>`;
}

function render(){
  const term = q.value.trim();
  { const hb = document.getElementById('herobox'); if (hb) { hb.innerHTML = ''; hb.dataset.ekHome = '0'; } clearInterval(heroTimer); }
  if (view || cat !== 'الكل' || term || params.get('ch') || params.get('series')) document.dispatchEvent(new Event('ek-home-render'));
  if (view === 'playlists') { renderPlaylists(); return; }
  if (view === 'channels') { renderChannels(); return; }
  if (view === 'series') { renderAllSeries(); return; }
  if (params.get('series')) { renderSeries(params.get('series'), +params.get('season') || 0); return; }
  if (params.get('ch')) { renderChannel((typeof EK !== 'undefined' && EK.pAllowed ? VIDEOS.filter(v => EK.pAllowed(v)) : VIDEOS), params.get('ch')); return; }
  if (view === 'playlist') { renderPlaylist(params.get('id')); return; }
  let list = (typeof EK !== 'undefined' && EK.pAllowed ? VIDEOS.filter(v => EK.pAllowed(v)) : VIDEOS).filter(v => !v.shortOnly);
  let emptyMsg = 'مفيش حدوتة بالاسم ده.. جرّب اسم تاني 🌙';
  if (view === 'favs') {
    list = list.filter(v => EK.likes[v.id]);
    emptyMsg = 'لسه مفيش حاجة في المفضلة.. دوس ❤️ على أي حدوتة تعجبك';
  } else if (view === 'later') {
    list = list.filter(v => EK.later[v.id]);
    emptyMsg = 'مفيش حاجة محفوظة للمشاهدة لاحقاً.. دوس "شوفها بعدين" على أي حدوتة';
  } else if (view === 'history') {
    list = list.filter(v => EK.hist[v.id]).sort((a, b) => EK.hist[b.id] - EK.hist[a.id]);
    emptyMsg = 'لسه مفيش مشاهدات.. اختار حدوتة وابدأ ▶';
  } else {
    list = list.filter(v => cat === 'الكل' || v.cat === cat);
    if (!term && cat !== 'الكل') emptyMsg = `قريباً! لسه بنحضّر فيديوهات ${cat} ${CAT_ICONS[cat] || ''}`;
  }
  if (term) { list = searchRank(list, term); if (!list.length) emptyMsg = 'مفيش نتيجة لـ "' + term.replace(/[<>&]/g, '') + '" 🔍 جرّب كلمة تانية'; }
  if (!view && cat === 'الكل' && !term) { renderHome(list); return; }
  grid.innerHTML = list.length ? list.map(card).join('') : `<div class="ek-empty">${emptyMsg}</div>`;
}

// ---------- search: Arabic-aware matching, ranked ----------
function norm(s){
  return String(s || '').toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')   // tashkeel + tatweel
    .replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
}
function searchRank(list, term){
  const words = norm(term).split(' ').filter(Boolean);
  if (!words.length) return list;
  const scored = [];
  list.forEach(v => {
    const t = norm(v.title), d = norm(v.desc), c = norm(v.cat), ch = norm((chanOf(v) || {}).name);
    let score = 0, ok = true;
    words.forEach(w => {
      let s = 0;
      if (t.split(' ').some(x => x.startsWith(w))) s = 10;
      else if (t.includes(w)) s = 7;
      else if (c.includes(w) || ch.includes(w)) s = 5;
      else if (d.includes(w)) s = 3;
      if (!s) ok = false; score += s;
    });
    if (ok) scored.push({ v, score });
  });
  return scored.sort((a, b) => b.score - a.score).map(x => x.v);
}
// suggestions dropdown under the search box
(function(){
  const box = document.createElement('div');
  box.className = 'ek-sugg'; box.hidden = true;
  q.parentNode.style.position = 'relative';
  q.parentNode.appendChild(box);
  function show(){
    const term = q.value.trim();
    if (!term) { box.hidden = true; return; }
    const hits = searchRank(VIDEOS.filter(v => !v.shortOnly && (!EK.pAllowed || EK.pAllowed(v))), term).slice(0, 5);
    box.innerHTML = hits.length
      ? hits.map(v => `<a class="ek-sg" href="watch.html?v=${v.id}"><img src="${v.thumb}" alt=""><span><b>${v.title}</b><small>${v.cat} · ${v.dur}</small></span></a>`).join('')
      : '<div class="ek-sg-none">مفيش نتيجة 🔍</div>';
    box.hidden = false;
  }
  q.addEventListener('input', show);
  q.addEventListener('focus', show);
  document.addEventListener('click', e => { if (!q.parentNode.contains(e.target)) box.hidden = true; });
  q.addEventListener('keydown', e => { if (e.key === 'Enter') box.hidden = true; if (e.key === 'Escape') box.hidden = true; });
})();
function paintChips(){
  const chip = c => `<button class="ek-chip${!view && c === cat ? ' on' : ''}" data-c="${c}">${CAT_ICONS[c] ? CAT_ICONS[c] + ' ' : ''}${c}</button>`;
  const PR = 'قصص الأنبياء';
  chipsEl.innerHTML = CATS.filter(c => c !== PR).map(c =>
    chip(c) +
    (c === 'حواديت إيلاف' ? '<button class="ek-chip" data-href="quran.html">📖 القرآن الكريم</button>' + chip(PR) + '<a class="ek-chip ek-reya-chip" href="reya-qalbak.html">🎧 ريح قلبك</a>' + '<button class="ek-chip" data-href="tour.html">🕋 لف جوه الحرم المكي</button>' : '')
  ).join('');
}
chipsEl.addEventListener('click', e => {
  const b = e.target.closest('.ek-chip'); if (!b) return;
  if (b.dataset.href) { location.href = b.dataset.href; return; }
  cat = b.dataset.c;
  view = '';
  paintChips();
  render();
});
q.addEventListener('input', render);
paintChips();
render();

document.addEventListener('ek-catalog', () => { paintChips(); render(); });


// ---- Inline muted autoplay feed (one video at a time, the one most in view) ----
(function(){
  var io = null, ratios = new Map(), playing = null;
  function stop(v){ try { v.pause(); } catch(e){} if (playing === v) playing = null; v.closest('.ek-thumb') && v.closest('.ek-thumb').classList.remove('playing'); }
  function start(v){
    if (!v.src && v.dataset.src) v.src = v.dataset.src;
    v.muted = true;
    var p = v.play();
    if (p && p.then) p.then(function(){ v.closest('.ek-thumb').classList.add('playing'); }).catch(function(){});
    playing = v;
  }
  function pick(){
    var best = null, br = 0;
    ratios.forEach(function(r, v){ if (r > br) { br = r; best = v; } });
    if (best && br >= 0.55) {
      if (playing && playing !== best) stop(playing);
      if (playing !== best) start(best);
    } else if (playing) stop(playing);
  }
  function arm(){
    if (io) io.disconnect();
    ratios.clear(); playing = null;
    if (!('IntersectionObserver' in window)) return;
    io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting) ratios.set(e.target, e.intersectionRatio); else { ratios.delete(e.target); if (playing === e.target) stop(e.target); } });
      pick();
    }, { threshold: [0, 0.25, 0.55, 0.75, 1], rootMargin: '-59px 0px -64px 0px' });
    document.querySelectorAll('#grid video.ek-pv').forEach(function(v){ io.observe(v.closest('.ek-thumb')); ratios.delete(v); });
    // observe the thumb box but track its video
    ratios = new Map();
  }
  // observe thumbs; map thumb -> video
  function arm2(){
    if (io) io.disconnect();
    ratios = new Map(); playing = null;
    if (!('IntersectionObserver' in window)) return;
    io = new IntersectionObserver(function(es){
      es.forEach(function(e){
        var v = e.target.querySelector('video.ek-pv'); if (!v) return;
        if (e.isIntersecting && e.intersectionRatio > 0) ratios.set(v, e.intersectionRatio);
        else { ratios.delete(v); if (playing === v) stop(v); }
      });
      pick();
    }, { threshold: [0, 0.25, 0.55, 0.75, 1], rootMargin: '-59px 0px -64px 0px' });
    document.querySelectorAll('#grid .ek-thumb').forEach(function(t){ if (t.querySelector('video.ek-pv')) io.observe(t); });
  }
  var tm;
  new MutationObserver(function(){ clearTimeout(tm); tm = setTimeout(arm2, 80); }).observe(grid, { childList: true });
  document.addEventListener('visibilitychange', function(){ if (document.hidden) { if (playing) stop(playing); } else pick(); });
  arm2();
})();

// ---- Voice search (Web Speech API) ----
(function(){
  var wrap = q.parentNode;
  var mic = document.createElement('button');
  mic.type = 'button'; mic.className = 'ek-mic'; mic.setAttribute('aria-label', 'بحث بالصوت');
  mic.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z"/></svg>';
  var go = wrap.querySelector('.go');
  wrap.insertBefore(mic, go || null);
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var rec = null, on = false;
  function note(msg){
    var box = wrap.querySelector('.ek-sugg'); if (!box) return;
    box.innerHTML = '<div class="ek-sg-none">' + msg + '</div>'; box.hidden = false;
  }
  function stop(){ on = false; mic.classList.remove('on'); try { rec && rec.stop(); } catch(e){} }
  // Android app (WebView has no Web Speech API): use the native recognizer bridge, starts on tap.
  if (!SR && window.ElafNative && window.ElafNative.startVoice) {
    window.ekVoice = {
      start: function(){ on = true; mic.classList.add('on'); note('بسمعك.. قول اسم الحدوتة 🎤'); },
      text: function(t){ q.value = String(t).trim(); q.dispatchEvent(new Event('input')); },
      end: function(){ on = false; mic.classList.remove('on'); },
      err: function(c){
        on = false; mic.classList.remove('on');
        if (c === 'not-allowed') note('محتاج تسمح للتطبيق يستخدم المايك 🎤');
        else if (c === 'no-speech') note('مسمعتش حاجة.. جرّب تاني 🎤');
        else if (c === 'unavailable') note('البحث بالصوت مش متاح على التليفون ده 🎤 اكتب اسم الحدوتة');
        else note('مقدرتش أسمعك.. جرّب تاني 🎤');
      }
    };
    mic.addEventListener('click', function(){
      if (on) { try { ElafNative.stopVoice(); } catch(e){} on = false; mic.classList.remove('on'); return; }
      mic.classList.add('on'); try { ElafNative.startVoice(); } catch(e){ mic.classList.remove('on'); }
    });
    return;
  }
  mic.addEventListener('click', function(){
    if (!SR) { note('المتصفح ده مش بيدعم البحث بالصوت 🎤 اكتب اسم الحدوتة'); return; }
    if (on) { stop(); return; }
    rec = new SR();
    rec.lang = 'ar-EG'; rec.interimResults = true; rec.maxAlternatives = 1; rec.continuous = false;
    var heard = false;
    rec.onstart = function(){ on = true; mic.classList.add('on'); note('بسمعك.. قول اسم الحدوتة 🎤'); };
    rec.onresult = function(e){
      var t = ''; for (var i = e.resultIndex; i < e.results.length; i++) t += e.results[i][0].transcript;
      heard = true; q.value = t.trim(); q.dispatchEvent(new Event('input'));
    };
    rec.onerror = function(e){
      stop();
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') note('المايك مقفول للموقع 🎤<br>دوس على القفل 🔒 جنب عنوان الموقع، اختار الأذونات ← الميكروفون ← سماح، وجرّب تاني. أو ثبّت تطبيق الأندرويد.');
      else if (e.error === 'no-speech') note('مسمعتش حاجة.. جرّب تاني 🎤');
      else if (e.error === 'language-not-supported') { rec = null; note('اللغة العربية مش مدعومة هنا 🎤'); }
      else note('مقدرتش أسمعك.. جرّب تاني 🎤');
    };
    rec.onend = function(){ stop(); if (!heard) return; };
    try { rec.start(); } catch(e){ stop(); }
  });
})();
