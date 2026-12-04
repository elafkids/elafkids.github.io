// One <video> element in a sticky stage inside the scroll feed: native
// snap-scroll does the swiping (no gesture hijacking), and the single
// element stays sound-blessed on iPhone after the first touch.
const feed = document.getElementById('shorts');
const pv = document.getElementById('pv');
const sblur = document.getElementById('sblur');
const stitle = document.getElementById('stitle');
const ssub = document.getElementById('ssub');
const sfull = document.getElementById('sfull');
const likeic = document.getElementById('likeic');
const likelb = document.getElementById('likelb');
const soundic = document.getElementById('soundic');
const shareic = document.getElementById('shareic');
const stage = document.getElementById('stage');
stage.insertAdjacentHTML('beforeend',
  '<div class="ek-progress" id="prog"><div class="fill" id="progfill"></div></div>' +
  '<div class="ek-heartpop" id="heartpop">❤️</div>' +
  '<div class="ek-break" id="breakov"><div class="ek-break-card"><div class="bt">ريّح شوية يا بطل 🌟</div><div class="bs">لعبت وتفرجت كتير.. اقفل عينيك دقيقة</div><button class="bk" id="breakok">كمل المشاهدة</button></div></div>');
const progfill = document.getElementById('progfill');
document.getElementById('prog').addEventListener('click', (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  const ratio = 1 - ((e.clientX - r.left) / r.width); // RTL: right is start
  if (pv.duration) pv.currentTime = ratio * pv.duration;
});

const heart = '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.9-10-9.2C.3 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.4 5 18.4 5c3.4 0 5.4 3.6 3.7 6.8C19.5 16.1 12 21 12 21z" transform="scale(.92) translate(1,1)"/></svg>';
const shareSvg = '<svg viewBox="0 0 24 24"><path d="M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z"/></svg>';
const soundOn = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const soundOff = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.6 3l2.7-2.7-1.4-1.4-2.7 2.7-2.7-2.7-1.4 1.4 2.7 2.7-2.7 2.7 2.7 2.7 1.4-1.4-2.7-2.7z"/></svg>';
likeic.innerHTML = heart;
shareic.innerHTML = shareSvg;
soundic.innerHTML = soundOn;

// spacers AFTER the sticky stage: scrollTop = i * slideH shows video i
for (let i = 1; i < VIDEOS.length; i++) {
  const s = document.createElement('section');
  s.className = 'ek-spacer';
  s.dataset.id = VIDEOS[i].id;
  feed.appendChild(s);
}

const likes = JSON.parse(localStorage.getItem('ek-likes') || '{}');
let soundWanted = true;
pv.addEventListener('timeupdate', () => {
  if (pv.duration) progfill.style.width = (pv.currentTime / pv.duration * 100) + '%';
});
// pause when the page is hidden
document.addEventListener('visibilitychange', () => { if (document.hidden) pv.pause(); });
// session limit: gentle break every 10 minutes of Shorts
let breakAt = Date.now() + 10 * 60 * 1000;
setInterval(() => {
  if (Date.now() > breakAt && !document.hidden) document.getElementById('breakov').classList.add('show');
}, 15000);
document.getElementById('breakok').addEventListener('click', () => {
  document.getElementById('breakov').classList.remove('show');
  breakAt = Date.now() + 10 * 60 * 1000;
});
let cur = -1;
let playAttempt = 0;

function slideH(){ return feed.clientHeight || 600; }

function paintLike(){
  const id = VIDEOS[cur].id;
  document.querySelector('.like').classList.toggle('liked', !!likes[id]);
  likelb.textContent = likes[id] ? 'بحبها ❤' : 'حبيتها';
}
function showSlide(i){
  if (i === cur) return;
  cur = i;
  const v = VIDEOS[i];
  // preload the next short (one ahead)
  const nxt = VIDEOS[(i + 1) % VIDEOS.length];
  let pre = document.getElementById('preloader');
  if (!pre) { pre = document.createElement('video'); pre.id = 'preloader'; pre.muted = true; pre.preload = 'auto'; pre.style.display = 'none'; document.body.appendChild(pre); }
  if (!pre.src.endsWith(nxt.short)) pre.src = nxt.short;
  sblur.style.backgroundImage = `url('${v.thumb}')`;
  stitle.textContent = v.title;
  ssub.textContent = `إيلاف كيدز · ${v.cat}`;
  sfull.href = `watch.html?v=${v.id}`;
  sfull.textContent = `▶ شوف الحدوتة كاملة (${v.dur})`;
  paintLike();
  if (!pv.currentSrc.endsWith(v.short)) {
    pv.src = v.short;
    pv.load();
  }
  const attempt = ++playAttempt;
  pv.muted = !soundWanted;
  pv.play().then(() => { soundic.innerHTML = pv.muted ? soundOff : soundOn; })
         .catch(() => {
           // a newer slide switched src mid-play: drop this stale attempt
           if (attempt !== playAttempt) return;
           pv.muted = true;
           pv.play().then(() => { soundic.innerHTML = soundOff; }).catch(()=>{});
         });
}
function currentIndex(){
  const h = slideH();
  return Math.min(VIDEOS.length - 1, Math.max(0, Math.round(feed.scrollTop / h)));
}
let scrollT;
feed.addEventListener('scroll', () => {
  clearTimeout(scrollT);
  scrollT = setTimeout(() => showSlide(currentIndex()), 60);
}, {passive:true});

// any real touch/click un-mutes the player if the browser blocked sound;
// the element is reused for every short, so it stays unmuted from then on
function unlock(){
  if (!soundWanted) return;
  if (pv.muted) { pv.muted = false; pv.play().catch(()=>{}); soundic.innerHTML = soundOn; }
}
['touchstart','touchend','pointerdown','wheel','keydown'].forEach(ev =>
  window.addEventListener(ev, unlock, {passive:true}));

document.querySelector('.like').addEventListener('click', () => {
  const id = VIDEOS[cur].id;
  likes[id] = !likes[id];
  localStorage.setItem('ek-likes', JSON.stringify(likes));
  paintLike();
});
document.querySelector('.sound').addEventListener('click', () => {
  soundWanted = pv.muted;
  pv.muted = !soundWanted;
  if (!pv.muted) pv.play().catch(()=>{});
  soundic.innerHTML = pv.muted ? soundOff : soundOn;
});
document.querySelector('.share').addEventListener('click', function(){
  const v = VIDEOS[cur];
  if (typeof EK_SHARE !== 'undefined') { EK_SHARE.open(v.id, v.title); return; }
  const url = location.origin + location.pathname.replace('shorts.html','watch.html') + '?v=' + v.id;
  if (navigator.share) navigator.share({title: v.title, url}).catch(()=>{});
  else { navigator.clipboard && navigator.clipboard.writeText(url);
    this.querySelector('.lb').textContent = 'اتنسخ!';
    setTimeout(()=>this.querySelector('.lb').textContent='شير', 1500); }
});
pv.addEventListener('dblclick', () => {
  const v = VIDEOS[cur];
  if (v && !likes[v.id]) { document.querySelector('.like').click(); }
  const hp = document.getElementById('heartpop');
  hp.classList.remove('pop'); void hp.offsetWidth; hp.classList.add('pop');
});
pv.addEventListener('click', () => { pv.paused ? pv.play() : pv.pause(); });

showSlide(0);
