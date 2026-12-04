// Elaf Kids memory-match game. Touch, mouse and keyboard/remote (arrows + Enter).
(function () {
  var IMGS = [
    ['elaf', 'إيلاف'], ['bear', 'الدبدوب'], ['puppy', 'الكلب'], ['star', 'النجمة'],
    ['mom', 'ماما'], ['dad', 'بابا'], ['elafbunny', 'إيلاف والأرنب']
  ];
  var board = document.getElementById('mmboard');
  var movesEl = document.getElementById('mmmoves');
  var bestEl = document.getElementById('mmbest');
  var win = document.getElementById('mmwin');
  var pairs = 4, moves = 0, first = null, lock = false, matched = 0, cols = 4;

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function bestKey() { return 'ek-mm-best-' + pairs; }
  function loadBest() {
    var b = null;
    try { b = localStorage.getItem(bestKey()); } catch (e) {}
    bestEl.textContent = b || '-';
  }
  function start() {
    moves = 0; first = null; lock = false; matched = 0;
    movesEl.textContent = '0';
    win.hidden = true;
    loadBest();
    cols = pairs === 4 ? 4 : (pairs === 6 ? 4 : 4);
    var set = shuffle(IMGS.slice()).slice(0, pairs);
    var deck = shuffle(set.concat(set));
    board.innerHTML = '';
    board.className = 'mm-board c' + cols;
    deck.forEach(function (c, i) {
      var b = document.createElement('button');
      b.className = 'mm-card';
      b.setAttribute('data-k', c[0]);
      b.setAttribute('data-i', i);
      b.setAttribute('aria-label', 'كارت');
      b.innerHTML = '<span class="mm-in"><span class="mm-back">⭐</span><span class="mm-front"><img src="games/img/' + c[0] + '.jpg" alt=""></span></span>';
      board.appendChild(b);
    });
    var f = board.firstChild; if (f) f.setAttribute('tabindex', '0');
  }
  function flip(b) {
    if (lock || b.classList.contains('up') || b.classList.contains('done')) return;
    b.classList.add('up');
    if (!first) { first = b; return; }
    moves++; movesEl.textContent = moves;
    var a = first; first = null;
    if (a.getAttribute('data-k') === b.getAttribute('data-k')) {
      a.classList.add('done'); b.classList.add('done'); matched++;
      if (matched === pairs) setTimeout(finish, 600);
    } else {
      lock = true;
      setTimeout(function () { a.classList.remove('up'); b.classList.remove('up'); lock = false; }, 850);
    }
  }
  function finish() {
    var st = moves <= pairs + 2 ? 3 : (moves <= pairs * 2 ? 2 : 1);
    document.getElementById('mmstars').textContent = new Array(st + 1).join('⭐');
    document.getElementById('mmwm').textContent = moves;
    try {
      var b = parseInt(localStorage.getItem(bestKey()), 10);
      if (!b || moves < b) localStorage.setItem(bestKey(), moves);
    } catch (e) {}
    loadBest();
    win.hidden = false;
    var ag = document.getElementById('mmagain'); if (ag) ag.focus();
  }
  board.addEventListener('click', function (e) {
    var b = e.target.closest('.mm-card'); if (b) flip(b);
  });
  board.addEventListener('keydown', function (e) {
    var cards = Array.prototype.slice.call(board.children);
    var cur = cards.indexOf(document.activeElement);
    if (cur < 0) return;
    var rtl = document.dir === 'rtl' || document.documentElement.dir === 'rtl';
    var d = 0, k = e.key;
    if (k === 'ArrowRight') d = rtl ? -1 : 1;
    else if (k === 'ArrowLeft') d = rtl ? 1 : -1;
    else if (k === 'ArrowDown') d = cols;
    else if (k === 'ArrowUp') d = -cols;
    else return;
    e.preventDefault();
    var n = cur + d;
    if (n >= 0 && n < cards.length) cards[n].focus();
  });
  document.getElementById('mmlevels').addEventListener('click', function (e) {
    var b = e.target.closest('.mm-lv'); if (!b) return;
    var all = document.querySelectorAll('.mm-lv');
    for (var i = 0; i < all.length; i++) all[i].classList.remove('on');
    b.classList.add('on');
    pairs = parseInt(b.getAttribute('data-n'), 10);
    start();
  });
  document.getElementById('mmnew').addEventListener('click', start);
  document.getElementById('mmagain').addEventListener('click', start);
  start();
})();
