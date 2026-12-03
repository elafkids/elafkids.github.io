const grid = document.getElementById('grid');
const chipsEl = document.getElementById('chips');
const q = document.getElementById('q');
const params = new URLSearchParams(location.search);
let cat = params.get('cat') || 'الكل';
let view = params.get('view') || '';

function card(v){
  return `<a class="ek-card" href="watch.html?v=${v.id}">
    <div class="ek-thumb">
      <img src="${v.thumb}" alt="${v.title}" loading="lazy">
      ${v.badge ? `<span class="ek-new">${v.badge}</span>` : ''}
      <span class="ek-dur">${v.dur}</span>
    </div>
    <div class="ek-cmeta">
      <img class="ek-av" src="${CHANNEL.avatar}" alt="${CHANNEL.name}">
      <div>
        <div class="ek-title">${v.title}</div>
        <div class="ek-sub">${CHANNEL.name} ✓</div>
        <div class="ek-sub">${EK.fmtViews(EK.views(v))} مشاهدة · ${EK.relDate(v.published)}</div>
      </div>
    </div>
  </a>`;
}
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
function render(){
  const term = q.value.trim();
  if (view === 'playlists') { renderPlaylists(); return; }
  if (view === 'playlist') { renderPlaylist(params.get('id')); return; }
  let list = (typeof EK !== 'undefined' && EK.pAllowed ? VIDEOS.filter(v => EK.pAllowed(v)) : VIDEOS);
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
  if (term) list = list.filter(v => v.title.includes(term) || v.desc.includes(term) || v.cat.includes(term));
  grid.innerHTML = list.length ? list.map(card).join('') : `<div class="ek-empty">${emptyMsg}</div>`;
}
function paintChips(){
  chipsEl.innerHTML = CATS.map(c =>
    `<button class="ek-chip${!view && c === cat ? ' on' : ''}" data-c="${c}">${CAT_ICONS[c] ? CAT_ICONS[c] + ' ' : ''}${c}</button>`
  ).join('');
}
chipsEl.addEventListener('click', e => {
  const b = e.target.closest('.ek-chip'); if (!b) return;
  cat = b.dataset.c;
  view = '';
  paintChips();
  render();
});
q.addEventListener('input', render);
paintChips();
render();

document.addEventListener('ek-catalog', () => { paintChips(); render(); });
