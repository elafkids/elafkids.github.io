const id = new URLSearchParams(location.search).get('v') || VIDEOS[0].id;
const v = VIDEOS.find(x => x.id === id) || VIDEOS[0];
const idx = VIDEOS.indexOf(v);
if (typeof EK !== 'undefined' && EK.pAllowed && !EK.pAllowed(v)) {
  document.querySelector('.ek-wrap').innerHTML = '<div class="ek-empty" style="padding:60px 20px">الفيديو ده مش متاح من إعدادات ولي الأمر 🛡️</div>';
  throw new Error('blocked by parental controls');
}
document.title = `${v.title} - إيلاف كيدز`;
  try{
    var og=function(p,c){var m=document.querySelector('meta[property="'+p+'"]');if(m)m.setAttribute("content",c)};
    og("og:title", v.title + " - إيلاف كيدز");
    og("og:description", v.desc || "");
    og("og:url", "https://elafkids.com/watch.html?v=" + encodeURIComponent(v.id));
    og("og:image", new URL(v.thumb, location.href).href);
    var tw=function(n,c){var m=document.querySelector('meta[name="'+n+'"]');if(m)m.setAttribute("content",c)};
    tw("twitter:title", v.title + " - إيلاف كيدز");
    tw("twitter:description", v.desc || "");
    tw("twitter:image", new URL(v.thumb, location.href).href);
  }catch(e){}
const others = VIDEOS.filter(x => x.id !== v.id && (typeof EK === 'undefined' || !EK.pAllowed || EK.pAllowed(x)));
const liked = !!EK.likes[id];
const autoNext = localStorage.getItem('ek-autonext') !== 'off';

document.getElementById('watch').innerHTML = `
  <section>
    <a class="ek-back" href="index.html">→ رجوع للرئيسية</a>
    <div class="ek-stage">
      <div class="blur" style="background-image:url('${v.thumb}')"></div>
      <video id="wp" src="${v.src}" poster="${v.thumb}" controls playsinline preload="metadata"></video>
    </div>
    <h1 class="ek-wtitle">${v.title}</h1>
    <div class="ek-wmeta">${EK.fmtViews(EK.views(v))} مشاهدة · ${EK.relDate(v.published)} · ${CAT_ICONS[v.cat] || ''} ${v.cat}</div>
    <div class="ek-chan">
      <img src="${chanOf(v).avatar}" alt="${chanOf(v).name}">
      <div><div class="cn">${chanOf(v).name}</div><div class="cs">${chanOf(v).tagline}</div></div>
    </div>
    <div class="ek-actionbar">
      <button class="ek-abtn${liked ? ' on' : ''}" id="ab-like" title="حبيتها">
        <svg viewBox="0 0 24 24"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>
      </button>
      <button class="ek-abtn" id="ab-comments" title="تعليقات">
        <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
      </button>
      <button class="ek-abtn${EK.later[id] ? ' on' : ''}" id="ab-save" title="حفظ">
        <svg viewBox="0 0 24 24"><path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg>
      </button>
      <button class="ek-abtn" id="ab-more" title="المزيد">
        <svg viewBox="0 0 24 24"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>
      </button>
    </div>
    <div class="ek-actions">
      <button class="ek-pill${liked ? ' liked' : ''}" id="likebtn">${EK_SVG.heart}<span>${liked ? 'في المفضلة' : 'حبيتها'}</span></button>
      <button class="ek-pill${EK.later[id] ? ' liked' : ''}" id="laterbtn"><svg viewBox="0 0 24 24"><path d="M6 2h12a1 1 0 0 1 1 1v19l-7-4.5L5 22V3a1 1 0 0 1 1-1z"/></svg><span>${EK.later[id] ? 'محفوظة' : 'شوفها بعدين'}</span></button>
      <button class="ek-pill" id="plbtn"><svg viewBox="0 0 24 24"><path d="M4 6h12v2H4zm0 4h12v2H4zm0 4h8v2H4zm12-1v6l5-3z"/></svg><span>أضف لقايمة</span></button>
      <button class="ek-pill" id="sharebtn"><svg viewBox="0 0 24 24"><path d="M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z"/></svg><span>شير</span></button>
      <button class="ek-pill" id="speedbtn">⏩<span id="speedlb">السرعة 1x</span></button>
      <button class="ek-pill" id="cinemabtn">🎬<span>وضع السينما</span></button>
      <button class="ek-pill" id="qualitybtn">⚙️<span id="qualitylb">الجودة تلقائي</span></button>
      <button class="ek-pill" id="nextbtn" title="الفيديو اللي بعده يشتغل لوحده"><span>التشغيل التلقائي</span><span class="ek-switch${autoNext ? ' on' : ''}" id="sw"></span></button>
    </div>
    <div class="ek-desc">${v.desc}<br><br>👶 الفئة العمرية: ${v.age}</div>
    <section class="ek-comments" id="comments">
      <h2 class="ek-ctitle">💬 التعليقات <span id="ccount"></span></h2>
      <div class="ek-cform">
        <input id="cname" maxlength="20" placeholder="اسمك (اختياري)">
        <textarea id="cbody" maxlength="300" rows="2" placeholder="اكتب تعليق لطيف..."></textarea>
        <button class="ek-pill" id="csend">ابعت التعليق</button>
        <div class="ek-cmsg" id="cmsg">التعليقات بتظهر بعد ما ولي الأمر يراجعها 🛡️</div>
      </div>
      <div id="clist"></div>
    </section>
  </section>
  <aside class="ek-next">
    <h2>حكايات تانية</h2>
    ${others.map(o => `<a class="ek-nitem" href="watch.html?v=${o.id}">
      <span class="nth"><img src="${o.thumb}" alt="${o.title}" loading="lazy"><span class="ek-dur">${o.dur}</span></span>
      <span><span class="nt">${o.title}</span><div class="ns">${EK.fmtViews(EK.views(o))} مشاهدة · ${EK.relDate(o.published)}</div></span>
    </a>`).join('')}
  </aside>`;

