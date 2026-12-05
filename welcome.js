/* Big Elaf welcome: home page only, once per visit. Voice plays on the first tap (autoplay is blocked). */
(function(){
  try { if (sessionStorage.getItem('ek-bigwelcome')) return; } catch(e){}
  if (!/(^|\/)(index\.html)?$/.test(location.pathname)) return;
  var q = location.search;
  if (q.indexOf('series=') > -1 || q.indexOf('v=') > -1) return;
  function show(){
    if (document.getElementById('ekwel')) return;
    
    try { sessionStorage.setItem('ek-bigwelcome', '1'); sessionStorage.setItem('ek-av-seen', '1'); } catch(e){}
    var el = document.createElement('div');
    el.id = 'ekwel'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'ترحيب إيلاف');
    el.innerHTML =
      '<div class="wl-card">' +
      '<button class="wl-x" aria-label="إغلاق">×</button>' +
      '<div class="wl-bub"><b>منور جزيرتي يا بطل!</b></div>' +
      '<div class="wl-av" id="wlav"><img src="thumbs/elaf-avatar.jpg" alt="إيلاف" width="240" height="240" decoding="async"><span class="wl-wave">👋</span></div>' +
      '<button class="wl-tap" id="wltap">🔊 اضغط عشان تسمع إيلاف</button>' +
      '</div>';
    document.body.appendChild(el);
    var closed = false, audio = null;
    function close(){ if (closed) return; closed = true; try { if (audio) audio.pause(); } catch(e){} el.classList.add('out'); setTimeout(function(){ el.remove(); }, 350); }
    var started = false;
    function speak(){
      var av = el.querySelector('#wlav'), tap = el.querySelector('#wltap');
      try {
        audio = new Audio('welcome-elaf.wav');
        audio.onplay = function(){ av.classList.add('talk'); tap.textContent = '💖 أهلاً بيك!'; };
        audio.onended = function(){ av.classList.remove('talk'); setTimeout(close, 1500); };
        var p = audio.play(); if (p && p.catch) p.catch(function(){ started = false; tap.textContent = '🔊 اضغط تاني'; });
      } catch(e){}
    }
    el.addEventListener('click', function(e){
      if (e.target.closest('.wl-x') || e.target === el) { close(); return; }
      if (!started) { started = true; speak(); }
    });
    setTimeout(close, 30000);
  }
  function go(){ setTimeout(show, 600); }
  if (document.readyState === 'complete') go(); else addEventListener('load', go);
})();
