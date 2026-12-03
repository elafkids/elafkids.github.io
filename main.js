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
function render(){
  const term = q.value.trim();
  let list = VIDEOS;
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
