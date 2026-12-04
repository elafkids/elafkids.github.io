/* Elaf greeter: floating animated avatar, once per session. */
(function(){
  try { if (sessionStorage.getItem('ek-av-seen')) return; } catch(e){}
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pick(){
    try {
      var ok = function(v){ return !(typeof EK !== 'undefined' && EK.pAllowed) || EK.pAllowed(v); };
      var l = (typeof VIDEOS !== 'undefined' ? VIDEOS : []).filter(function(v){ return v && !v.short && ok(v); });
      if (l.length) return 'watch.html?v=' + l[Math.floor(Math.random() * l.length)].id;
    } catch(e){}
    return 'index.html';
  }
  function show(){
    if (document.getElementById('ekav')) return;
    var el = document.createElement('div');
    el.id = 'ekav'; el.setAttribute('role', 'complementary');
    el.innerHTML =
      '<div class="av-bub" id="avbub"><button class="av-x" aria-label="إغلاق">×</button>' +
      '<p>منور جزيرتي يا بطل! تحب أساعدك إزاي؟</p>' +
      '<div class="av-acts"><a class="av-a" id="avplay" href="index.html">شغّل حكاية</a>' +
      '<a class="av-a" href="index.html?view=series">وريني المسلسلات</a></div></div>' +
      '<button class="av-face" id="avface" aria-label="إيلاف"><img src="thumbs/elaf-avatar.jpg" alt="" width="84" height="84" decoding="async"><span class="av-hand">👋</span></button>';
    document.body.appendChild(el);
    if (reduce) el.classList.add('still');
    var play = el.querySelector('#avplay'); play.href = pick();
    try { sessionStorage.setItem('ek-av-seen', '1'); } catch(e){}
    var close = function(){ el.classList.add('out'); setTimeout(function(){ el.remove(); }, 400); };
    el.querySelector('.av-x').onclick = close;
    el.querySelector('#avface').onclick = function(){
      el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop');
      var b = el.querySelector('#avbub'); b.classList.toggle('hide');
      for (var i = 0; i < 5; i++) { (function(i){ var h = document.createElement('i'); h.className = 'av-h'; h.textContent = '💖'; h.style.setProperty('--dx', (i * 14 - 28) + 'px'); h.style.animationDelay = (i * 70) + 'ms'; el.appendChild(h); setTimeout(function(){ h.remove(); }, 1500); })(i); }
    };
    setTimeout(function(){ var b = el.querySelector('#avbub'); if (b) b.classList.add('hide'); }, 14000);
  }
  function go(){ setTimeout(show, 2600); }
  if (document.readyState === 'complete') go(); else addEventListener('load', go);
})();
