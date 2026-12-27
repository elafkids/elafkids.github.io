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
// skip catalogue entries that have no vertical short cut, so the feed never lands on an empty stage
const SHORTS = VIDEOS.filter(function(v){ return !!v.short; });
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
  const id = SHORTS[cur].id;
  document.querySelector('.like').classList.toggle('liked', !!likes[id]);
  likelb.textContent = likes[id] ? 'بحبها ❤' : 'حبيتها';
}
function showSlide(i){
  if (i === cur) return;
  cur = i;
  const v = SHORTS[i];
  // preload the next short (one ahead)
  const nxt = SHORTS[(i + 1) % SHORTS.length];
  let pre = document.getElementById('preloader');
  if (!pre) { pre = document.createElement('video'); pre.id = 'preloader'; pre.muted = true; pre.preload = 'auto'; pre.style.display = 'none'; document.body.appendChild(pre); }
  if (!pre.src.endsWith(nxt.short)) pre.src = nxt.short;
  sblur.style.backgroundImage = `url('${v.thumb}')`;
  pv.poster = v.thumb;
  stitle.textContent = v.title;
  ssub.textContent = `إيلاف كيدز · ${v.cat}`;
  sfull.href = `watch.html?v=${v.id}`;
  sfull.textContent = `▶ شوف الحدوتة كاملة (${v.dur})`;
  paintLike();
  if (!pv.currentSrc.endsWith(v.short)) {
    pv.src = v.short;
    pv.load();
  } else if (pv.ended || pv.currentTime > 0) {
    pv.currentTime = 0;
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
// any real touch/click un-mutes the player if the browser blocked sound;
// the element is reused for every short, so it stays unmuted from then on
function unlock(){
  if (!soundWanted) return;
  if (pv.muted) { pv.muted = false; pv.play().catch(()=>{}); soundic.innerHTML = soundOn; }
}
['touchstart','touchend','pointerdown','wheel','keydown'].forEach(ev =>
  window.addEventListener(ev, unlock, {passive:true}));

document.querySelector('.like').addEventListener('click', () => {
  const id = SHORTS[cur].id;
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
  const v = SHORTS[cur];
  if (typeof EK_SHARE !== 'undefined') { EK_SHARE.open(v.id, v.title); return; }
  const url = location.origin + location.pathname.replace('shorts.html','watch.html') + '?v=' + v.id;
  if (navigator.share) navigator.share({title: v.title, url}).catch(()=>{});
  else { navigator.clipboard && navigator.clipboard.writeText(url);
    this.querySelector('.lb').textContent = 'اتنسخ!';
    setTimeout(()=>this.querySelector('.lb').textContent='شير', 1500); }
});
// single tap = play/pause (after a short wait), double tap = like (works for touch and mouse)
var tapT = 0, tapX = 0, tapY = 0, tapAt = 0;
pv.addEventListener('click', function(e){
  var now = Date.now(), near = Math.abs(e.clientX - tapX) < 60 && Math.abs(e.clientY - tapY) < 60;
  if (tapT && now - tapAt < 320 && near) {
    clearTimeout(tapT); tapT = 0;
    var v = SHORTS[cur];
    if (v && !likes[v.id]) { document.querySelector('.like').click(); }
    var h = document.createElement('div'); h.className = 'ek-flyheart'; h.textContent = '\u2764\uFE0F';
    h.style.left = e.clientX + 'px'; h.style.top = e.clientY + 'px';
    h.style.setProperty('--r', (Math.random() * 40 - 20) + 'deg'); h.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
    document.body.appendChild(h); setTimeout(function(){ h.remove(); }, 1000);
    return;
  }
  tapX = e.clientX; tapY = e.clientY; tapAt = now;
  tapT = setTimeout(function(){ tapT = 0; pv.paused ? pv.play() : pv.pause(); }, 300);
});

showSlide(0);

// ---- TikTok-style swipe: finger-following drag, spring snap, velocity-aware ----
(function(){
  var N = SHORTS.length;
  if (N < 2) return;
  feed.style.overflow = 'hidden';
  var mv = [sblur, pv, stage.querySelector('.ek-smeta'), stage.querySelector('.ek-rail')];
  mv.forEach(function(e){ e && e.classList.add('ek-mv'); });
  var nbr = document.createElement('div');
  nbr.className = 'ek-nbr';
  nbr.innerHTML = '<div class="nb-blur"></div><img class="nb-img" alt=""><div class="nb-meta"><div class="st"></div><div class="ss"></div></div>';
  stage.insertBefore(nbr, stage.firstChild.nextSibling);
  var nbBlur = nbr.querySelector('.nb-blur'), nbImg = nbr.querySelector('.nb-img'), nbSt = nbr.querySelector('.st'), nbSs = nbr.querySelector('.ss');
  var dy = 0, dir = 0, H = 600, busy = false, drag = null, raf = 0;
  function apply(){
    stage.style.setProperty('--dy', dy + 'px');
    nbr.style.transform = 'translate3d(0,calc(' + dy + 'px + ' + (dir > 0 ? '100%' : '-100%') + '),0)';
  }
  function setDir(d){
    if (d === dir) return;
    dir = d;
    if (!d) { nbr.classList.remove('on'); return; }
    var j = (cur + (d > 0 ? 1 : -1) + N) % N, w = SHORTS[j];
    nbBlur.style.backgroundImage = "url('" + w.thumb + "')";
    nbImg.src = w.thumb;
    nbSt.textContent = w.title;
    nbSs.textContent = 'إيلاف كيدز · ' + w.cat;
    nbr.classList.add('on');
  }
  function springTo(target, v0, soft, done){
    cancelAnimationFrame(raf);
    var x = dy, v = v0 * 1000, k = soft ? 260 : 420, c = soft ? 20 : 2 * Math.sqrt(420) * 1.0, last = performance.now();
    function step(now){
      var t = Math.min(0.032, (now - last) / 1000); last = now;
      var a = -k * (x - target) - c * v;
      v += a * t; x += v * t;
      dy = x; apply();
      if (Math.abs(x - target) < 0.6 && Math.abs(v) < 8) { dy = target; apply(); done && done(); return; }
      raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
  }
  function commit(d, v0){
    // d > 0: next (content moves up), d < 0: previous
    busy = true; setDir(d);
    springTo(d > 0 ? -H : H, v0 || 0, false, function(){
      var j = (cur + (d > 0 ? 1 : -1) + N) % N;
      showSlide(j);
      dy = 0; dir = 0; nbr.classList.remove('on'); nbr.style.transform = ''; apply();
      stage.style.setProperty('--dy', '0px');
      busy = false;
    });
  }
  function cancel(v0){
    busy = true;
    springTo(0, v0 || 0, true, function(){ setDir(0); busy = false; });
  }
  stage.addEventListener('pointerdown', function(e){
    if (busy) return;
    if (e.target.closest('a,.ek-rbtn,.ek-progress,.ek-break')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    H = stage.clientHeight || 600;
    drag = { id: e.pointerId, y0: e.clientY, y: e.clientY, t: performance.now(), pts: [[performance.now(), e.clientY]], on: false };
  });
  stage.addEventListener('pointermove', function(e){
    if (!drag || e.pointerId !== drag.id) return;
    var d = e.clientY - drag.y0;
    if (!drag.on) {
      if (Math.abs(d) < 8) return;
      drag.on = true; cancelAnimationFrame(raf);
      try { stage.setPointerCapture(e.pointerId); } catch(x){}
    }
    var now = performance.now();
    drag.pts.push([now, e.clientY]);
    while (drag.pts.length > 2 && now - drag.pts[0][0] > 100) drag.pts.shift();
    dy = d;
    setDir(d < 0 ? 1 : -1);
    apply();
    e.preventDefault();
  });
  function end(e, canceled){
    if (!drag || e.pointerId !== drag.id) return;
    var was = drag.on, pts = drag.pts; drag = null;
    if (!was) return;
    stage.__justDragged = true; setTimeout(function(){ stage.__justDragged = false; }, 60);
    var v = 0;
    if (pts.length > 1) { var a = pts[0], b = pts[pts.length - 1]; v = (b[1] - a[1]) / Math.max(1, b[0] - a[0]); } // px per ms, negative = up
    var goNext = dy < 0, farEnough = Math.abs(dy) > H * 0.22, fast = Math.abs(v) > 0.45 && (v < 0) === goNext;
    if (!canceled && (farEnough || fast)) commit(goNext ? 1 : -1, v);
    else cancel(v);
  }
  stage.addEventListener('pointerup', function(e){ end(e, false); });
  stage.addEventListener('pointercancel', function(e){ end(e, true); });
  // swallow the click that follows a drag so it does not pause the video
  stage.addEventListener('click', function(e){ if (stage.__justDragged) { e.stopPropagation(); e.preventDefault(); } }, true);
  // wheel + keyboard
  var wheelLock = 0;
  window.addEventListener('wheel', function(e){
    if (busy || Date.now() < wheelLock || Math.abs(e.deltaY) < 20) return;
    if (!stage.contains(e.target) && e.target !== document.body && e.target !== feed) return;
    wheelLock = Date.now() + 700; H = stage.clientHeight || 600; commit(e.deltaY > 0 ? 1 : -1, 0);
  }, {passive:true});
  window.addEventListener('keydown', function(e){
    if (busy) return;
    var t = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA/.test(t)) return;
    if (e.key === 'ArrowDown') { H = stage.clientHeight || 600; commit(1, 0); }
    else if (e.key === 'ArrowUp') { H = stage.clientHeight || 600; commit(-1, 0); }
  });
  function autoNext(){
    if (!pv.ended || busy || drag || document.hidden || cur >= N - 1 || document.getElementById('breakov').classList.contains('show')) return;
    H = stage.clientHeight || 600;
    commit(1, 0);
  }
  pv.addEventListener('ended', autoNext);
  document.getElementById('breakok').addEventListener('click', autoNext);
  stage.addEventListener('pointerup', autoNext);
  window.__ekShortsGo = function(d){ H = stage.clientHeight || 600; if (!busy) commit(d, 0); };
})();

