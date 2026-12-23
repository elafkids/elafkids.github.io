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
  try{
    var dp=String(v.dur||"0:0").split(":").map(Number),iso="PT"+(dp.length>2?dp[0]+"H":"")+dp[dp.length-2]+"M"+dp[dp.length-1]+"S";
    var ab=function(u){return new URL(u,location.href).href};
    var ldj={"@context":"https://schema.org","@type":"VideoObject","name":v.title,"description":v.desc||v.title,"thumbnailUrl":[ab(v.thumb)],"uploadDate":v.published||"2026-12-03","duration":iso,"contentUrl":ab(v.src),"inLanguage":"ar","isFamilyFriendly":true,"publisher":{"@type":"Organization","name":"إيلاف كيدز","url":"https://elafkids.com/","logo":{"@type":"ImageObject","url":"https://elafkids.com/icon-512.png"}}};
    var sc=document.createElement("script");sc.type="application/ld+json";sc.textContent=JSON.stringify(ldj);document.head.appendChild(sc);
    var cn=document.querySelector('link[rel="canonical"]');if(!cn){cn=document.createElement("link");cn.rel="canonical";document.head.appendChild(cn);}cn.setAttribute("href","https://elafkids.com/watch.html?v="+encodeURIComponent(v.id));
  }catch(e){}