const vid = document.getElementById('wp');

// Action bar handlers
document.getElementById('ab-like').addEventListener('click', function() {
  EK.likes[id] = !EK.likes[id];
  if (!EK.likes[id]) delete EK.likes[id];
  EK.save('likes');
  this.classList.toggle('on', !!EK.likes[id]);
  document.getElementById('likebtn').classList.toggle('liked', !!EK.likes[id]);
  document.getElementById('likebtn').querySelector('span').textContent = EK.likes[id] ? 'في المفضلة' : 'حبيتها';
});

document.getElementById('ab-comments').addEventListener('click', function() {
  const c = document.getElementById('comments');
  if (c) { c.scrollIntoView({ behavior: 'smooth', block: 'start' }); const t = document.getElementById('cbody'); if (t) setTimeout(() => t.focus(), 400); }
});

document.getElementById('ab-save').addEventListener('click', function() {
  EK.later[id] = !EK.later[id];
  if (!EK.later[id]) delete EK.later[id];
  EK.save('later');
  this.classList.toggle('on', !!EK.later[id]);
  document.getElementById('laterbtn').classList.toggle('liked', !!EK.later[id]);
  document.getElementById('laterbtn').querySelector('span').textContent = EK.later[id] ? 'محفوظة' : 'شوفها بعدين';
});

