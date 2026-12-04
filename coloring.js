// Elaf Kids coloring pages: pick a color, tap a part to fill it. Parts with class r are colorable.
(function () {
  var EN = localStorage.getItem('ek-lang') === 'en';
  var PICS = {
    bunny: ['الأرنب', 'Bunny',
      '<ellipse class="r" cx="155" cy="85" rx="30" ry="75" transform="rotate(-8 155 85)"/><ellipse class="r" cx="245" cy="85" rx="30" ry="75" transform="rotate(8 245 85)"/>' +
      '<ellipse class="r" cx="156" cy="90" rx="14" ry="50" transform="rotate(-8 156 90)"/><ellipse class="r" cx="244" cy="90" rx="14" ry="50" transform="rotate(8 244 90)"/>' +
      '<ellipse class="r" cx="200" cy="335" rx="95" ry="62"/><ellipse class="r" cx="200" cy="335" rx="55" ry="40"/>' +
      '<ellipse class="r" cx="130" cy="372" rx="38" ry="20"/><ellipse class="r" cx="270" cy="372" rx="38" ry="20"/>' +
      '<circle class="r" cx="200" cy="215" r="92"/>' +
      '<circle class="r" cx="140" cy="245" r="20"/><circle class="r" cx="260" cy="245" r="20"/>' +
      '<ellipse class="r" cx="200" cy="248" rx="30" ry="22"/>' +
      '<circle class="f" cx="160" cy="200" r="11"/><circle class="f" cx="240" cy="200" r="11"/><circle cx="164" cy="196" r="4" fill="#fff"/><circle cx="244" cy="196" r="4" fill="#fff"/>' +
      '<path class="r" d="M184 230 L216 230 L200 247 Z"/><path class="fl" d="M200 247 L200 262 M200 262 Q188 272 178 262 M200 262 Q212 272 222 262"/>' +
      '<path class="fl" d="M120 240 L90 232 M120 250 L88 252 M280 240 L310 232 M280 250 L312 252"/>'],
    bear: ['الدبدوب', 'Teddy bear',
      '<circle class="r" cx="118" cy="105" r="40"/><circle class="r" cx="282" cy="105" r="40"/><circle class="r" cx="118" cy="105" r="20"/><circle class="r" cx="282" cy="105" r="20"/>' +
      '<ellipse class="r" cx="200" cy="330" rx="95" ry="70"/><ellipse class="r" cx="200" cy="335" rx="55" ry="45"/>' +
      '<ellipse class="r" cx="95" cy="310" rx="30" ry="50" transform="rotate(25 95 310)"/><ellipse class="r" cx="305" cy="310" rx="30" ry="50" transform="rotate(-25 305 310)"/>' +
      '<ellipse class="r" cx="140" cy="380" rx="40" ry="16"/><ellipse class="r" cx="260" cy="380" rx="40" ry="16"/>' +
      '<circle class="r" cx="200" cy="190" r="100"/><ellipse class="r" cx="200" cy="225" rx="50" ry="38"/>' +
      '<circle class="f" cx="160" cy="170" r="11"/><circle class="f" cx="240" cy="170" r="11"/><circle cx="164" cy="166" r="4" fill="#fff"/><circle cx="244" cy="166" r="4" fill="#fff"/>' +
      '<ellipse class="f" cx="200" cy="208" rx="16" ry="11"/><path class="fl" d="M200 219 L200 232 M200 232 Q185 246 172 232 M200 232 Q215 246 228 232"/>' +
      '<path class="r" d="M200 286 L150 262 L150 310 Z"/><path class="r" d="M200 286 L250 262 L250 310 Z"/><circle class="r" cx="200" cy="286" r="14"/>'],
    puppy: ['الكلب', 'Puppy',
      '<ellipse class="r" cx="200" cy="335" rx="85" ry="62"/><ellipse class="r" cx="200" cy="340" rx="50" ry="40"/>' +
      '<ellipse class="r" cx="118" cy="378" rx="34" ry="18"/><ellipse class="r" cx="282" cy="378" rx="34" ry="18"/>' +
      '<ellipse class="r" cx="105" cy="190" rx="40" ry="82" transform="rotate(12 105 190)"/><ellipse class="r" cx="295" cy="190" rx="40" ry="82" transform="rotate(-12 295 190)"/>' +
      '<ellipse class="r" cx="200" cy="185" rx="98" ry="92"/><circle class="r" cx="245" cy="165" r="34"/>' +
      '<ellipse class="r" cx="200" cy="232" rx="58" ry="42"/>' +
      '<circle class="f" cx="158" cy="165" r="11"/><circle class="f" cx="245" cy="165" r="11"/><circle cx="162" cy="161" r="4" fill="#fff"/><circle cx="249" cy="161" r="4" fill="#fff"/>' +
      '<ellipse class="f" cx="200" cy="210" rx="22" ry="15"/><path class="fl" d="M200 224 L200 238"/>' +
      '<path class="r" d="M178 238 Q200 290 222 238 Q200 250 178 238 Z"/>' +
      '<rect class="r" x="140" y="276" width="120" height="22" rx="11"/><circle class="r" cx="200" cy="312" r="13"/>'],
    star: ['النجمة', 'Smiling star',
      '<ellipse class="r" cx="95" cy="355" rx="70" ry="30"/><ellipse class="r" cx="200" cy="360" rx="80" ry="32"/><ellipse class="r" cx="305" cy="355" rx="70" ry="30"/>' +
      '<path class="r" d="M200 25 L240 140 L362 143 L265 217 L300 335 L200 265 L100 335 L135 217 L38 143 L160 140 Z"/>' +
      '<circle class="r" cx="150" cy="215" r="20"/><circle class="r" cx="250" cy="215" r="20"/>' +
      '<circle class="f" cx="165" cy="190" r="12"/><circle class="f" cx="235" cy="190" r="12"/><circle cx="169" cy="186" r="4" fill="#fff"/><circle cx="239" cy="186" r="4" fill="#fff"/>' +
      '<path class="fl" d="M170 225 Q200 262 230 225"/>' +
      '<path class="r" d="M52 60 L60 82 L83 84 L65 98 L71 120 L52 107 L33 120 L39 98 L21 84 L44 82 Z"/>' +
      '<path class="r" d="M348 50 L355 70 L376 72 L360 85 L365 105 L348 94 L331 105 L336 85 L320 72 L341 70 Z"/>'],
    castle: ['القلعة', 'Castle',
      '<rect class="r" x="0" y="330" width="400" height="70"/>' +
      '<rect class="r" x="30" y="190" width="80" height="140"/><path class="r" d="M20 190 L70 110 L120 190 Z"/>' +
      '<rect class="r" x="290" y="190" width="80" height="140"/><path class="r" d="M280 190 L330 110 L380 190 Z"/>' +
      '<rect class="r" x="130" y="150" width="140" height="180"/><path class="r" d="M115 150 L200 40 L285 150 Z"/>' +
      '<path class="fl" d="M200 40 L200 10"/><path class="r" d="M200 10 L240 22 L200 34 Z"/>' +
      '<path class="r" d="M165 330 L165 270 Q200 225 235 270 L235 330 Z"/>' +
      '<circle class="r" cx="200" cy="195" r="20"/><rect class="r" x="55" y="230" width="30" height="45" rx="15"/><rect class="r" x="315" y="230" width="30" height="45" rx="15"/>' +
      '<circle class="r" cx="338" cy="55" r="28"/>'],
    flower: ['الوردة', 'Flower',
      '<path class="r" d="M195 250 L205 250 L212 360 L188 360 Z"/>' +
      '<ellipse class="r" cx="140" cy="310" rx="50" ry="22" transform="rotate(-25 140 310)"/><ellipse class="r" cx="262" cy="295" rx="50" ry="22" transform="rotate(25 262 295)"/>' +
      '<path class="r" d="M130 360 L270 360 L252 400 L148 400 Z"/>' +
      '<ellipse class="r" cx="200" cy="85" rx="38" ry="62"/><ellipse class="r" cx="200" cy="215" rx="38" ry="62"/>' +
      '<ellipse class="r" cx="135" cy="150" rx="62" ry="38"/><ellipse class="r" cx="265" cy="150" rx="62" ry="38"/>' +
      '<ellipse class="r" cx="155" cy="105" rx="38" ry="62" transform="rotate(45 155 105)"/><ellipse class="r" cx="245" cy="195" rx="38" ry="62" transform="rotate(45 245 195)"/>' +
      '<ellipse class="r" cx="245" cy="105" rx="38" ry="62" transform="rotate(-45 245 105)"/><ellipse class="r" cx="155" cy="195" rx="38" ry="62" transform="rotate(-45 155 195)"/>' +
      '<circle class="r" cx="200" cy="150" r="42"/><circle class="f" cx="186" cy="140" r="5"/><circle class="f" cx="214" cy="140" r="5"/><path class="fl" d="M184 160 Q200 175 216 160"/>']
  };
  var COLORS = ['#ef3b4f', '#ff8a2b', '#ffc93c', '#3cb868', '#3ec1c9', '#2f7de1', '#7c6ff0', '#ff7eb6', '#8b5a2b', '#222222', '#9aa0a6', '#ffffff'];
  var $ = function (id) { return document.getElementById(id); };
  var cur = 'bunny', color = COLORS[0], store = {};
  try { store = JSON.parse(localStorage.getItem('ek-color-saves') || '{}') || {}; } catch (e) { store = {}; }

  function wrap(inner) {
    return '<svg id="cosvg" viewBox="0 0 400 400" width="100%" height="100%">' + inner + '</svg>';
  }
  function build() {
    var host = $('cocanvas');
    host.innerHTML = wrap(PICS[cur][2]);
    var svg = $('cosvg'), parts = svg.querySelectorAll('.r');
    var saved = store[cur] || {};
    for (var i = 0; i < parts.length; i++) {
      parts[i].setAttribute('tabindex', '0'); parts[i].setAttribute('role', 'button');
      parts[i].setAttribute('data-n', i);
      parts[i].style.fill = saved[i] || '#ffffff';
    }
  }
  function paint(el) {
    el.style.fill = color;
    var n = el.getAttribute('data-n');
    (store[cur] = store[cur] || {})[n] = color;
    try { localStorage.setItem('ek-color-saves', JSON.stringify(store)); } catch (e) {}
  }
  function palette() {
    var h = '';
    COLORS.forEach(function (c, i) {
      h += '<button class="co-sw' + (i === 0 ? ' on' : '') + '" data-c="' + c + '" style="background:' + c + '" aria-label="' + c + '"></button>';
    });
    $('copal').innerHTML = h;
  }
  function pics() {
    var h = '';
    Object.keys(PICS).forEach(function (k) {
      h += '<button class="co-pic' + (k === cur ? ' on' : '') + '" data-p="' + k + '"><svg viewBox="0 0 400 400">' + PICS[k][2] + '</svg><span>' + (EN ? PICS[k][1] : PICS[k][0]) + '</span></button>';
    });
    $('copics').innerHTML = h;
  }
  $('copal').addEventListener('click', function (e) {
    var b = e.target.closest('.co-sw'); if (!b) return;
    var all = this.querySelectorAll('.co-sw');
    for (var i = 0; i < all.length; i++) all[i].classList.remove('on');
    b.classList.add('on'); color = b.getAttribute('data-c');
  });
  $('copics').addEventListener('click', function (e) {
    var b = e.target.closest('.co-pic'); if (!b) return;
    cur = b.getAttribute('data-p'); pics(); build();
  });
  $('cocanvas').addEventListener('click', function (e) {
    var r = e.target.closest ? e.target.closest('.r') : null; if (r) paint(r);
  });
  $('cocanvas').addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('r')) { e.preventDefault(); paint(e.target); }
  });
  $('coclear').addEventListener('click', function () { delete store[cur]; try { localStorage.setItem('ek-color-saves', JSON.stringify(store)); } catch (e) {} build(); });
  $('cosave').addEventListener('click', function () {
    var svg = $('cosvg'); if (!svg) return;
    var s = new XMLSerializer().serializeToString(svg).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
    var css = '<style>.r{stroke:#333;stroke-width:4;stroke-linejoin:round}.f{fill:#333}.fl{fill:none;stroke:#333;stroke-width:4;stroke-linecap:round}</style>';
    s = s.replace(/(<svg[^>]*>)/, '$1<rect width="400" height="400" fill="#fff"/>' + css);
    var img = new Image();
    img.onload = function () {
      var c = document.createElement('canvas'); c.width = 800; c.height = 800;
      c.getContext('2d').drawImage(img, 0, 0, 800, 800);
      var a = document.createElement('a'); a.download = 'elaf-coloring.png'; a.href = c.toDataURL('image/png');
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  });
  palette(); pics(); build();
})();
