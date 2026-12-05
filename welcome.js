/* Welcome: hearts burst on entry (home page, once per visit); the voice plays on the first tap, with another burst. */
(function(){
  try { if (sessionStorage.getItem('ek-bigwelcome')) return; } catch(e){}
  if (!/(^|\/)(index\.html)?$/.test(location.pathname)) return;
  var q = location.search;
  if (q.indexOf('series=') > -1 || q.indexOf('v=') > -1) return;
  try { sessionStorage.setItem('ek-bigwelcome', '1'); sessionStorage.setItem('ek-av-seen', '1'); } catch(e){}
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var HEARTS = ['💖','💗','💕','❤️','💘','💝'];
  function burst(n){
    if (reduce) n = Math.min(n, 8);
    var w = innerWidth, h = innerHeight;
    var box = document.createElement('div');
    box.className = 'wl-hearts';
    var f = document.createDocumentFragment();
    for (var i = 0; i < n; i++) {
      var s = document.createElement('i');
      s.textContent = HEARTS[i % HEARTS.length];
      var x0 = w * (0.1 + Math.random() * 0.8);
      s.style.left = x0 + 'px';
      s.style.top = (h * (0.55 + Math.random() * 0.4)) + 'px';
      s.style.fontSize = (18 + Math.random() * 30) + 'px';
      s.style.setProperty('--dx', ((Math.random() - 0.5) * 160) + 'px');
      s.style.setProperty('--dy', (-(h * (0.45 + Math.random() * 0.5))) + 'px');
      s.style.setProperty('--r', ((Math.random() - 0.5) * 50) + 'deg');
      s.style.animationDelay = (Math.random() * 0.7) + 's';
      s.style.animationDuration = (2.2 + Math.random() * 1.6) + 's';
      f.appendChild(s);
    }
    box.appendChild(f);
    document.body.appendChild(box);
    setTimeout(function(){ if (box.parentNode) box.parentNode.removeChild(box); }, 4800);
  }
  var played = false;
  var evs = ['pointerdown', 'touchstart', 'click', 'keydown'];
  function off(){ evs.forEach(function(e){ document.removeEventListener(e, onTap, true); }); }
  function onTap(){
    if (played) return;
    played = true; off();
    burst(22);
    try { var a = new Audio('welcome-elaf6.mp3'); var p = a.play(); if (p && p.catch) p.catch(function(){}); } catch(e){}
  }
  evs.forEach(function(e){ document.addEventListener(e, onTap, { capture: true, passive: true }); });
  function go(){ setTimeout(function(){ burst(26); }, 500); }
  if (document.readyState === 'complete') go(); else addEventListener('load', go);
})();