document.getElementById('ab-more').addEventListener('click', function() {
  // Open more options sheet
  closeMoreSheet();
  const ov = document.createElement('div');
  ov.className = 'ek-sheet-ov'; ov.id = 'moresheet';
  ov.innerHTML = `<div class="ek-sheet">
    <div class="ek-sheet-h">خيارات إضافية ⋮</div>
    <button class="ek-sheet-row" id="more-share"><span class="ic">📤</span><span>شير الفيديو</span></button>
    <button class="ek-sheet-row" id="more-playlist"><span class="ic">📋</span><span>أضف لقايمة</span></button>
    <button class="ek-sheet-row" id="more-report"><span class="ic">🚩</span><span>إبلاغ عن الفيديو</span></button>
  </div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click', e => { if (e.target === ov) closeMoreSheet(); });
  document.getElementById('more-share').addEventListener('click', () => {
    closeMoreSheet();
    document.getElementById('sharebtn').click();
  });
  document.getElementById('more-playlist').addEventListener('click', () => {
    closeMoreSheet();
    document.getElementById('plbtn').click();
  });
  document.getElementById('more-report').addEventListener('click', () => {
    closeMoreSheet();
    openReportSheet();
  });
});

function closeMoreSheet() { const s = document.getElementById('moresheet'); if (s) s.remove(); }

// like / favorite (shared with Shorts)
document.getElementById('likebtn').addEventListener('click', function () {
  EK.likes[id] = !EK.likes[id];
  if (!EK.likes[id]) delete EK.likes[id];
  EK.save('likes');
  this.classList.toggle('liked', !!EK.likes[id]);
  this.querySelector('span').textContent = EK.likes[id] ? 'في المفضلة' : 'حبيتها';
});

// watch later
document.getElementById('laterbtn').addEventListener('click', function () {
  EK.later[id] = !EK.later[id];
  if (!EK.later[id]) delete EK.later[id];
  EK.save('later');
  this.classList.toggle('liked', !!EK.later[id]);
  this.querySelector('span').textContent = EK.later[id] ? 'محفوظة' : 'شوفها بعدين';
});

// playlists: add-to-playlist bottom sheet
function closePlSheet() { const s = document.getElementById('plsheet'); if (s) s.remove(); }
function openPlSheet() {
  closePlSheet();
  const ov = document.createElement('div');
  ov.className = 'ek-sheet-ov'; ov.id = 'plsheet';
  const rows = Object.keys(EK.pls).sort((a, b) => EK.pls[b].ts - EK.pls[a].ts).map(pid => {
    const p = EK.pls[pid];
    const has = p.vids.includes(id);
    return `<button class="ek-sheet-row" data-pid="${pid}"><span class="ic">${has ? '✅' : '➕'}</span><span>${p.name}</span><span class="ek-muted">${p.vids.length}</span></button>`;
  }).join('');
  ov.innerHTML = `<div class="ek-sheet">
    <div class="ek-sheet-h">أضف لقايمة 📋</div>
    ${rows || '<div class="ek-empty sm">مفيش قوائم لسه.. اعمل واحدة تحت</div>'}
    <div class="ek-sheet-new"><input id="plnewname" placeholder="قايمة جديدة..." maxlength="40"><button id="plnewmake" aria-label="اعمل قايمة">＋</button></div>
  </div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click', e => { if (e.target === ov) closePlSheet(); });
  ov.querySelectorAll('.ek-sheet-row').forEach(b => b.addEventListener('click', () => {
    EK.plsToggle(b.dataset.pid, id);
    b.querySelector('.ic').textContent = EK.pls[b.dataset.pid].vids.includes(id) ? '✅' : '➕';
  }));
  const mk = ov.querySelector('#plnewmake');
  const inp = ov.querySelector('#plnewname');
  mk.addEventListener('click', () => {
    const n = inp.value.trim(); if (!n) return;
    const pid = EK.plsNew(n); EK.plsToggle(pid, id);
    closePlSheet(); openPlSheet();
  });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') mk.click(); });
}
document.getElementById('plbtn').addEventListener('click', openPlSheet);

// share: sheet with link + apps
document.getElementById('sharebtn').addEventListener('click', () => EK_SHARE.open(id, v.title));

// autoplay-next toggle
document.getElementById('nextbtn').addEventListener('click', () => {
  const sw = document.getElementById('sw');
  const on = !sw.classList.contains('on');
  sw.classList.toggle('on', on);
  localStorage.setItem('ek-autonext', on ? 'on' : 'off');
});

// playback speed cycler
const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
function openSpeedSheet() {
  const old = document.getElementById('speedsheet'); if (old) old.remove();
  const ov = document.createElement('div');
  ov.className = 'ek-sheet-ov'; ov.id = 'speedsheet';
  ov.innerHTML = `<div class="ek-sheet"><div class="ek-sheet-h">سرعة التشغيل ⏩</div>` +
    SPEEDS.map(s => `<button class="ek-sheet-row${vid.playbackRate === s ? ' active' : ''}" data-s="${s}"><span class="ic">${vid.playbackRate === s ? '✓' : ''}</span><span>${s === 1 ? 'عادي' : s + 'x'}</span></button>`).join('') + `</div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click', e => { if (e.target === ov) ov.remove(); });
  ov.querySelectorAll('.ek-sheet-row').forEach(b => b.addEventListener('click', () => {
    const s = parseFloat(b.dataset.s);
    vid.playbackRate = s;
    document.getElementById('speedlb').textContent = 'السرعة ' + s + 'x';
    ov.remove();
  }));
}
document.getElementById('speedbtn').addEventListener('click', openSpeedSheet);

// cinema mode: wide dark stage
(function () {
  const btn = document.getElementById('cinemabtn');
  function paint(on) {
    document.body.classList.toggle('ek-cinema', on);
    btn.querySelector('span').textContent = on ? 'إغلاق السينما' : 'وضع السينما';
  }
  paint(localStorage.getItem('ek-cinema') === 'on');
  btn.addEventListener('click', () => {
    const on = !document.body.classList.contains('ek-cinema');
    localStorage.setItem('ek-cinema', on ? 'on' : 'off');
    paint(on);
  });
})();

// report a video: reason sheet, stored locally and shown as thanks
function openReportSheet() {
  const old = document.getElementById('reportsheet'); if (old) old.remove();
  const ov = document.createElement('div');
  ov.className = 'ek-sheet-ov'; ov.id = 'reportsheet';
  const reasons = ['محتوى مش مناسب للأطفال', 'صوت أو صورة فيها مشكلة', 'مش بيشتغل', 'سبب تاني'];
  ov.innerHTML = `<div class="ek-sheet"><div class="ek-sheet-h">إبلاغ عن الفيديو 🚩</div>` +
    reasons.map(r => `<button class="ek-sheet-row" data-r="${r}"><span class="ic">🚩</span><span>${r}</span></button>`).join('') + `</div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click', e => { if (e.target === ov) ov.remove(); });
  ov.querySelectorAll('.ek-sheet-row').forEach(b => b.addEventListener('click', () => {
    try {
      const list = JSON.parse(localStorage.getItem('ek-reports') || '[]');
      list.push({ id, reason: b.dataset.r, ts: Date.now() });
      localStorage.setItem('ek-reports', JSON.stringify(list));
    } catch (e) {}
    ov.querySelector('.ek-sheet').innerHTML = '<div class="ek-sheet-h">شكرًا! هنراجع الفيديو ده. 🙏</div>';
    setTimeout(() => ov.remove(), 1400);
  }));
}

// Quality selector
const QUALITIES = [
  { label: 'تلقائي', value: 'auto', hint: '' },
  { label: '1080p', value: '1080', hint: 'HD' },
  { label: '720p', value: '720', hint: 'HD' },
  { label: '480p', value: '480', hint: '' },
  { label: '360p', value: '360', hint: '' }
];

function getQualityPref() {
  return localStorage.getItem('ek-quality') || 'auto';
}

function setQualityPref(q) {
  localStorage.setItem('ek-quality', q);
  updateQualityLabel();
}

function updateQualityLabel() {
  const q = getQualityPref();
  const label = q === 'auto' ? 'تلقائي' : q + 'p';
  const hint = (q === '1080' || q === '720') ? ' HD' : '';
  const el = document.getElementById('qualitylb');
  if (el) el.textContent = 'الجودة ' + label + hint;
}

function closeQualitySheet() { const s = document.getElementById('qualitysheet'); if (s) s.remove(); }
function openQualitySheet() {
  closeQualitySheet();
  const ov = document.createElement('div');
  ov.className = 'ek-sheet-ov'; ov.id = 'qualitysheet';
  const current = getQualityPref();
  const rows = QUALITIES.map(q => {
    const active = current === q.value;
    return `<button class="ek-sheet-row${active ? ' active' : ''}" data-q="${q.value}">
      <span class="ic">${active ? '✓' : ''}</span>
      <span>${q.label}${q.hint ? ' <span class="hd-badge">' + q.hint + '</span>' : ''}</span>
    </button>`;
  }).join('');
  ov.innerHTML = `<div class="ek-sheet">
    <div class="ek-sheet-h">جودة الفيديو ⚙️</div>
    ${rows}
  </div>`;
  document.body.appendChild(ov);
  ov.addEventListener('click', e => { if (e.target === ov) closeQualitySheet(); });
  ov.querySelectorAll('.ek-sheet-row').forEach(b => b.addEventListener('click', () => {
    setQualityPref(b.dataset.q);
    closeQualitySheet();
  }));
}

document.getElementById('qualitybtn').addEventListener('click', openQualitySheet);
updateQualityLabel();

// mini player: video docks to the corner when you scroll past it
new IntersectionObserver((entries) => {
  vid.classList.toggle('ek-mini', !entries[0].isIntersecting && !vid.paused);
}, {threshold: 0.05}).observe(document.querySelector('.ek-stage'));

// history + view count
vid.addEventListener('play', () => {
  if (!EK.viewed[id]) { EK.viewed[id] = 1; EK.save('viewed'); }
  EK.hist[id] = Date.now(); EK.save('hist');
});

// resume from last position
vid.addEventListener('loadedmetadata', () => {
  const p = EK.pos[id];
  if (p && p > 5 && p < vid.duration - 10) vid.currentTime = p;
});
let lastSave = 0;
vid.addEventListener('timeupdate', () => {
  const now = Date.now();
  if (now - lastSave > 3000 && vid.currentTime > 3) {
    lastSave = now;
    EK.pos[id] = vid.currentTime; EK.save('pos');
  }
});
vid.addEventListener('pause', () => {
  if (vid.currentTime > 3 && vid.currentTime < vid.duration - 8) {
    EK.pos[id] = vid.currentTime; EK.save('pos');
  }
});
vid.addEventListener('ended', () => {
  delete EK.pos[id]; EK.save('pos');
  if (localStorage.getItem('ek-autonext') !== 'off') {
    const pool = others.length ? others : VIDEOS;
    const after = pool.filter(x => VIDEOS.indexOf(x) > idx);
    const n = (after.length ? after : pool)[0];
    location.href = 'watch.html?v=' + n.id;
  }
});

if (new URLSearchParams(location.search).get('pl') === '1') setTimeout(() => document.getElementById('plbtn').click(), 300);


// ---------- comments (Supabase, held for admin approval) ----------
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const H = { apikey: SUPA_KEY, Authorization: 'Bearer ' + SUPA_KEY, 'Content-Type': 'application/json' };
  async function load() {
    const box = document.getElementById('clist');
    try {
      const r = await fetch(SUPA_URL + '/rest/v1/comments?select=author,body,created_at&video_id=eq.' + encodeURIComponent(id) + '&status=eq.approved&order=created_at.desc&limit=50', { headers: H });
      const rows = r.ok ? await r.json() : [];
      document.getElementById('ccount').textContent = rows.length ? '(' + rows.length + ')' : '';
      box.innerHTML = rows.length ? rows.map(c => `<div class="ek-comment"><div class="ek-cav">${esc((c.author || 'ض').charAt(0))}</div><div><div class="ek-cauth">${esc(c.author)}</div><div class="ek-cbody">${esc(c.body)}</div></div></div>`).join('')
        : '<div class="ek-empty sm">لسه مفيش تعليقات.. كن أول واحد 🌟</div>';
    } catch (e) { box.innerHTML = ''; }
  }
  document.getElementById('csend').addEventListener('click', async () => {
    const msg = document.getElementById('cmsg');
    const body = document.getElementById('cbody').value.trim();
    const author = (document.getElementById('cname').value.trim() || 'ضيف').slice(0, 20);
    if (!body) { msg.textContent = 'اكتب تعليق الأول ✍️'; return; }
    const last = +localStorage.getItem('ek-clast') || 0;
    if (Date.now() - last < 20000) { msg.textContent = 'استنى شوية وابعت تاني ⏳'; return; }
    msg.textContent = 'بنبعت...';
    try {
      const r = await fetch(SUPA_URL + '/rest/v1/comments', { method: 'POST', headers: { ...H, Prefer: 'return=minimal' }, body: JSON.stringify({ video_id: id, author, body: body.slice(0, 300), status: 'pending' }) });
      if (!r.ok) throw new Error(r.status);
      localStorage.setItem('ek-clast', String(Date.now()));
      document.getElementById('cbody').value = '';
      msg.textContent = 'شكرًا! التعليق هيظهر بعد ما ولي الأمر يراجعه 🛡️';
    } catch (e) { msg.textContent = 'مشكلة في الاتصال.. جرّب تاني'; }
  });
  load();
  if (location.hash === '#comments') setTimeout(() => document.getElementById('comments').scrollIntoView(), 600);
})();

