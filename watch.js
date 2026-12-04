const id = new URLSearchParams(location.search).get('v') || VIDEOS[0].id;
const v = VIDEOS.find(x => x.id === id) || VIDEOS[0];
const idx = VIDEOS.indexOf(v);
if (typeof EK !== 'undefined' && EK.pAllowed && !EK.pAllowed(v)) {
  document.querySelector('.ek-wrap').innerHTML = '<div class="ek-empty" style="padding:60px 20px">الفيديو ده مش متاح من إعدادات ولي الأمر 🛡️</div>';
  throw new Error('blocked by parental controls');
}
document.title = `${v.title} - إيلاف كيدز`;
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
    <div class="ek-actions">
      <button class="ek-pill${liked ? ' liked' : ''}" id="likebtn">${EK_SVG.heart}<span>${liked ? 'في المفضلة' : 'حبيتها'}</span></button>
      <button class="ek-pill${EK.later[id] ? ' liked' : ''}" id="laterbtn"><svg viewBox="0 0 24 24"><path d="M6 2h12a1 1 0 0 1 1 1v19l-7-4.5L5 22V3a1 1 0 0 1 1-1z"/></svg><span>${EK.later[id] ? 'محفوظة' : 'شوفها بعدين'}</span></button>
      <button class="ek-pill" id="plbtn"><svg viewBox="0 0 24 24"><path d="M4 6h12v2H4zm0 4h12v2H4zm0 4h8v2H4zm12-1v6l5-3z"/></svg><span>أضف لقايمة</span></button>
      <button class="ek-pill" id="sharebtn"><svg viewBox="0 0 24 24"><path d="M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z"/></svg><span>شير</span></button>
      <button class="ek-pill" id="speedbtn">⏩<span id="speedlb">السرعة 1x</span></button>
      <button class="ek-pill" id="qualitybtn">⚙️<span id="qualitylb">الجودة تلقائي</span></button>
      <button class="ek-pill" id="nextbtn" title="الفيديو اللي بعده يشتغل لوحده"><span>التشغيل التلقائي</span><span class="ek-switch${autoNext ? ' on' : ''}" id="sw"></span></button>
    </div>
    <div class="ek-desc">${v.desc}<br><br>👶 الفئة العمرية: ${v.age}</div>
  </section>
  <aside class="ek-next">
    <h2>حكايات تانية</h2>
    ${others.map(o => `<a class="ek-nitem" href="watch.html?v=${o.id}">
      <span class="nth"><img src="${o.thumb}" alt="${o.title}" loading="lazy"><span class="ek-dur">${o.dur}</span></span>
      <span><span class="nt">${o.title}</span><div class="ns">${EK.fmtViews(EK.views(o))} مشاهدة · ${EK.relDate(o.published)}</div></span>
    </a>`).join('')}
  </aside>`;

const vid = document.getElementById('wp');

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

// share a direct link to this video
document.getElementById('sharebtn').addEventListener('click', function () {
  const url = location.origin + '/watch.html?v=' + id;
  if (navigator.share) navigator.share({ title: v.title, url }).catch(() => {});
  else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => {
    this.querySelector('span').textContent = 'اتنسخ!';
    setTimeout(() => this.querySelector('span').textContent = 'شير', 1500);
  });
});

// autoplay-next toggle
document.getElementById('nextbtn').addEventListener('click', () => {
  const sw = document.getElementById('sw');
  const on = !sw.classList.contains('on');
  sw.classList.toggle('on', on);
  localStorage.setItem('ek-autonext', on ? 'on' : 'off');
});

// playback speed cycler
const SPEEDS = [1, 1.25, 1.5, 2, 0.5, 0.75];
document.getElementById('speedbtn').addEventListener('click', () => {
  const i = (SPEEDS.indexOf(vid.playbackRate) + 1) % SPEEDS.length;
  vid.playbackRate = SPEEDS[i];
  document.getElementById('speedlb').textContent = 'السرعة ' + SPEEDS[i] + 'x';
});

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
    const n = VIDEOS[(idx + 1) % VIDEOS.length];
    location.href = 'watch.html?v=' + n.id;
  }
});
