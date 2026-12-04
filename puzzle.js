// Elaf Kids sliding puzzle. Tap a tile next to the gap, or use arrow keys / remote.
(function () {
  var board = document.getElementById('pzboard');
  var movesEl = document.getElementById('pzmoves');
  var bestEl = document.getElementById('pzbest');
  var win = document.getElementById('pzwin');
  var n = 2, pic = 'doctor', moves = 0, tiles = [], blank = 0, done = false, peek = false;

  function key() { return 'ek-pz-best-' + n; }
  function loadBest() { var b = null; try { b = localStorage.getItem(key()); } catch (e) {} bestEl.textContent = b || '-'; }
  function pos(i) { return { r: Math.floor(i / n), c: i % n }; }
  function place(el, i) {
    var p = pos(i), s = 100 / n;
    el.style.left = (p.c * s) + '%';
    el.style.top = (p.r * s) + '%';
  }
  function adj(a, b) {
    var p = pos(a), q = pos(b);
    return Math.abs(p.r - q.r) + Math.abs(p.c - q.c) === 1;
  }
  function start() {
    moves = 0; done = false; movesEl.textContent = '0'; win.hidden = true; loadBest();
    peek = false; board.classList.remove('peek');
    var total = n * n; blank = total - 1;
    // arr[cell] = tile id (blank = total-1). Shuffle by legal moves only: always solvable.
    var arr = []; for (var i = 0; i < total; i++) arr.push(i);
    var last = -1, steps = n * n * 14;
    for (var k = 0; k < steps; k++) {
      var opts = [];
      for (var j = 0; j < total; j++) if (adj(j, blank) && j !== last) opts.push(j);
      var pick = opts[Math.floor(Math.random() * opts.length)];
      arr[blank] = arr[pick]; arr[pick] = total - 1; last = blank; blank = pick;
    }
    if (isSolved(arr)) { start(); return; }
    board.innerHTML = '';
    board.style.backgroundImage = '';
    tiles = [];
    for (var c = 0; c < total; c++) {
      var id = arr[c];
      if (id === total - 1) { tiles[c] = null; continue; }
      var b = document.createElement('button');
      b.className = 'pz-tile';
      b.setAttribute('data-id', id);
      b.setAttribute('aria-label', 'قطعة');
      var s = 100 / n, home = pos(id);
      b.style.width = s + '%'; b.style.height = s + '%';
      b.style.backgroundImage = 'url(games/img/pz-' + pic + '.jpg)';
      b.style.backgroundSize = (n * 100) + '% ' + (n * 100) + '%';
      b.style.backgroundPosition = (n > 1 ? home.c * 100 / (n - 1) : 0) + '% ' + (n > 1 ? home.r * 100 / (n - 1) : 0) + '%';
      place(b, c);
      board.appendChild(b);
      tiles[c] = b;
    }
    board.style.setProperty('--full', 'url(games/img/pz-' + pic + '.jpg)');
    var fe = document.getElementById('pzfull');
    if (!fe) { fe = document.createElement('div'); fe.id = 'pzfull'; fe.className = 'pz-full'; board.appendChild(fe); }
    fe.style.backgroundImage = 'url(games/img/pz-' + pic + '.jpg)';
  }
  function isSolved(arr) { for (var i = 0; i < arr.length; i++) if (arr[i] !== i) return false; return true; }
  function slide(cell) {
    if (done || !tiles[cell] || !adj(cell, blank)) return false;
    var t = tiles[cell];
    tiles[blank] = t; tiles[cell] = null;
    place(t, blank); blank = cell;
    moves++; movesEl.textContent = moves;
    var ok = true;
    for (var i = 0; i < tiles.length; i++) {
      if (i === tiles.length - 1) { if (tiles[i]) ok = false; }
      else if (!tiles[i] || parseInt(tiles[i].getAttribute('data-id'), 10) !== i) { ok = false; break; }
    }
    if (ok) finish();
    return true;
  }
  function finish() {
    done = true;
    board.classList.add('peek');
    var st = moves <= n * n * 6 ? 3 : (moves <= n * n * 14 ? 2 : 1);
    document.getElementById('pzstars').textContent = new Array(st + 1).join('⭐');
    document.getElementById('pzwm').textContent = moves;
    try { var b = parseInt(localStorage.getItem(key()), 10); if (!b || moves < b) localStorage.setItem(key(), moves); } catch (e) {}
    loadBest();
    setTimeout(function () { win.hidden = false; var ag = document.getElementById('pzagain'); if (ag) ag.focus(); }, 900);
  }
  board.addEventListener('click', function (e) {
    var t = e.target.closest('.pz-tile'); if (!t) return;
    slide(tiles.indexOf(t));
  });
  function arrow(e) {
    var k = e.key, d = null;
    // the arrow moves the tile in that direction into the gap
    if (k === 'ArrowLeft') d = { r: 0, c: 1 };
    else if (k === 'ArrowRight') d = { r: 0, c: -1 };
    else if (k === 'ArrowUp') d = { r: 1, c: 0 };
    else if (k === 'ArrowDown') d = { r: -1, c: 0 };
    else return;
    if (!win.hidden) return;
    e.preventDefault();
    var p = pos(blank), r = p.r + d.r, c = p.c + d.c;
    if (r < 0 || c < 0 || r >= n || c >= n) return;
    slide(r * n + c);
  }
  document.addEventListener('keydown', arrow);
  function sel(id, attr, cb) {
    document.getElementById(id).addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var all = this.querySelectorAll('button');
      for (var i = 0; i < all.length; i++) all[i].classList.remove('on');
      b.classList.add('on'); cb(b.getAttribute(attr)); start();
    });
  }
  sel('pzlevels', 'data-n', function (v) { n = parseInt(v, 10); });
  sel('pzpics', 'data-p', function (v) { pic = v; });
  document.getElementById('pznew').addEventListener('click', start);
  document.getElementById('pzagain').addEventListener('click', start);
  document.getElementById('pzpeek').addEventListener('click', function () {
    if (done) return; peek = !peek; board.classList.toggle('peek', peek);
  });
  start();
})();
