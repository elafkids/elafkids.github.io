// Splash screen: logo + name + pink loading bar. Shows once per cold open (per tab session), never longer than ~1.5s.
(function(){
  try { if (sessionStorage.getItem('ek-splash')) return; sessionStorage.setItem('ek-splash', '1'); } catch (e) {}
  var en = localStorage.getItem('ek-lang') === 'en';
  var css = document.createElement('style');
  css.textContent =
    '#ek-splash{position:fixed;inset:0;z-index:2147483000;background:#071226;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;transition:opacity .45s ease,visibility .45s;direction:ltr}' +
    '#ek-splash.out{opacity:0;visibility:hidden}' +
    '#ek-splash img{width:min(56vw,260px);height:auto;border-radius:24%;box-shadow:0 10px 40px rgba(255,93,115,.35);animation:ekspz .9s ease both,ekfl 2.2s .9s ease-in-out infinite alternate}' +
    '#ek-splash .nm{font:800 28px/1.2 Cairo,system-ui,sans-serif;color:#fff;letter-spacing:.5px;animation:ekspz .9s .15s ease both}' +
    '#ek-splash .nm b{color:#ff5d73}' +
    '#ek-splash .bar{width:min(46vw,200px);height:4px;border-radius:4px;background:rgba(255,255,255,.14);overflow:hidden;margin-top:8px}' +
    '#ek-splash .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff5d73,#ff8aa0);border-radius:4px;animation:ekspb 1.3s cubic-bezier(.3,.7,.3,1) forwards}' +
    '@keyframes ekspz{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}' +
    '@keyframes ekfl{from{transform:translateY(0) scale(1)}to{transform:translateY(-8px) scale(1.03)}}' +
    '@keyframes ekspb{to{width:100%}}';
  document.head.appendChild(css);
  var d = document.createElement('div'); d.id = 'ek-splash';
  d.innerHTML = '<img src="splash-logo.webp?v=1" alt=""><div class="nm">' + (en ? 'Elaf <b>Kids</b>' : 'إيلاف <b>كيدز</b>') + '</div><div class="bar"><i></i></div>';
  document.body.insertBefore(d, document.body.firstChild);
  var t0 = Date.now(), gone = false;
  function hide(){ if (gone) return; gone = true; d.classList.add('out'); setTimeout(function(){ if (d.parentNode) d.parentNode.removeChild(d); }, 600); }
  function ready(){ var left = Math.max(0, 700 - (Date.now() - t0)); setTimeout(hide, left); }
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
  setTimeout(hide, 1500);
})();