// ---- Seek bar with preview thumbnails ----
(function(){
  var stage = document.querySelector('.ek-stage');
  if (!stage || !vid) return;
  var bar = document.createElement('div');
  bar.className = 'ek-seek';
  bar.innerHTML = '<div class="ek-seek-tr"><div class="ek-seek-fill"></div><div class="ek-seek-knob"></div></div><div class="ek-seek-bub"><div class="ek-seek-img"></div><div class="ek-seek-t">0:00</div></div>';
  stage.parentNode.insertBefore(bar, stage.nextSibling);
  var fill = bar.querySelector('.ek-seek-fill'), knob = bar.querySelector('.ek-seek-knob'), bub = bar.querySelector('.ek-seek-bub'), img = bar.querySelector('.ek-seek-img'), tt = bar.querySelector('.ek-seek-t');
  var sprite = 'seek/' + v.id + '.jpg', STEP = 4, COLS = 10, dragging = false;
  img.style.backgroundImage = "url('" + sprite + "')";
  function fmt(s){ s = Math.max(0, Math.floor(s)); var m = Math.floor(s/60), r = s % 60; return m + ':' + (r < 10 ? '0' : '') + r; }
  function setPct(p){ fill.style.width = (p*100) + '%'; knob.style.left = (p*100) + '%'; }
  function frac(e){ var r = bar.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); }
  function preview(p){
    var d = vid.duration || 0; if (!d) return;
    var t = p * d, i = Math.min(Math.floor(t / STEP), Math.ceil(d / STEP) - 1);
    img.style.backgroundPosition = '-' + ((i % COLS) * 160) + 'px -' + (Math.floor(i / COLS) * 90) + 'px';
    tt.textContent = fmt(t);
    var w = bar.clientWidth, x = p * w, half = 80;
    x = Math.min(w - half, Math.max(half, x));
    bub.style.left = x + 'px';
    bub.classList.add('on');
    setPct(p);
  }
  vid.addEventListener('timeupdate', function(){ if (!dragging && vid.duration) setPct(vid.currentTime / vid.duration); });
  bar.addEventListener('pointerdown', function(e){ dragging = true; try{ bar.setPointerCapture(e.pointerId); }catch(x){} preview(frac(e)); e.preventDefault(); });
  bar.addEventListener('pointermove', function(e){ if (dragging || e.pointerType === 'mouse') preview(frac(e)); });
  bar.addEventListener('pointerup', function(e){ if (!dragging) return; dragging = false; var p = frac(e); if (vid.duration) vid.currentTime = p * vid.duration; bub.classList.remove('on'); });
  bar.addEventListener('pointercancel', function(){ dragging = false; bub.classList.remove('on'); if (vid.duration) setPct(vid.currentTime / vid.duration); });
  bar.addEventListener('pointerleave', function(){ if (!dragging) { bub.classList.remove('on'); if (vid.duration) setPct(vid.currentTime / vid.duration); } });
})();