const others = VIDEOS.filter(x => x.id !== v.id && !x.shortOnly && !(v.series && x.series === v.series) && (typeof EK === 'undefined' || !EK.pAllowed || EK.pAllowed(x)));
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
    <div class="ek-wmeta"><span class="vw" data-v="${v.id}">${EK.vtxt(v)}</span> · ${EK.relDate(v.published)} · ${CAT_ICONS[v.cat] || ''} ${v.cat}${seriesOf(v) && v.ep ? ` · <b class="ek-ep">${seriesOf(v).title} · ${epTxt(v)}</b>` : ''}</div>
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
      <button class="ek-pill" id="repbtn" title="إعادة الفيديو بعد ما يخلص"><span>🔁 تكرار الفيديو</span><span class="ek-switch${localStorage.getItem('ek-repeat') === 'on' ? ' on' : ''}" id="repsw"></span></button>
    </div>
    <div class="ek-desc">${v.desc}<br><br>👶 الفئة العمرية: ${v.age}${v.credit ? '<br><br><small style="opacity:.75">🎬 صانع الفيلم: ' + v.credit.by + ' · الترخيص: <a href="' + v.credit.licUrl + '" target="_blank" rel="noopener">' + v.credit.lic + '</a> · <a href="' + v.credit.src + '" target="_blank" rel="noopener">المصدر (Wikimedia Commons)</a>' + (v.credit.note ? '<br>' + v.credit.note : '') + '</small>' : ''}</div>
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
    ${(function(){ var s = seriesOf(v); if (!s) return ''; var eps = seriesEps(s.id, v.season || 1).filter(function(x){ return !(typeof EK !== 'undefined' && EK.pAllowed) || EK.pAllowed(x); });
      return '<div class="ek-serpanel"><a class="ek-serh" href="index.html?series=' + s.id + '&season=' + (v.season || 1) + '">📺 ' + s.title + ' · ' + ((s.seasons || []).find(function(z){ return z.n === (v.season || 1); }) || {}).title + '</a>' +
        eps.map(function(o){ return '<a class="ek-nitem' + (o.id === v.id ? ' cur' : '') + '" href="watch.html?v=' + o.id + '"><span class="ek-ep-n">' + (o.special ? '★' : o.ep) + '</span><span class="nth"><img src="' + o.thumb + '" alt="" loading="lazy"><span class="ek-dur">' + o.dur + '</span></span><span><span class="nt">' + o.title + '</span><div class="ns">' + epW(o) + (o.id === v.id ? ' · بتشاهد دلوقتي' : '') + '</div></span></a>'; }).join('') + '</div>'; })()}
    <h2>حكايات تانية</h2>
    ${others.map(o => `<a class="ek-nitem" href="watch.html?v=${o.id}">
      <span class="nth"><img src="${o.thumb}" alt="${o.title}" loading="lazy"><span class="ek-dur">${o.dur}</span></span>
      <span><span class="nt">${o.title}</span><div class="ns"><span class="vw" data-v="${o.id}">${EK.vtxt(o)}</span> · ${EK.relDate(o.published)}</div></span>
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
  setTimeout(function(){ if (!vid.paused) EK.bump(id); }, 3000);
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
function nextOf(cur) {
  const ok = x => !(typeof EK !== 'undefined') || !EK.pAllowed || EK.pAllowed(x);
  if (cur.series) { const se = seriesEps(cur.series).filter(ok); const k = se.findIndex(x => x.id === cur.id); if (k >= 0 && se[k + 1]) return se[k + 1]; }
  const pool = VIDEOS.filter(x => x.id !== cur.id && !x.shortOnly && !(cur.series && x.series === cur.series) && ok(x));
  const ci = VIDEOS.indexOf(cur);
  const after = pool.filter(x => VIDEOS.indexOf(x) > ci);
  return (after.length ? after : pool)[0] || null;
}
window.EKNextOf = nextOf;
// repeat toggle (repeat-one wins over auto-next)
(function(){
  const on = () => localStorage.getItem('ek-repeat') === 'on';
  vid.loop = on();
  const bt = document.getElementById('repbtn');
  if (bt) bt.addEventListener('click', () => {
    const n = !on(); localStorage.setItem('ek-repeat', n ? 'on' : 'off');
    vid.loop = n; document.getElementById('repsw').classList.toggle('on', n);
  });
})();
vid.addEventListener('ended', () => {
  delete EK.pos[id]; EK.save('pos');
  if (localStorage.getItem('ek-autonext') !== 'off') {
    const n = nextOf(v);
    if (n) location.href = 'watch.html?v=' + n.id;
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

// ---- Captions (Arabic + English WebVTT; off / عربي / English) ----
var EKCC = (function(){
  if (!vid) return null;
  var T = {};
  [['ar','عربي','subs/' + v.id + '.vtt'], ['en','English','subs/' + v.id + '.en.vtt']].forEach(function(x){
    var tr = document.createElement('track');
    tr.kind = 'subtitles'; tr.srclang = x[0]; tr.label = x[1]; tr.src = x[2] + '?v=' + (typeof EK_BUILD !== 'undefined' ? EK_BUILD : 1);
    vid.appendChild(tr); T[x[0]] = tr;
  });
  var btn = document.createElement('button');
  btn.className = 'ek-pill'; btn.id = 'ccbtn'; btn.style.display = 'none';
  btn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M19 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-8 7H9.5v-.5h-2v3h2V13H11v1a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1zm7 0h-1.5v-.5h-2v3h2V13H18v1a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1z"/></svg><span>ترجمة</span>';
  var host = document.getElementById('cinemabtn');
  if (host && host.parentNode) host.parentNode.insertBefore(btn, host);
  function stored(){ var s = localStorage.getItem('ek-cc'); return s === 'en' ? 'en' : (s === 'ar' || s === 'on') ? 'ar' : 'off'; }
  var want = stored(), last = want === 'off' ? (localStorage.getItem('ek-cc-last') || 'ar') : want;
  function trackOf(l){ for (var i = 0; i < vid.textTracks.length; i++) if (vid.textTracks[i].language === l) return vid.textTracks[i]; return null; }
  function apply(){
    ['ar', 'en'].forEach(function(l){ var t = trackOf(l); if (t) t.mode = (want === l) ? 'showing' : 'hidden'; });
    btn.classList.toggle('liked', want !== 'off');
  }
  function set(l){
    want = l; localStorage.setItem('ek-cc', l);
    if (l !== 'off') { last = l; localStorage.setItem('ek-cc-last', l); }
    apply();
  }
  function cur(){ var l = 'off'; ['ar', 'en'].forEach(function(k){ var t = trackOf(k); if (t && t.mode === 'showing') l = k; }); return l; }
  ['ar', 'en'].forEach(function(l){
    T[l].addEventListener('load', function(){ btn.style.display = ''; apply(); });
    T[l].addEventListener('error', function(){ });
  });
  vid.addEventListener('loadedmetadata', apply);
  btn.addEventListener('click', function(){ set(want === 'off' ? last : 'off'); });
  // iPhone's own player menu can change the track too: keep state in sync
  try { vid.textTracks.addEventListener('change', function(){ var c = cur(); if (c !== want) { want = c; if (c !== 'off') last = c; localStorage.setItem('ek-cc', c); btn.classList.toggle('liked', c !== 'off'); } }); } catch(e){}
  return { set: set, cur: cur, toggle: function(){ set(cur() === 'off' ? last : 'off'); } };
})();

// ---- YouTube-style player UI (custom controls, gear menu, child lock) ----
(function(){
  var stage = document.querySelector('.ek-stage');
  if (!stage || !vid) return;
  var allowed = VIDEOS.filter(function(x){ return !(typeof EK !== 'undefined' && EK.pAllowed) || EK.pAllowed(x); });
  var pos = Math.max(0, allowed.findIndex(function(x){ return x.id === v.id; }));
  var serQ = v.series ? seriesEps(v.series).filter(function(x){ return !(typeof EK !== 'undefined' && EK.pAllowed) || EK.pAllowed(x); }) : null;
  var prevV = allowed[(pos - 1 + allowed.length) % allowed.length], nextV = allowed[(pos + 1) % allowed.length];
  if (serQ && serQ.length > 1) { var sk = serQ.findIndex(function(x){ return x.id === v.id; }); prevV = serQ[sk - 1] || v; nextV = serQ[sk + 1] || v; }
  var I = {
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>',
    prev: '<svg viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6z"/></svg>',
    gear: '<svg viewBox="0 0 24 24"><path d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.6 7.6 0 0 0-1.7-1L15 3.2h-4l-.4 2.7a7.6 7.6 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.6 7.6 0 0 0 1.7 1l.4 2.7h4l.4-2.7a7.6 7.6 0 0 0 1.7-1l2.5 1 2-3.5L19.4 13zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" transform="translate(-1 0)"/></svg>',
    cc: '<svg viewBox="0 0 24 24"><path d="M19 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-8 7H9.5v-.5h-2v3h2V13H11v1a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1zm7 0h-1.5v-.5h-2v3h2V13H18v1a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1z"/></svg>',
    pip: '<svg viewBox="0 0 24 24"><path d="M19 7h-8v6h8V7zm2-4H3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 16H3V5h18v14z"/></svg>',
    cast: '<svg viewBox="0 0 24 24"><path d="M1 18v3h3a3 3 0 0 0-3-3zm0-4v2a7 7 0 0 1 7 7h2a9 9 0 0 0-9-9zm0-4v2a11 11 0 0 1 11 11h2A13 13 0 0 0 1 10zm20-7H3a2 2 0 0 0-2 2v3h2V5h18v14h-7v2h7a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"/></svg>',
    full: '<svg viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zM9 6a3 3 0 0 1 6 0v2H9V6z"/></svg>'
  };
  var pl = document.createElement('div');
  pl.className = 'ek-pl';
  pl.innerHTML =
    '<div class="ek-pl-tap"></div>' +
    '<div class="ek-pl-ui">' +
      '<div class="ek-pl-top"><button class="plb" data-a="pip" title="مشغل صغير">' + I.pip + '</button><button class="plb" data-a="cast" title="إرسال للشاشة">' + I.cast + '</button><button class="plb" data-a="cc" title="ترجمة">' + I.cc + '</button><button class="plb" data-a="gear" title="الإعدادات">' + I.gear + '</button></div>' +
      '<div class="ek-pl-mid"><button class="plc" data-a="prev" title="السابق">' + I.prev + '</button><button class="plc big" data-a="play" title="تشغيل">' + I.play + '</button><button class="plc" data-a="next" title="التالي">' + I.next + '</button></div>' +
      '<div class="ek-pl-bot"><span class="plt" id="plcur">0:00</span><span class="ek-pl-seekhost"></span><span class="plt" id="plrem">-0:00</span><button class="plb" data-a="full" title="ملء الشاشة">' + I.full + '</button></div>' +
    '</div>' +
    '<div class="ek-pl-lock" hidden><div class="ek-pl-lockbtn">' + I.lock + '</div><div class="ek-pl-lockmsg">القفل شغال 🔒 اضغط مطوّلاً على القفل لفتحه</div></div>';
  stage.appendChild(pl);
  var $ = function(s){ return pl.querySelector(s); };
  var playBtn = $('.plc.big'), cur = $('#plcur'), rem = $('#plrem');
  // move the seek bar (with preview bubble) into the bottom row
  var seek = document.querySelector('.ek-seek');
  if (seek) $('.ek-pl-seekhost').appendChild(seek);
  function fmt(s){ s = Math.max(0, Math.floor(s || 0)); var h = Math.floor(s/3600), m = Math.floor(s%3600/60), r = s%60; return (h ? h + ':' + (m<10?'0':'') : '') + m + ':' + (r<10?'0':'') + r; }
  function tick(){ cur.textContent = fmt(vid.currentTime); rem.textContent = '-' + fmt((vid.duration || 0) - vid.currentTime); }
  vid.addEventListener('timeupdate', tick); vid.addEventListener('loadedmetadata', tick);
  function paintPlay(){ playBtn.innerHTML = vid.paused ? I.play : I.pause; stage.classList.toggle('pl-paused', vid.paused); if (vid.paused) showUI(); else armHide(); }
  vid.addEventListener('play', paintPlay); vid.addEventListener('pause', paintPlay); vid.addEventListener('ended', paintPlay);
  var hideT;
  function showUI(){ stage.classList.remove('pl-hide'); clearTimeout(hideT); }
  function armHide(){ clearTimeout(hideT); hideT = setTimeout(function(){ if (!vid.paused) stage.classList.add('pl-hide'); }, 3200); }
  $('.ek-pl-tap').addEventListener('click', function(){
    if (stage.classList.contains('pl-hide')) { showUI(); armHide(); } else if (!vid.paused) { stage.classList.add('pl-hide'); } else showUI();
  });
  pl.addEventListener('pointermove', function(){ if (!vid.paused) { showUI(); armHide(); } });
  // feature support
  var pipOk = !!(document.pictureInPictureEnabled && vid.requestPictureInPicture) || !!vid.webkitSupportsPresentationMode;
  var castOk = !!vid.webkitShowPlaybackTargetPicker || !!(vid.remote && vid.remote.prompt);
  if (!pipOk) $('[data-a=pip]').style.display = 'none';
  if (!castOk) $('[data-a=cast]').style.display = 'none';
  // captions state
  var ccBtn = document.getElementById('ccbtn');
  function ccOn(){ return !!EKCC && EKCC.cur() !== 'off'; }
  function ccToggle(){ if (EKCC) EKCC.toggle(); paintCC(); }
  function paintCC(){ $('[data-a=cc]').classList.toggle('on', ccOn()); }
  setInterval(paintCC, 800);
  // sheets
  function sheet(title, rows, onPick, back){
    var old = document.getElementById('plsheet2'); if (old) old.remove();
    var ov = document.createElement('div'); ov.className = 'ek-sheet-ov'; ov.id = 'plsheet2';
    ov.innerHTML = '<div class="ek-sheet"><div class="ek-sheet-h">' + (back ? '<span class="plback" role="button">→</span> ' : '') + title + '</div>' +
      rows.map(function(r, i){ return '<button class="ek-sheet-row' + (r.on ? ' active' : '') + '" data-i="' + i + '"><span class="ic">' + (r.ic || (r.on ? '✓' : '')) + '</span><span style="flex:1">' + r.t + '</span>' + (r.val ? '<span class="plval">' + r.val + '</span>' : '') + '</button>'; }).join('') + '</div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function(e){ if (e.target === ov) ov.remove(); });
    var bk = ov.querySelector('.plback'); if (bk) bk.addEventListener('click', function(){ ov.remove(); back(); });
    ov.querySelectorAll('.ek-sheet-row').forEach(function(b){ b.addEventListener('click', function(){ ov.remove(); onPick(rows[+b.dataset.i]); }); });
  }
  // ---- real quality renditions: videos/<id>.mp4 (1080p) + -720 / -480 / -360 ----
  var QH = v.qualityTop === 480 ? [480, 360] : [720, 480, 360];
  var hasQ = !!v.qualityFiles || /^(https:\/\/videos2?.elafkids.com\/|https:\/\/elafkids.com\/elafkids-videos[34]\/)?videos\/[^\/]+\.mp4$/.test(v.src || '');
  var langBase = v.src;
  var topP = v.qualityTop === 720 ? 720 : /^https:\/\/(videos2\.elafkids\.com|elafkids\.com\/elafkids-videos[34])\//.test(v.src || '') ? 1080 : 720; // real height of the base file
  function hl(h){ return (h === 720 ? topP : h) + 'p'; }
  if (v.srcEn && localStorage.getItem('ek-al') === 'en') langBase = v.srcEn;
  function srcFor(h){
    var configured = v.qualityFiles && v.qualityFiles[langBase === v.srcEn ? 'en' : 'ar'];
    var url = (configured && configured[h]) || (h === 720 ? langBase : langBase.replace(/\.mp4$/, '-' + h + '.mp4'));
    return url + (url.includes('?') ? '&' : '?') + 'r=' + (typeof EK_BUILD !== 'undefined' ? EK_BUILD : 1);
  }
  function autoH(){
    var c = navigator.connection || {}, d = c.downlink, et = c.effectiveType;
    if (c.saveData) return 360;
    if (et === 'slow-2g' || et === '2g') return 360;
    if (et === '3g') return 480;
    if (!d) return QH[0];
    return d >= 1.2 ? QH[0] : d >= 0.6 ? 480 : 360;
  }
  var qPref = localStorage.getItem('ek-q') || 'auto', curH = 0;
  function wantH(){ return qPref === 'auto' ? autoH() : Math.min(+qPref || QH[0], QH[0]); }
  function setH(h, keep){
    if (!hasQ || h === curH) return;
    var t = keep ? vid.currentTime : 0, was = !vid.paused, rate = vid.playbackRate;
    curH = h; vid.src = srcFor(h);
    vid.addEventListener('loadedmetadata', function f(){
      vid.removeEventListener('loadedmetadata', f);
      try { if (t > 0) vid.currentTime = t; } catch (e) {}
      vid.playbackRate = rate;
      if (was) { var p = vid.play(); if (p && p.catch) p.catch(function(){}); }
    });
  }
  if (hasQ) { var h0 = wantH(); setH(h0, false); }
  // ---- English audio (AI voice) synced to the video ----
  var EN_AUDIO = EN_AUDIO_IDS, aud = null, aLang = localStorage.getItem('ek-al') || 'ar';
  function hasA(){ return !!EN_AUDIO[v.id] || !!v.srcEn; }
  function aSync(force){
    if (v.srcEn) { vid.muted = false; return; }
    if (!aud) return;
    var on = aLang === 'en';
    vid.muted = on ? true : false;
    if (!on) { aud.pause(); return; }
    aud.playbackRate = vid.playbackRate;
    if (force || Math.abs(aud.currentTime - vid.currentTime) > 0.35) { try { aud.currentTime = vid.currentTime; } catch (e) {} }
    if (vid.paused || vid.seeking) aud.pause(); else { var p = aud.play(); if (p && p.catch) p.catch(function(){}); }
  }
  function aInit(){
    if (v.srcEn || !hasA() || aud) return;
    aud = new Audio('audio/' + v.id + '.en.m4a?v=' + (typeof EK_BUILD !== 'undefined' ? EK_BUILD : 1)); aud.preload = 'auto';
    ['play', 'pause', 'seeking', 'seeked', 'ratechange', 'waiting', 'playing'].forEach(function(ev){ vid.addEventListener(ev, function(){ aSync(ev === 'seeked' || ev === 'seeking'); }); });
    vid.addEventListener('timeupdate', function(){ aSync(false); });
    aSync(true);
  }
  function setAudio(l){
    aLang = l; localStorage.setItem('ek-al', l);
    if (v.srcEn) {
      var ratio = vid.duration ? vid.currentTime / vid.duration : 0, was = !vid.paused, rate = vid.playbackRate;
      langBase = (l === 'en') ? v.srcEn : v.src;
      vid.muted = false;
      vid.src = srcFor(curH || wantH());
      vid.addEventListener('loadedmetadata', function f(){
        vid.removeEventListener('loadedmetadata', f);
        try { vid.currentTime = ratio * (vid.duration || 0); } catch (e) {}
        vid.playbackRate = rate;
        if (was) { var p = vid.play(); if (p && p.catch) p.catch(function(){}); }
      });
      return;
    }
    if (l === 'en') aInit(); aSync(true);
  }
  if (hasA() && aLang === 'en') aInit();
  function qualityLabel(){ return hasQ ? hl(curH) : (function(){ var h = Math.min(vid.videoWidth || 0, vid.videoHeight || 0); return h ? h + 'p' : ''; })(); }
  function qVal(){ return qPref === 'auto' ? 'تلقائي (' + qualityLabel() + ')' : qualityLabel(); }
  function openMain(){
    var sp = vid.playbackRate === 1 ? 'عادي' : vid.playbackRate + 'x';
    var q = qualityLabel();
    sheet('الإعدادات ⚙️', [
      { t: 'الجودة', ic: '🎚️', val: hasQ ? qVal() : 'تلقائي' + (q ? ' (' + q + ')' : ''), k: 'q' },
      { t: 'سرعة التشغيل', ic: '⏩', val: sp, k: 's' },
      hasA() ? { t: 'لغة الصوت', ic: '🔊', val: aLang === 'en' ? 'English' : 'عربي', k: 'a' } : null,
      { t: 'الترجمة', ic: '🔤', val: !EKCC ? 'مقفولة' : EKCC.cur() === 'ar' ? 'عربي' : EKCC.cur() === 'en' ? 'English' : 'مقفولة', k: 'c' },
      { t: 'وضع السينما', ic: '🎬', val: document.body.classList.contains('ek-cinema') ? 'شغال' : 'مقفول', k: 'm' },
      { t: 'قفل الشاشة', ic: '🔒', val: '', k: 'l' }
    ].filter(Boolean), function(r){
      if (r.k === 'a') sheet('لغة الصوت', [{ t: 'عربي (الأصلي)', on: aLang !== 'en', v: 'ar' }, { t: 'English (صوت ذكاء اصطناعي)', on: aLang === 'en', v: 'en' }], function(x){ setAudio(x.v); }, openMain);
      else if (r.k === 'q') {
        if (!hasQ) { var qq = qualityLabel(); sheet('الجودة', [{ t: 'تلقائي' + (qq ? ' (' + qq + ')' : ''), on: true }], function(){}, openMain); var n = document.querySelector('#plsheet2 .ek-sheet'); if (n) n.insertAdjacentHTML('beforeend', '<div class="plnote">الفيديو ده متاح بجودة واحدة بس' + (qq ? ' (' + qq + ')' : '') + '</div>'); }
        else sheet('الجودة', [{ t: 'تلقائي (' + hl(autoH()) + ')', on: qPref === 'auto', v: 'auto' }].concat(QH.map(function(h){ return { t: hl(h), on: qPref !== 'auto' && curH === h, v: '' + h }; })), function(x){ qPref = x.v; localStorage.setItem('ek-q', qPref); setH(wantH(), true); }, openMain);
      }
      else if (r.k === 's') sheet('سرعة التشغيل', [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map(function(s){ return { t: s === 1 ? 'عادي' : s + 'x', s: s, on: vid.playbackRate === s }; }), function(x){ vid.playbackRate = x.s; var l = document.getElementById('speedlb'); if (l) l.textContent = 'السرعة ' + x.s + 'x'; }, openMain);
      else if (r.k === 'c') sheet('الترجمة', [{ t: 'مقفولة', on: !ccOn(), v: 'off' }, { t: 'عربي', on: !!EKCC && EKCC.cur() === 'ar', v: 'ar' }, { t: 'English', on: !!EKCC && EKCC.cur() === 'en', v: 'en' }], function(x){ if (EKCC) EKCC.set(x.v); paintCC(); }, openMain);
      else if (r.k === 'm') document.getElementById('cinemabtn').click();
      else if (r.k === 'l') lock(true);
    });
  }
  // child lock
  var lockEl = $('.ek-pl-lock'), lockBtn = $('.ek-pl-lockbtn'), locked = false, lt = 0;
  function lock(on){
    locked = on; lockEl.hidden = !on; stage.classList.toggle('pl-locked', on);
    if (on) { stage.classList.add('pl-hide'); if (vid.paused) vid.play().catch(function(){}); }
    else { showUI(); armHide(); }
  }
  lockEl.addEventListener('click', function(e){ e.stopPropagation(); lockEl.classList.add('flash'); setTimeout(function(){ lockEl.classList.remove('flash'); }, 1600); });
  lockBtn.addEventListener('pointerdown', function(e){ e.stopPropagation(); clearTimeout(lt); lockBtn.classList.add('hold'); lt = setTimeout(function(){ lockBtn.classList.remove('hold'); lock(false); }, 1200); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(function(ev){ lockBtn.addEventListener(ev, function(){ clearTimeout(lt); lockBtn.classList.remove('hold'); }); });
  // actions
  pl.addEventListener('click', function(e){
    var b = e.target.closest('[data-a]'); if (!b) return;
    var a = b.dataset.a; armHide();
    if (a === 'play') { vid.paused ? vid.play().catch(function(){}) : vid.pause(); }
    else if (a === 'prev') { if (vid.currentTime > 4) vid.currentTime = 0; else if (prevV && prevV.id !== v.id) location.href = 'watch.html?v=' + prevV.id; }
    else if (a === 'next') { if (nextV && nextV.id !== v.id) location.href = 'watch.html?v=' + nextV.id; }
    else if (a === 'gear') openMain();
    else if (a === 'cc') ccToggle();
    else if (a === 'pip') { try { if (document.pictureInPictureElement) document.exitPictureInPicture(); else if (vid.requestPictureInPicture) vid.requestPictureInPicture(); else vid.webkitSetPresentationMode(vid.webkitPresentationMode === 'picture-in-picture' ? 'inline' : 'picture-in-picture'); } catch(x){} }
    else if (a === 'cast') { try { if (vid.webkitShowPlaybackTargetPicker) vid.webkitShowPlaybackTargetPicker(); else vid.remote.prompt(); } catch(x){} }
    else if (a === 'full') {
      try {
        if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        else if (stage.requestFullscreen) stage.requestFullscreen();
        else if (stage.webkitRequestFullscreen) stage.webkitRequestFullscreen();
        else if (vid.webkitEnterFullscreen) vid.webkitEnterFullscreen();
      } catch(x){}
    }
  });
  // swap the native controls for ours
  vid.removeAttribute('controls'); vid.controls = false;
  vid.style.pointerEvents = 'none';
  ['speedbtn','qualitybtn','cinemabtn','ccbtn'].forEach(function(i){ var el = document.getElementById(i); if (el) el.style.display = 'none'; });
  paintPlay(); tick(); paintCC();
  // keyboard: space / arrows
  document.addEventListener('keydown', function(e){
    if (/INPUT|TEXTAREA/.test((e.target.tagName) || '') || locked) return;
    if (e.key === ' ') { e.preventDefault(); vid.paused ? vid.play().catch(function(){}) : vid.pause(); }
    else if (e.key === 'ArrowRight') vid.currentTime = Math.max(0, vid.currentTime - 5);
    else if (e.key === 'ArrowLeft') vid.currentTime = Math.min(vid.duration || 1e9, vid.currentTime + 5);
  });
})();

// ---- background playback + lock-screen controls (Media Session) ----
// iOS pauses <video> when the page is hidden, but keeps a primed <audio> element playing.
// On hide we hand the same timeline to a hidden audio element (audio of the 360p file), on return we hand it back.
(function(){
  if (typeof vid === 'undefined' || !vid) return;
  var au = null, handoff = false, lastPauseAt = 0, wasPlaying = false, resumeVid = false, bgV = v;
  function lad(src, item){ var map = item && item.qualityFiles && item.qualityFiles[src === item.srcEn ? 'en' : 'ar']; if (map && map[360]) return map[360]; return String(src || '').replace(/\?.*$/, '').replace(/-(720|480|360)\.mp4$/, '.mp4').replace(/\.mp4$/, '-360.mp4'); }
  function autoNext(){ try { return localStorage.getItem('ek-autonext') !== 'off'; } catch (e) { return true; } }
  function setMeta(x){ if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return; try { navigator.mediaSession.metadata = new MediaMetadata({ title: x.title || 'إيلاف كيدز', artist: 'إيلاف كيدز', album: 'إيلاف كيدز', artwork: [{ src: new URL(x.thumb, location.href).href, sizes: '720x1280', type: 'image/jpeg' }, { src: location.origin + '/og/' + x.id + '.jpg', sizes: '1200x630', type: 'image/jpeg' }] }); } catch (e) {} }
  function advance(){
    var n = typeof EKNextOf === 'function' ? EKNextOf(bgV) : null;
    if (!n || !n.src) { handoff = false; return; }
    bgV = n; setMeta(n);
    try { au.src = lad(n.src, n); au.currentTime = 0; } catch (e) {}
    var p = au.play(); if (p && p.catch) p.catch(function(){ handoff = false; });
  }
  function bgOn(){ try { return localStorage.getItem('ek-bg') !== '0'; } catch (e) { return true; } }
  function audUrl(){
    var s = String(vid.currentSrc || vid.src || '').replace(/\?.*$/, '');
    var maps = bgV && bgV.qualityFiles;
    if (maps) { var files = Object.values(maps).find(function(map){return Object.values(map).indexOf(s) !== -1;}); if (files && files[360]) return files[360]; }
    return lad(s);
  }
  function mk(){
    if (au) return au;
    au = document.createElement('audio'); au.id = 'ek-bgaudio'; au.preload = 'none'; au.setAttribute('playsinline', ''); au.style.display = 'none';
    au.addEventListener('error', function(){ if (au && au.src.indexOf('-360.mp4') > -1) { au.src = String(vid.currentSrc || vid.src || '').replace(/\?.*$/, ''); } });
    au.addEventListener('timeupdate', function(){ if (handoff) pos(au); });
    au.addEventListener('ended', function(){ if (handoff && localStorage.getItem('ek-repeat') === 'on') { try { au.currentTime = 0; au.play(); } catch (e) {} return; } if (handoff && autoNext()) advance(); });
    document.body.appendChild(au); return au;
  }
  function prime(){
    if (!bgOn() || au) return;
    var a = mk(); a.src = audUrl();
    var p = a.play(); if (p && p.then) p.then(function(){ if (!handoff) a.pause(); }).catch(function(){});
    else a.pause();
  }
  ['touchend', 'click'].forEach(function(n){ document.addEventListener(n, prime, { once: true, capture: true }); });
  vid.addEventListener('playing', function(){ wasPlaying = true; if (au && !handoff) { var u = audUrl(); if (au.src.replace(/\?.*$/, '') !== u && au.src.indexOf(u) < 0) { try { au.src = u; } catch (e) {} } } });
  vid.addEventListener('pause', function(){ lastPauseAt = Date.now(); if (document.visibilityState === 'visible') wasPlaying = false; });
  function toBg(){
    if (!bgOn() || !au || handoff) return;
    var playing = !vid.paused && !vid.ended;
    if (!playing && !(wasPlaying && Date.now() - lastPauseAt < 1500)) return;
    try { au.currentTime = vid.currentTime; } catch (e) {}
    au.playbackRate = vid.playbackRate || 1;
    handoff = true; bgV = v;
    try { vid.pause(); } catch (e) {}
    var p = au.play(); if (p && p.catch) p.catch(function(){ handoff = false; resumeVid = true; });
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing';
  }
  function toFg(){
    if (resumeVid && !handoff) { resumeVid = false; var q = vid.play(); if (q && q.catch) q.catch(function(){}); return; }
    if (!handoff) return;
    handoff = false;
    var t = au.currentTime, resume = !au.paused;
    try { au.pause(); } catch (e) {}
    if (bgV !== v) { try { EK.pos[bgV.id] = t; EK.save('pos'); } catch (e) {} var go = bgV; bgV = v; location.href = 'watch.html?v=' + go.id; return; }
    if (isFinite(t) && t > 0) { try { vid.currentTime = t; } catch (e) {} }
    if (resume) { var p = vid.play(); if (p && p.catch) p.catch(function(){}); }
  }
  document.addEventListener('visibilitychange', function(){ if (document.visibilityState === 'hidden') toBg(); else toFg(); });
  window.addEventListener('pagehide', toBg);
  window.addEventListener('pageshow', function(){ if (document.visibilityState === 'visible') toFg(); });

  if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
  var ms = navigator.mediaSession;
  try {
    var th = new URL(v.thumb, location.href).href;
    ms.metadata = new MediaMetadata({ title: v.title || 'إيلاف كيدز', artist: 'إيلاف كيدز', album: 'إيلاف كيدز', artwork: [{ src: th, sizes: '720x1280', type: 'image/jpeg' }, { src: location.origin + '/og/' + v.id + '.jpg', sizes: '1200x630', type: 'image/jpeg' }] });
  } catch (e) {}
  function cur(){ return handoff && au ? au : vid; }
  function seek(d){ var m = cur(), t = Math.max(0, Math.min((m.duration || 1e9), m.currentTime + d)); try { m.currentTime = t; if (m !== vid) vid.currentTime = t; } catch (e) {} }
  function act(n, f){ try { ms.setActionHandler(n, f); } catch (e) {} }
  act('play', function(){ var m = cur(); var p = m.play(); if (p && p.catch) p.catch(function(){}); });
  act('pause', function(){ cur().pause(); });
  act('stop', function(){ cur().pause(); });
  act('nexttrack', function(){ if (handoff && au) { advance(); } else { var n = typeof EKNextOf === 'function' ? EKNextOf(v) : null; if (n) location.href = 'watch.html?v=' + n.id; } });
  act('seekbackward', function(d){ seek(-(d && d.seekOffset || 10)); });
  act('seekforward', function(d){ seek(d && d.seekOffset || 10); });
  act('seekto', function(d){ if (d && isFinite(d.seekTime)) { var m = cur(); try { m.currentTime = d.seekTime; if (m !== vid) vid.currentTime = d.seekTime; } catch (e) {} } });
  act('enterpictureinpicture', function(){ try { if (vid.requestPictureInPicture) vid.requestPictureInPicture(); } catch (e) {} });
  var lastPos = 0;
  function pos(m){
    var n = Date.now(); if (n - lastPos < 1000) return; lastPos = n;
    if (!ms.setPositionState || !isFinite(m.duration) || !m.duration) return;
    try { ms.setPositionState({ duration: m.duration, playbackRate: m.playbackRate || 1, position: Math.min(m.currentTime, m.duration) }); } catch (e) {}
  }
  vid.addEventListener('timeupdate', function(){ if (!handoff) pos(vid); });
  vid.addEventListener('play', function(){ ms.playbackState = 'playing'; });
  vid.addEventListener('pause', function(){ if (!handoff) ms.playbackState = 'paused'; });
})();
