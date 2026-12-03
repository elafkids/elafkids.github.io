const feed = document.getElementById('shorts');
const heart = '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.9-10-9.2C.3 8.6 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.4 5 18.4 5c3.4 0 5.4 3.6 3.7 6.8C19.5 16.1 12 21 12 21z" transform="scale(.92) translate(1,1)"/></svg>';
const shareIc = '<svg viewBox="0 0 24 24"><path d="M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z"/></svg>';
const soundOn = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const soundOff = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.6 3l2.7-2.7-1.4-1.4-2.7 2.7-2.7-2.7-1.4 1.4 2.7 2.7-2.7 2.7 1.4 1.4 2.7-2.7 2.7 2.7 1.4-1.4-2.7-2.7z"/></svg>';

feed.innerHTML = VIDEOS.map(v => `
  <section class="ek-slide" data-id="${v.id}">
    <div class="blur" style="background-image:url('${v.thumb}')"></div>
    <video src="${v.short}" poster="${v.thumb}" loop playsinline preload="none"></video>
    <div class="ek-smeta">
      <div class="st">${v.title}</div>
      <div class="ss">إيلاف كيدز · ${v.cat}</div>
      <a class="full" href="watch.html?v=${v.id}">▶ شوف الحدوتة كاملة (${v.dur})</a>
    </div>
    <div class="ek-rail">
      <button class="ek-rbtn like" type="button"><span class="ic">${heart}</span><span class="lb">حبيتها</span></button>
      <button class="ek-rbtn sound" type="button"><span class="ic">${soundOn}</span><span class="lb">الصوت</span></button>
      <button class="ek-rbtn share" type="button"><span class="ic">${shareIc}</span><span class="lb">شير</span></button>
    </div>
  </section>`).join('');

const likes = JSON.parse(localStorage.getItem('ek-likes') || '{}');
const slides = [...feed.querySelectorAll('.ek-slide')];
let soundWanted = true;          // user preference within this visit; starts ON
let soundBlocked = false;        // true while the browser is blocking unmuted autoplay

function activeVideo(){
  return slides.map(s => s.querySelector('video'))
    .find(v => !v.paused && v.readyState > 0) || null;
}
function setSoundIcon(vid){
  const btn = vid.closest('.ek-slide').querySelector('.sound .ic');
  btn.innerHTML = (vid.muted ? soundOff : soundOn);
}
// Try to play a slide's video WITH sound; if the browser blocks unmuted
// autoplay, play muted and unmute on the first gesture anywhere.
function playWithSound(vid){
  vid.muted = !soundWanted;
  vid.play().then(() => setSoundIcon(vid)).catch(() => {
    vid.muted = true;
    soundBlocked = true;
    vid.play().then(() => setSoundIcon(vid)).catch(()=>{});
  });
}
// First gesture anywhere on the page unlocks sound if the browser blocked it.
function unlockSound(){
  if (!soundBlocked || !soundWanted) return;
  const vid = activeVideo();
  if (vid && vid.muted) { vid.muted = false; setSoundIcon(vid); }
  soundBlocked = false;
}
['touchstart','pointerdown','wheel','keydown'].forEach(ev =>
  window.addEventListener(ev, unlockSound, {passive:true}));
feed.addEventListener('scroll', unlockSound, {passive:true});

const io = new IntersectionObserver(es => es.forEach(e => {
  const vid = e.target.querySelector('video');
  if (e.isIntersecting) { playWithSound(vid); }
  else { vid.pause(); }
}), {threshold: .6});
slides.forEach(s => io.observe(s));

feed.addEventListener('click', e => {
  const slide = e.target.closest('.ek-slide'); if(!slide) return;
  const vid = slide.querySelector('video');
  const likeBtn = e.target.closest('.like');
  const soundBtn = e.target.closest('.sound');
  const shareBtn = e.target.closest('.share');
  if (likeBtn) {
    const k = slide.dataset.id;
    likes[k] = !likes[k];
    localStorage.setItem('ek-likes', JSON.stringify(likes));
    likeBtn.classList.toggle('liked', likes[k]);
    likeBtn.querySelector('.lb').textContent = likes[k] ? 'بحبها ❤' : 'حبيتها';
  } else if (soundBtn) {
    soundWanted = vid.muted;           // toggle: if muted, user now wants sound
    vid.muted = !soundWanted;
    if (!vid.muted) vid.play().catch(()=>{});
    setSoundIcon(vid);
  } else if (shareBtn) {
    const v = VIDEOS.find(x => x.id === slide.dataset.id);
    const url = location.origin + location.pathname.replace('shorts.html','watch.html') + '?v=' + v.id;
    if (navigator.share) navigator.share({title: v.title, url}).catch(()=>{});
    else { navigator.clipboard && navigator.clipboard.writeText(url); shareBtn.querySelector('.lb').textContent = 'اتنسخ!'; setTimeout(()=>shareBtn.querySelector('.lb').textContent='شير', 1500); }
  } else if (e.target === vid) {
    vid.paused ? vid.play() : vid.pause();
  }
});
// restore likes
slides.forEach(s => {
  if (likes[s.dataset.id]) {
    const b = s.querySelector('.like');
    b.classList.add('liked');
    b.querySelector('.lb').textContent = 'بحبها ❤';
  }
});
