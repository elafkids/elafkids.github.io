// Elaf Kids colors & shapes quiz. Touch, mouse, keyboard (arrows / 1-4 / Enter).
(function () {
  var EN = localStorage.getItem('ek-lang') === 'en';
  var COLORS = [
    ['red', '#ef3b4f', 'الأحمر', 'red'], ['blue', '#2f7de1', 'الأزرق', 'blue'], ['yellow', '#ffc93c', 'الأصفر', 'yellow'],
    ['green', '#3cb868', 'الأخضر', 'green'], ['orange', '#ff8a2b', 'البرتقالي', 'orange'], ['purple', '#7c6ff0', 'البنفسجي', 'purple'],
    ['pink', '#ff7eb6', 'الوردي', 'pink']
  ];
  var SHAPES = [
    ['circle', 'الدايرة', 'the circle', '<circle cx="50" cy="50" r="40"/>'],
    ['square', 'المربع', 'the square', '<rect x="12" y="12" width="76" height="76" rx="6"/>'],
    ['triangle', 'المثلث', 'the triangle', '<path d="M50 10 L92 88 L8 88 Z"/>'],
    ['star', 'النجمة', 'the star', '<path d="M50 6 L62 37 L95 39 L69 60 L78 92 L50 74 L22 92 L31 60 L5 39 L38 37 Z"/>'],
    ['heart', 'القلب', 'the heart', '<path d="M50 90 C8 58 6 28 28 18 C40 13 48 20 50 28 C52 20 60 13 72 18 C94 28 92 58 50 90 Z"/>'],
    ['rect', 'المستطيل', 'the rectangle', '<rect x="6" y="26" width="88" height="48" rx="6"/>']
  ];
  var N = 10;
  var mode = 'colors', q = 0, score = 0, tried = false, answer = null, opts = [];
  var $ = function (id) { return document.getElementById(id); };
  var promptEl = $('clprompt'), optsEl = $('clopts'), msgEl = $('clmsg');

  function pick(arr, k, not) {
    var pool = arr.filter(function (x) { return not.indexOf(x) < 0; }), out = [];
    while (out.length < k && pool.length) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    return out;
  }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function svg(shape, color) {
    return '<svg viewBox="0 0 100 100" width="100%" height="100%" fill="' + color + '" stroke="rgba(0,0,0,.12)" stroke-width="2">' + shape[3] + '</svg>';
  }
  function name(c) { return EN ? c[3] : c[2]; }
  function sname(s) { return EN ? s[2] : s[1]; }
  function ask() {
    tried = false; msgEl.textContent = '';
    $('clq').textContent = (q + 1) + '/' + N;
    var m = mode === 'mix' ? (Math.random() < .5 ? 'colors' : 'shapes') : mode;
    var kind = mode === 'mix' ? 'mix' : m;
    var ans, list, html = [];
    if (kind === 'colors') {
      ans = COLORS[Math.floor(Math.random() * COLORS.length)];
      list = shuffle([ans].concat(pick(COLORS, 3, [ans])));
      promptEl.textContent = EN ? 'Where is the color ' + name(ans) + '?' : 'فين اللون ' + name(ans) + '؟';
      list.forEach(function (c) { html.push([c, svg(SHAPES[0], c[1])]); });
    } else if (kind === 'shapes') {
      ans = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      list = shuffle([ans].concat(pick(SHAPES, 3, [ans])));
      promptEl.textContent = EN ? 'Where is ' + sname(ans) + '?' : 'فين ' + sname(ans) + '؟';
      list.forEach(function (s) { html.push([s, svg(s, '#7c6ff0')]); });
    } else {
      var s0 = SHAPES[Math.floor(Math.random() * SHAPES.length)], c0 = COLORS[Math.floor(Math.random() * COLORS.length)];
      ans = [s0, c0];
      var seen = [s0[0] + c0[0]];
      list = [ans];
      while (list.length < 4) {
        var s1 = Math.random() < .5 ? s0 : SHAPES[Math.floor(Math.random() * SHAPES.length)];
        var c1 = s1 === s0 ? pick(COLORS, 1, [c0])[0] : (Math.random() < .5 ? c0 : COLORS[Math.floor(Math.random() * COLORS.length)]);
        var kk = s1[0] + c1[0];
        if (seen.indexOf(kk) < 0) { seen.push(kk); list.push([s1, c1]); }
      }
      list = shuffle(list);
      promptEl.textContent = EN ? 'Where is ' + sname(s0) + ' in ' + name(c0) + '?' : 'فين ' + sname(s0) + ' باللون ' + name(c0) + '؟';
      list.forEach(function (x) { html.push([x, svg(x[0], x[1][1])]); });
    }
    answer = ans; opts = list;
    optsEl.innerHTML = '';
    html.forEach(function (h, i) {
      var b = document.createElement('button');
      b.className = 'cl-opt'; b.setAttribute('data-i', i);
      b.setAttribute('aria-label', String(i + 1));
      b.innerHTML = h[1];
      optsEl.appendChild(b);
    });
    var f = optsEl.firstChild; if (f && document.activeElement !== document.body) f.focus();
  }
  function choose(i) {
    var b = optsEl.children[i]; if (!b || b.classList.contains('bad') || b.classList.contains('ok')) return;
    if (opts[i] === answer) {
      b.classList.add('ok');
      if (!tried) score++;
      $('clscore').textContent = score;
      msgEl.textContent = EN ? 'Great! 🌟' : 'برافو! 🌟';
      for (var k = 0; k < optsEl.children.length; k++) optsEl.children[k].disabled = true;
      setTimeout(function () { q++; if (q >= N) finish(); else ask(); }, 900);
    } else {
      tried = true; b.classList.add('bad'); b.disabled = true;
      msgEl.textContent = EN ? 'Try again 💪' : 'جرّب تاني 💪';
    }
  }
  function finish() {
    var st = score >= 9 ? 3 : (score >= 6 ? 2 : 1);
    $('clstars').textContent = new Array(st + 1).join('⭐');
    $('clwm').textContent = score;
    $('clwin').hidden = false;
    $('clagain').focus();
  }
  function start() {
    q = 0; score = 0; $('clscore').textContent = '0'; $('clwin').hidden = true; ask();
  }
  optsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.cl-opt'); if (b) choose(parseInt(b.getAttribute('data-i'), 10));
  });
  document.addEventListener('keydown', function (e) {
    if (!$('clwin').hidden) return;
    var k = e.key;
    if (k >= '1' && k <= '4') { choose(parseInt(k, 10) - 1); return; }
    var cs = Array.prototype.slice.call(optsEl.children), cur = cs.indexOf(document.activeElement);
    if (cur < 0) return;
    var d = k === 'ArrowRight' ? 1 : (k === 'ArrowLeft' ? -1 : (k === 'ArrowDown' ? 2 : (k === 'ArrowUp' ? -2 : 0)));
    if (!d) return;
    e.preventDefault();
    var n = cur + d; if (n >= 0 && n < cs.length) cs[n].focus();
  });
  $('clmodes').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var all = this.querySelectorAll('button');
    for (var i = 0; i < all.length; i++) all[i].classList.remove('on');
    b.classList.add('on'); mode = b.getAttribute('data-m'); start();
  });
  $('clnew').addEventListener('click', start);
  $('clagain').addEventListener('click', start);
  start();
})();
