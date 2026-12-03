// One <video> element reused for every short: on iPhone Safari a media
// element stays sound-blessed once the user touches the page, so reusing it
// keeps sound ON across scrolls instead of re-muting each new video.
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

const heart = '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.9-10-9.2C.3 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.4 5 18.4 5c3.4 0 5.4 3.6 3.7 6.8C19.5 16.1 12 21 12 21z" transform="scale(.92) translate(1,1)"/></svg>';
const shareSvg = '<svg viewBox="0 0 24 24"><path d="M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z"/></svg>';
const soundOn = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const soundOff = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.6 3l2.7-2.7-1.4-1.4-2.7 2.7-2.7-2.7-1.4 1.4 2.7 2.7-2.7 2.7 2.7 2.7 1.4-1.4-2.7-2.7z"/></svg>';
likeic.innerHTML = heart;
shareic.innerHTML = shareSvg;
soundic.innerHTML = soundOn;

// scroll spacers that give the snap points
feed.innerHTML = VIDEOS.map(v => `<section class="ek-spacer" data-id="${v.id}"></section>`).join('');

const likes = JSON.parse(localStorage.getItem('ek-likes') || '{}');
let soundWanted = true;
let cur = -1;

function slideH(){ return feed.scrollHeight / VIDEOS.length; }

function paintLike(){
  const id = VIDEOS[cur].id;
  document.querySelector('.like').classList.toggle('liked', !!likes[id]);
  likelb.textContent = likes[id] ? 'بحبها ❤' : 'حبيتها';
}
function showSlide(i){
  if (i === cur) return;
  cur = i;
  const v = VIDEOS[i];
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
  pv.muted = !soundWanted;
  pv.play().then(() => { soundic.innerHTML = pv.muted ? soundOff : soundOn; })
         .catch(() => {
           // browser still blocking unmuted autoplay: play muted, the next
           // touch anywhere unmutes (same element stays blessed after that)
           pv.muted = true;
           pv.play().then(() => { soundic.innerHTML = soundOff; }).catch(()=>{});
         });
}
function currentIndex(){
  return Math.min(VIDEOS.length - 1, Math.max(0, Math.round(feed.scrollTop / slideH())));
}
let scrollT;
feed.addEventListener('scroll', () => {
  clearTimeout(scrollT);
  scrollT = setTimeout(() => showSlide(currentIndex()), 60);
}, {passive:true});

// the fixed stage covers the scroll feed, so drive the feed's scrolling
// from stage gestures ourselves (touch + wheel)
const stage = document.getElementById('stage');
let tY = null, tS = 0;
stage.addEventListener('touchstart', e => { tY = e.touches[0].clientY; tS = feed.scrollTop; }, {passive:true});
stage.addEventListener('touchmove', e => {
  if (tY === null) return;
  feed.scrollTop = tS + (tY - e.touches[0].clientY);
}, {passive:true});
stage.addEventListener('touchend', () => { tY = null; }, {passive:true});
stage.addEventListener('wheel', e => { feed.scrollTop += e.deltaY; }, {passive:true});
window.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'PageDown') feed.scrollTop += slideH();
  if (e.key === 'ArrowUp' || e.key === 'PageUp') feed.scrollTop -= slideH();
});

// any real touch/click un-mutes the single player if the browser blocked it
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
  const url = location.origin + location.pathname.replace('shorts.html','watch.html') + '?v=' + v.id;
  if (navigator.share) navigator.share({title: v.title, url}).catch(()=>{});
  else { navigator.clipboard && navigator.clipboard.writeText(url);
    this.querySelector('.lb').textContent = 'اتنسخ!';
    setTimeout(()=>this.querySelector('.lb').textContent='شير', 1500); }
});
pv.addEventListener('click', () => { pv.paused ? pv.play() : pv.pause(); });

showSlide(0);