// ---- Captions (Arabic subtitles, machine-transcribed WebVTT) ----
(function(){
  if (!vid) return;
  var tr = document.createElement('track');
  tr.kind = 'subtitles'; tr.srclang = 'ar'; tr.label = 'عربي'; tr.src = 'subs/' + v.id + '.vtt';
  vid.appendChild(tr);
  var btn = document.createElement('button');
  btn.className = 'ek-pill'; btn.id = 'ccbtn'; btn.style.display = 'none';
  btn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M19 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-8 7H9.5v-.5h-2v3h2V13H11v1a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1zm7 0h-1.5v-.5h-2v3h2V13H18v1a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1z"/></svg><span>ترجمة</span>';
  var host = document.getElementById('cinemabtn');
  if (host && host.parentNode) host.parentNode.insertBefore(btn, host);
  var want = localStorage.getItem('ek-cc') === 'on';
  function apply(){
    var t = vid.textTracks && vid.textTracks[0];
    if (!t) return;
    t.mode = want ? 'showing' : 'hidden';
    btn.classList.toggle('liked', want);
  }
  tr.addEventListener('load', function(){ btn.style.display = ''; apply(); });
  tr.addEventListener('error', function(){ btn.style.display = 'none'; });
  vid.addEventListener('loadedmetadata', apply);
  btn.addEventListener('click', function(){
    want = !want; localStorage.setItem('ek-cc', want ? 'on' : 'off'); apply();
  });
  // iPhone's own player menu can change the track too: keep the pill in sync
  try { vid.textTracks.addEventListener('change', function(){ var t = vid.textTracks[0]; if (t) { want = t.mode === 'showing'; btn.classList.toggle('liked', want); } }); } catch(e){}
})();
