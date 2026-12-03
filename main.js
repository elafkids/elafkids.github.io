const grid = document.getElementById('grid');
const chipsEl = document.getElementById('chips');
const q = document.getElementById('q');
let cat = 'الكل';

function card(v){
  return `<a class="ek-card" href="watch.html?v=${v.id}">
    <div class="ek-thumb">
      <img src="${v.thumb}" alt="${v.title}" loading="lazy">
      ${v.badge ? `<span class="ek-new">${v.badge}</span>` : ''}
      <span class="ek-dur">${v.dur}</span>
    </div>
    <div class="ek-meta">
      <div class="ek-title">${v.title}</div>
      <div class="ek-sub">${v.cat} · ${v.dur} دقائق</div>
    </div>
  </a>`;
}
function render(){
  const term = q.value.trim();
  const list = VIDEOS.filter(v => (cat==='الكل' || v.cat===cat) && (!term || v.title.includes(term)));
  grid.innerHTML = list.length ? list.map(card).join('') : `<div class="ek-empty">مفيش حدوتة بالاسم ده.. جرّب اسم تاني 🌙</div>`;
}
chipsEl.innerHTML = CATS.map(c=>`<button class="ek-chip${c==='الكل'?' on':''}" data-c="${c}">${c}</button>`).join('');
chipsEl.addEventListener('click', e=>{
  const b = e.target.closest('.ek-chip'); if(!b) return;
  cat = b.dataset.c;
  chipsEl.querySelectorAll('.ek-chip').forEach(x=>x.classList.toggle('on', x===b));
  render();
});
q.addEventListener('input', render);
render();
