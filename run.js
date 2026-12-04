// Elaf Run: an original 3-lane endless runner. Swipe or arrows: left/right lanes, up/space jump, down slide.
(function () {
  var cv = document.getElementById('rncv'), ctx = cv.getContext('2d');
  var W = cv.width, H = cv.height, CX = W / 2, H0 = H * 0.3, GB = H * 0.86;
  var LANEW = W * 0.3, ZMAX = 60;
  var $ = function (id) { return document.getElementById(id); };
  var face = new Image(); face.src = 'games/img/elaf.jpg';
  var state = 'ready', t0 = 0, dist = 0, stars = 0, speed = 20, lane = 1, plane = 1;
  var jy = 0, vy = 0, slideT = 0, objs = [], nextGap = 0, runPhase = 0, best = 0, flash = 0;
  try { best = parseInt(localStorage.getItem('ek-run-best'), 10) || 0; } catch (e) {}
  $('rnbest').textContent = best;

  function sc(z) { return 1 / (1 + z / 6); }
  function yOf(s) { return H0 + (GB - H0) * s; }
  function xOf(l, s) { return CX + (l - 1) * LANEW * s; }

  function score() { return Math.floor(dist / 2) + stars * 5; }
  function reset() {
    dist = 0; stars = 0; speed = 20; lane = 1; plane = 1; jy = 0; vy = 0; slideT = 0; objs = []; nextGap = 10; flash = 0;
    $('rndist').textContent = '0'; $('rnstars').textContent = '0';
  }
  function spawn() {
    var r = Math.random(), ls = [0, 1, 2], i;
    function shuf() { for (i = ls.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = ls[i]; ls[i] = ls[j]; ls[j] = t; } }
    shuf();
    if (r < 0.28) { // blocks: 1 or 2 lanes, never all three
      var n = Math.random() < 0.5 ? 1 : 2;
      for (i = 0; i < n; i++) objs.push({ k: 'box', l: ls[i], z: ZMAX, c: i ? '#3ec1c9' : '#ff7eb6' });
      objs.push({ k: 'star', l: ls[2], z: ZMAX, ph: 0 }); objs.push({ k: 'star', l: ls[2], z: ZMAX + 3, ph: 1 }); objs.push({ k: 'star', l: ls[2], z: ZMAX + 6, ph: 2 });
    } else if (r < 0.5) { // low hurdles: jump
      var m = 1 + Math.floor(Math.random() * 3);
      for (i = 0; i < m; i++) objs.push({ k: 'hurdle', l: ls[i], z: ZMAX });
      objs.push({ k: 'star', l: ls[0], z: ZMAX, ph: 0, high: 1 });
    } else if (r < 0.72) { // overhead bars: slide
      var q = 1 + Math.floor(Math.random() * 3);
      for (i = 0; i < q; i++) objs.push({ k: 'bar', l: ls[i], z: ZMAX });
    } else { // star trail
      var L = ls[0];
      for (i = 0; i < 6; i++) objs.push({ k: 'star', l: L, z: ZMAX + i * 3, ph: i });
    }
    nextGap = Math.max(15, 24 - speed * 0.15) + Math.random() * 6;
  }
  function die() {
    state = 'over'; flash = 1;
    var s = score(), nb = false;
    if (s > best) { best = s; nb = true; try { localStorage.setItem('ek-run-best', best); } catch (e) {} }
    $('rnbest').textContent = best;
    $('rnovt').textContent = 'أوبس! 😅';
    var EN = localStorage.getItem('ek-lang') === 'en';
    $('rnovs').textContent = (EN ? 'Score: ' : 'النتيجة: ') + s + (nb ? (EN ? ' (new record! 🏆)' : ' (رقم قياسي جديد! 🏆)') : '');
    $('rnovs').setAttribute('data-n', s);
    $('rnovb').textContent = 'حاول تاني';
    $('rnov').hidden = false; $('rnovb').focus();
  }
  function begin() {
    reset(); state = 'play'; $('rnov').hidden = true; cv.focus();
  }
  function left() { if (state === 'play' && lane > 0) lane--; }
  function right() { if (state === 'play' && lane < 2) lane++; }
  function jump() { if (state === 'play' && jy <= 0.01 && slideT <= 0) { vy = 600; } else if (state === 'play' && slideT > 0 && jy <= 0.01) { slideT = 0; vy = 600; } }
  function slide() { if (state !== 'play') return; if (jy > 0.01) { vy = -900; } slideT = 0.65; }

  document.addEventListener('keydown', function (e) {
    var k = e.key;
    if (state === 'play') {
      if (k === 'ArrowLeft' || k === 'a' || k === 'A') { e.preventDefault(); left(); }
      else if (k === 'ArrowRight' || k === 'd' || k === 'D') { e.preventDefault(); right(); }
      else if (k === 'ArrowUp' || k === 'w' || k === 'W' || k === ' ') { e.preventDefault(); jump(); }
      else if (k === 'ArrowDown' || k === 's' || k === 'S') { e.preventDefault(); slide(); }
    }
  });
  var sx = 0, sy = 0, st = 0;
  cv.addEventListener('touchstart', function (e) { var t = e.changedTouches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); e.preventDefault(); }, { passive: false });
  cv.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false });
  cv.addEventListener('touchend', function (e) {
    e.preventDefault();
    var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) < 24 && Math.abs(dy) < 24) { jump(); return; }
    if (Math.abs(dx) > Math.abs(dy)) { if (dx > 0) right(); else left(); }
    else { if (dy < 0) jump(); else slide(); }
  }, { passive: false });
  // mouse swipe for desktop
  var md = false;
  cv.addEventListener('mousedown', function (e) { md = true; sx = e.clientX; sy = e.clientY; });
  window.addEventListener('mouseup', function (e) {
    if (!md) return; md = false;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) < 24 && Math.abs(dy) < 24) { jump(); return; }
    if (Math.abs(dx) > Math.abs(dy)) { if (dx > 0) right(); else left(); } else { if (dy < 0) jump(); else slide(); }
  });
  $('rnovb').addEventListener('click', begin);
  document.addEventListener('visibilitychange', function () { if (document.hidden && state === 'play') state = 'paused'; else if (!document.hidden && state === 'paused') { state = 'play'; last = 0; } });

  function update(dt) {
    speed = Math.min(46, 20 + dist / 120);
    dist += speed * dt;
    runPhase += dt * (8 + speed * 0.2);
    plane += (lane - plane) * Math.min(1, dt * 14);
    if (vy !== 0 || jy > 0) { vy -= 1700 * dt; jy += vy * dt; if (jy <= 0) { jy = 0; vy = 0; } }
    if (slideT > 0) slideT -= dt;
    nextGap -= speed * dt;
    if (nextGap <= 0) spawn();
    for (var i = objs.length - 1; i >= 0; i--) {
      var o = objs[i]; o.z -= speed * dt;
      if (o.z < -3) { objs.splice(i, 1); continue; }
      if (o.dead) continue;
      if (Math.abs(o.l - plane) < 0.55 && o.z > -0.9 && o.z < 0.9) {
        if (o.k === 'star') { o.dead = true; stars++; $('rnstars').textContent = stars; }
        else if (o.k === 'box') { die(); return; }
        else if (o.k === 'hurdle') { if (jy < 34) { die(); return; } }
        else if (o.k === 'bar') { if (slideT <= 0) { die(); return; } }
      }
    }
    $('rndist').textContent = score();
  }
  function tree(x, y, s, c) {
    ctx.fillStyle = '#8b5a2b'; ctx.fillRect(x - 5 * s, y - 60 * s, 10 * s, 60 * s);
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y - 75 * s, 30 * s, 0, 6.3); ctx.fill();
  }
  function drawBG() {
    var g = ctx.createLinearGradient(0, 0, 0, H0 + 20); g.addColorStop(0, '#9fd8ff'); g.addColorStop(1, '#fff2d9');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#ffe27a'; ctx.beginPath(); ctx.arc(W * 0.8, H0 * 0.55, 30, 0, 6.3); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    var cx0 = (dist * 0.3) % (W + 160);
    [[60, 50], [220, 35], [330, 70]].forEach(function (c) { var x = (c[0] - cx0 + W + 160) % (W + 160) - 80; ctx.beginPath(); ctx.arc(x, c[1], 20, 0, 6.3); ctx.arc(x + 22, c[1] + 5, 16, 0, 6.3); ctx.arc(x - 22, c[1] + 6, 14, 0, 6.3); ctx.fill(); });
    ctx.fillStyle = '#bde8a7'; ctx.fillRect(0, H0, W, H - H0);
    // road
    var sn = sc(ZMAX), sb = 1.35;
    ctx.fillStyle = '#b9a6e8';
    ctx.beginPath();
    ctx.moveTo(xOf(-0.5, sn), yOf(sn)); ctx.lineTo(xOf(2.5, sn), yOf(sn)); ctx.lineTo(xOf(2.5, sb), yOf(sb)); ctx.lineTo(xOf(-0.5, sb), yOf(sb)); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff';
    for (var l = 0; l < 2; l++) {
      var lx = l + 0.5;
      for (var z = -((dist) % 10); z < ZMAX; z += 10) {
        var z1 = Math.max(z, -1.5), z2 = z + 4; if (z2 < -1.5) continue;
        var s1 = sc(z1), s2 = sc(z2);
        ctx.beginPath();
        ctx.moveTo(xOf(lx, s1) - 3 * s1, yOf(s1)); ctx.lineTo(xOf(lx, s1) + 3 * s1, yOf(s1));
        ctx.lineTo(xOf(lx, s2) + 3 * s2, yOf(s2)); ctx.lineTo(xOf(lx, s2) - 3 * s2, yOf(s2)); ctx.fill();
      }
    }
    // scenery, far to near
    var cols = ['#4fc27a', '#ff9ec7', '#4fc27a', '#ffcf5a'];
    for (var i = 5; i >= 0; i--) {
      var zz = ((i * 10 - dist) % 60 + 60) % 60, s = sc(zz);
      tree(xOf(-0.95, s), yOf(s), s * 1.0, cols[i % 4]);
      tree(xOf(2.95, s), yOf(s), s * 1.0, cols[(i + 2) % 4]);
    }
  }
  function star(x, y, r, rot) {
    ctx.beginPath();
    for (var i = 0; i < 10; i++) { var a = rot + i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    ctx.closePath(); ctx.fill();
  }
  function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function drawObj(o) {
    var s = sc(o.z), x = xOf(o.l, s), y = yOf(s);
    if (o.k === 'box') {
      var w = W * 0.22 * s, h = W * 0.2 * s;
      ctx.fillStyle = o.c; rr(x - w / 2, y - h, w, h, 6 * s); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - w / 2 + 4 * s, y - h + 4 * s, w - 8 * s, h * 0.22);
      ctx.fillStyle = '#fff'; star(x, y - h * 0.5, w * 0.2, 0);
    } else if (o.k === 'hurdle') {
      var hw = W * 0.26 * s, hh = W * 0.07 * s;
      ctx.fillStyle = '#ff8a2b'; rr(x - hw / 2, y - hh * 1.4, hw, hh, 4 * s); ctx.fill();
      ctx.fillStyle = '#fff'; for (var i = 0; i < 4; i++) ctx.fillRect(x - hw / 2 + hw * (0.1 + i * 0.24), y - hh * 1.4, hw * 0.1, hh);
      ctx.fillStyle = '#7a4a1a'; ctx.fillRect(x - hw / 2 + 4 * s, y - hh * 0.4, 6 * s, hh * 0.4); ctx.fillRect(x + hw / 2 - 10 * s, y - hh * 0.4, 6 * s, hh * 0.4);
    } else if (o.k === 'bar') {
      var bw = W * 0.26 * s, top = W * 0.21 * s, bot = W * 0.115 * s;
      ctx.fillStyle = '#7c6ff0'; ctx.fillRect(x - bw / 2, y - top, 7 * s, top); ctx.fillRect(x + bw / 2 - 7 * s, y - top, 7 * s, top);
      ctx.fillStyle = '#ffc93c'; rr(x - bw / 2, y - top, bw, top - bot, 5 * s); ctx.fill();
      ctx.fillStyle = '#ef3b4f'; ctx.fillRect(x - bw * 0.3, y - top, bw * 0.12, top - bot); ctx.fillRect(x + bw * 0.18, y - top, bw * 0.12, top - bot);
    } else if (o.k === 'star' && !o.dead) {
      var r = W * 0.04 * s, hy = (o.high ? 0.19 : 0.08) * W * s + Math.sin(dist * 0.2 + (o.ph || 0)) * 3 * s;
      ctx.fillStyle = '#ffc93c'; star(x, y - hy, r, dist * 0.05);
      ctx.strokeStyle = '#ff9d00'; ctx.lineWidth = 1.5 * s; ctx.stroke();
    }
  }
  function drawPlayer() {
    var s = 1, x = xOf(plane, s), y = GB;
    var sl = slideT > 0 && jy <= 0.01;
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(x, y + 2, 26 - jy * 0.1, 8, 0, 0, 6.3); ctx.fill();
    var by = y - jy, bh = sl ? 34 : 56, sw = Math.sin(runPhase) * 12;
    if (!sl) {
      ctx.strokeStyle = '#7c6ff0'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x - 7, by - 16); ctx.lineTo(x - 7 + (jy > 0 ? -8 : sw), by); ctx.moveTo(x + 7, by - 16); ctx.lineTo(x + 7 + (jy > 0 ? 8 : -sw), by); ctx.stroke();
    }
    ctx.fillStyle = '#ff7eb6'; rr(x - 18, by - bh - (sl ? 4 : 10), 36, bh - (sl ? 4 : 6), 12); ctx.fill();
    ctx.fillStyle = '#fff'; star(x, by - bh * 0.5 - (sl ? 6 : 8), 7, 0);
    var hy = by - bh - (sl ? 18 : 34), hr = 26;
    ctx.save(); ctx.beginPath(); ctx.arc(x, hy, hr, 0, 6.3); ctx.closePath(); ctx.clip();
    if (face.complete && face.naturalWidth) ctx.drawImage(face, x - hr, hy - hr, hr * 2, hr * 2); else { ctx.fillStyle = '#ffd7b5'; ctx.fillRect(x - hr, hy - hr, hr * 2, hr * 2); }
    ctx.restore();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, hy, hr, 0, 6.3); ctx.stroke();
  }
  function draw() {
    drawBG();
    var sorted = objs.slice().sort(function (a, b) { return b.z - a.z; }), i;
    for (i = 0; i < sorted.length; i++) if (sorted[i].z > 0.9) drawObj(sorted[i]);
    drawPlayer();
    for (i = 0; i < sorted.length; i++) if (sorted[i].z <= 0.9) drawObj(sorted[i]);
    if (flash > 0) { ctx.fillStyle = 'rgba(255,255,255,' + flash * 0.6 + ')'; ctx.fillRect(0, 0, W, H); flash -= 0.05; }
  }
  var last = 0;
  function loop(ts) {
    if (!last) last = ts;
    var dt = Math.min(0.05, (ts - last) / 1000); last = ts;
    if (state === 'play') update(dt);
    else if (state === 'ready') { runPhase += dt * 6; dist += dt * 12; }
    draw();
    requestAnimationFrame(loop);
  }
  window.__rn = { step: function (dt) { if (state === 'play') update(dt); }, draw: draw, get lane() { return lane; }, get jy() { return jy; }, get state() { return state; }, begin: begin, left: left, right: right, jump: jump, slide: slide, get objs() { return objs; }, score: score };
  requestAnimationFrame(loop);
})();
