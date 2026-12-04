// Elaf Kids drawing board. Touch / mouse / pen via pointer events; keyboard: arrows move, Enter toggles pen.
(function () {
  var COLORS = ['#222222', '#ef3b4f', '#ff8a2b', '#ffc93c', '#3cb868', '#3ec1c9', '#2f7de1', '#7c6ff0', '#ff7eb6', '#8b5a2b', '#9aa0a6', '#ffffff'];
  var SIZES = [4, 10, 20, 36];
  var cv = document.getElementById('dwcv'), ctx = cv.getContext('2d');
  var W = cv.width, H = cv.height;
  var color = COLORS[1], size = SIZES[1], eraser = false, down = false, last = null, hist = [];
  var kx = W / 2, ky = H / 2, kpen = false;
  function blank() { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); }
  function snap() { try { hist.push(ctx.getImageData(0, 0, W, H)); if (hist.length > 12) hist.shift(); } catch (e) {} }
  function pt(e) {
    var r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  }
  function line(a, b) {
    ctx.strokeStyle = eraser ? '#fff' : color; ctx.fillStyle = ctx.strokeStyle;
    ctx.lineWidth = size; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x + 0.01, b.y); ctx.stroke();
  }
  function dot(p) { ctx.fillStyle = eraser ? '#fff' : color; ctx.beginPath(); ctx.arc(p.x, p.y, size / 2, 0, 6.2832); ctx.fill(); }
  cv.addEventListener('pointerdown', function (e) {
    e.preventDefault(); snap(); down = true; last = pt(e); dot(last);
    try { cv.setPointerCapture(e.pointerId); } catch (x) {}
  });
  cv.addEventListener('pointermove', function (e) {
    if (!down) return; e.preventDefault();
    var p = pt(e); line(last, p); last = p;
  });
  function up() { down = false; last = null; }
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  // keyboard / remote
  cv.addEventListener('keydown', function (e) {
    var k = e.key, step = Math.max(8, size);
    if (k === 'Enter' || k === ' ') { e.preventDefault(); kpen = !kpen; if (kpen) { snap(); dot({ x: kx, y: ky }); } cv.classList.toggle('pen', kpen); return; }
    var dx = k === 'ArrowLeft' ? -step : (k === 'ArrowRight' ? step : 0), dy = k === 'ArrowUp' ? -step : (k === 'ArrowDown' ? step : 0);
    if (!dx && !dy) return;
    e.preventDefault();
    var nx = Math.max(0, Math.min(W, kx + dx)), ny = Math.max(0, Math.min(H, ky + dy));
    if (kpen) line({ x: kx, y: ky }, { x: nx, y: ny });
    kx = nx; ky = ny;
  });
  function mark(box, el) {
    var all = document.getElementById(box).querySelectorAll('button');
    for (var i = 0; i < all.length; i++) all[i].classList.remove('on');
    el.classList.add('on');
  }
  var pal = '';
  COLORS.forEach(function (c, i) { pal += '<button class="co-sw' + (i === 1 ? ' on' : '') + '" data-c="' + c + '" style="background:' + c + '" aria-label="' + c + '"></button>'; });
  document.getElementById('dwpal').innerHTML = pal;
  document.getElementById('dwpal').addEventListener('click', function (e) {
    var b = e.target.closest('.co-sw'); if (!b) return;
    mark('dwpal', b); color = b.getAttribute('data-c'); eraser = false;
    document.getElementById('dweraser').classList.remove('on');
  });
  var sz = '';
  SIZES.forEach(function (s, i) { sz += '<button class="dw-sz' + (i === 1 ? ' on' : '') + '" data-s="' + s + '" aria-label="' + s + '"><i style="width:' + Math.max(8, s * 0.7) + 'px;height:' + Math.max(8, s * 0.7) + 'px"></i></button>'; });
  document.getElementById('dwsizes').innerHTML = sz;
  document.getElementById('dwsizes').addEventListener('click', function (e) {
    var b = e.target.closest('.dw-sz'); if (!b) return;
    mark('dwsizes', b); size = parseInt(b.getAttribute('data-s'), 10);
  });
  document.getElementById('dweraser').addEventListener('click', function () {
    eraser = !eraser; this.classList.toggle('on', eraser);
  });
  document.getElementById('dwundo').addEventListener('click', function () {
    var h = hist.pop(); if (h) ctx.putImageData(h, 0, 0);
  });
  document.getElementById('dwclear').addEventListener('click', function () { snap(); blank(); });
  document.getElementById('dwsave').addEventListener('click', function () {
    var a = document.createElement('a'); a.download = 'elaf-drawing.png'; a.href = cv.toDataURL('image/png');
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  });
  blank();
})();
