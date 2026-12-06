// لف جوه الحرم المكي: stylized 3D tour of the Masjid al-Haram with Elaf as the guide.
(function () {
  var box = document.getElementById('tour3d');
  var TV = /Web0S|webOS|SMART-TV|SmartTV/i.test(navigator.userAgent);
  var hdr = document.querySelector('.ek-header');
  function layout() { var h = hdr ? hdr.offsetHeight : 58; box.style.top = h + 'px'; }
  layout();
  if (typeof THREE === 'undefined') { box.innerHTML = '<div class="tr-err">مقدرناش نحمل المجسم 3D على الجهاز ده 😔</div>'; return; }

  var renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: !TV, alpha: true }); }
  catch (e) { box.innerHTML = '<div class="tr-err">الجهاز ده مش بيدعم الرسم ثلاثي الأبعاد 😔</div>'; return; }
  renderer.setPixelRatio(TV ? 1 : Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x000000, 0);
  box.insertBefore(renderer.domElement, box.firstChild);
  var scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xfbe3c0, 260, 760);
  var camera = new THREE.PerspectiveCamera(50, 1, 0.5, 900);

  // ---------- light ----------
  scene.add(new THREE.HemisphereLight(0xfff4e0, 0xc9a977, 0.95));
  var sun = new THREE.DirectionalLight(0xffe2b0, 0.75); sun.position.set(-60, 90, 40); scene.add(sun);

  function mat(c) { return new THREE.MeshLambertMaterial({ color: c }); }
  function add(m, x, y, z, parent) { m.position.set(x, y, z); (parent || scene).add(m); return m; }

  // ---------- ground ----------
  var ground = add(new THREE.Mesh(new THREE.CircleGeometry(520, 48), mat(0xf0d9a4)), 0, -0.2, 0); ground.rotation.x = -Math.PI / 2;
  var plaza = add(new THREE.Mesh(new THREE.CircleGeometry(46, 64), mat(0xe9dcc3)), 0, 0, 0); plaza.rotation.x = -Math.PI / 2;
  var mataf = add(new THREE.Mesh(new THREE.CircleGeometry(36, 64), mat(0xfffaf0)), 0, 0.05, 0); mataf.rotation.x = -Math.PI / 2;
  for (var r = 12; r <= 34; r += 8) {
    var ring = add(new THREE.Mesh(new THREE.RingGeometry(r - 0.12, r + 0.12, 64), mat(0xe6d8bd)), 0, 0.08, 0); ring.rotation.x = -Math.PI / 2;
  }

  // ---------- Kaaba ----------
  var KW = 12, KH = 14, KD = 10;
  var kaaba = new THREE.Group(); scene.add(kaaba);
  add(new THREE.Mesh(new THREE.BoxGeometry(KW, KH, KD), mat(0x17171c)), 0, KH / 2, 0, kaaba);
  add(new THREE.Mesh(new THREE.BoxGeometry(KW + 0.25, 1.3, KD + 0.25), mat(0xd9ac3c)), 0, KH * 0.78, 0, kaaba);
  add(new THREE.Mesh(new THREE.BoxGeometry(KW + 0.3, 0.12, KD + 0.3), mat(0xf3d57a)), 0, KH * 0.78 + 0.75, 0, kaaba);
  add(new THREE.Mesh(new THREE.BoxGeometry(KW + 0.3, 0.12, KD + 0.3), mat(0xf3d57a)), 0, KH * 0.78 - 0.75, 0, kaaba);
  add(new THREE.Mesh(new THREE.BoxGeometry(KW + 0.2, 0.5, KD + 0.2), mat(0x2a2a31)), 0, 0.25, 0, kaaba);
  // door (east wall, nearer the Black Stone corner)
  add(new THREE.Mesh(new THREE.BoxGeometry(0.4, 5.2, 2.8), mat(0xe2b94a)), KW / 2 + 0.1, 4.6, 1.2, kaaba);
  add(new THREE.Mesh(new THREE.BoxGeometry(0.2, 4.4, 2.0), mat(0xb98a25)), KW / 2 + 0.28, 4.6, 1.2, kaaba);
  // Black Stone: silver ring + dark stone on the south-east corner
  var ring2 = add(new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.16, 8, 20), mat(0xd7d7dd)), KW / 2 + 0.05, 1.7, KD / 2 + 0.05, kaaba);
  ring2.rotation.y = Math.PI / 4;
  var stone = add(new THREE.Mesh(new THREE.SphereGeometry(0.62, 12, 10), mat(0x111111)), KW / 2 + 0.08, 1.7, KD / 2 + 0.08, kaaba);
  stone.scale.set(1, 1, 0.5); stone.rotation.y = Math.PI / 4;
  // Hateem (low half-circle wall on the north side)
  var hat = add(new THREE.Mesh(new THREE.CylinderGeometry(7.5, 7.5, 2.4, 28, 1, true, Math.PI / 2, Math.PI), mat(0xfdf8ec)), 0, 1.2, -KD / 2, kaaba);
  hat.material.side = THREE.DoubleSide;
  var hatTop = add(new THREE.Mesh(new THREE.TorusGeometry(7.5, 0.28, 6, 28, Math.PI), mat(0xe9d8ad)), 0, 2.4, -KD / 2, kaaba);
  hatTop.rotation.x = -Math.PI / 2;

  // ---------- Maqam Ibrahim ----------
  var maqam = new THREE.Group(); maqam.position.set(19, 0, -3); scene.add(maqam);
  add(new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.7, 2.6), mat(0xd9ac3c)), 0, 0.35, 0, maqam);
  add(new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.6, 2.0), new THREE.MeshLambertMaterial({ color: 0xbfe6f5, transparent: true, opacity: 0.7 })), 0, 1.5, 0, maqam);
  add(new THREE.Mesh(new THREE.ConeGeometry(1.7, 1.3, 4), mat(0xe2b94a)), 0, 3.0, 0, maqam).rotation.y = Math.PI / 4;
  add(new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), mat(0x8a5a2b)), 0, 1.2, 0, maqam);

  // ---------- Zamzam ----------
  var zam = new THREE.Group(); zam.position.set(25, 0, 19); scene.add(zam);
  add(new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 1.1, 20), mat(0xf6efe0)), 0, 0.55, 0, zam);
  add(new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.2, 20), mat(0x4ec0e8)), 0, 1.15, 0, zam);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.2, 8), mat(0xd9ac3c)), 0, 2.1, 0, zam);
  add(new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), mat(0x4ec0e8)), 0, 3.3, 0, zam);

  // ---------- mosque ring ----------
  var wallM = mat(0xf2e4c4), colM = mat(0xf8efd8), goldM = mat(0xe2b94a);
  var outer = add(new THREE.Mesh(new THREE.CylinderGeometry(50, 50, 18, 64, 1, true), wallM), 0, 9, 0);
  outer.material.side = THREE.DoubleSide;
  var roof = add(new THREE.Mesh(new THREE.RingGeometry(41, 50.3, 64), mat(0xe9d6ad)), 0, 18, 0); roof.rotation.x = -Math.PI / 2; roof.material.side = THREE.DoubleSide;
  var roofEdge = add(new THREE.Mesh(new THREE.TorusGeometry(41.2, 0.5, 6, 64), goldM), 0, 17.6, 0); roofEdge.rotation.x = Math.PI / 2;
  var colGeo = new THREE.CylinderGeometry(0.7, 0.8, 17, 10), capGeo = new THREE.BoxGeometry(2, 0.7, 2);
  for (var i = 0; i < 72; i++) {
    var a = i / 72 * Math.PI * 2, cx = Math.sin(a) * 41, cz = Math.cos(a) * 41;
    add(new THREE.Mesh(colGeo, colM), cx, 8.5, cz);
    var cap = add(new THREE.Mesh(capGeo, goldM), cx, 17.2, cz); cap.rotation.y = a;
    // little arch (half torus) between neighbours
    var a2 = (i + 0.5) / 72 * Math.PI * 2;
    var arch = add(new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.28, 6, 10, Math.PI), goldM), Math.sin(a2) * 41, 15.2, Math.cos(a2) * 41);
    arch.rotation.y = a2 + Math.PI / 2;
  }
  for (var d = 0; d < 3; d++) {
    var da = d * 2.1 + 0.6;
    add(new THREE.Mesh(new THREE.SphereGeometry(5, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x7fc4b0)), Math.sin(da) * 46, 18, Math.cos(da) * 46);
  }

  // ---------- 9 minarets ----------
  var minarets = [];
  for (var m = 0; m < 9; m++) {
    var ang = m / 9 * Math.PI * 2 + 0.35, mx = Math.sin(ang) * 54, mz = Math.cos(ang) * 54;
    var g = new THREE.Group(); g.position.set(mx, 0, mz); scene.add(g);
    add(new THREE.Mesh(new THREE.CylinderGeometry(2.4, 3.4, 40, 12), mat(0xf6ead0)), 0, 20, 0, g);
    add(new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.4, 26, 12), mat(0xf6ead0)), 0, 53, 0, g);
    [30, 58].forEach(function (y) { add(new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 0.9, 12), goldM), 0, y, 0, g); });
    add(new THREE.Mesh(new THREE.ConeGeometry(2.1, 7, 12), mat(0x4aa58f)), 0, 69.5, 0, g);
    add(new THREE.Mesh(new THREE.SphereGeometry(0.7, 8, 6), goldM), 0, 73.6, 0, g);
    minarets.push({ x: mx, z: mz, a: ang });
  }

  // ---------- Safa and Marwa corridor ----------
  var cor = add(new THREE.Mesh(new THREE.PlaneGeometry(13, 100), mat(0xfff7e4)), 62, 0.06, -12); cor.rotation.x = -Math.PI / 2;
  var line = add(new THREE.Mesh(new THREE.PlaneGeometry(1.6, 100), mat(0x57c785)), 62, 0.09, -12); line.rotation.x = -Math.PI / 2;
  [55.5, 68.5].forEach(function (x) {
    add(new THREE.Mesh(new THREE.BoxGeometry(1, 9, 100), mat(0xf2e4c4)), x, 4.5, -12);
    for (var z = -58; z <= 34; z += 7.7) add(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 9.5, 8), goldM), x + (x < 60 ? 0.9 : -0.9), 4.7, z);
  });
  add(new THREE.Mesh(new THREE.BoxGeometry(14, 0.8, 100), mat(0xe9d6ad)), 62, 9.4, -12);
  function hill(x, z, col) {
    var h = add(new THREE.Mesh(new THREE.ConeGeometry(6.5, 7, 7), mat(col)), x, 3.2, z);
    h.scale.set(1, 1, 0.8);
    add(new THREE.Mesh(new THREE.DodecahedronGeometry(1.8), mat(0x9a7b52)), x + 3.2, 1, z + 1.6);
    add(new THREE.Mesh(new THREE.DodecahedronGeometry(1.3), mat(0x9a7b52)), x - 3, 0.8, z - 1.4);
  }
  hill(62, 38, 0xb88e5a); hill(62, -62, 0xb88e5a);
  function label(txt, w, h, col) {
    var c = document.createElement('canvas'); c.width = 512; c.height = 160;
    var x = c.getContext('2d');
    x.fillStyle = col; x.beginPath();
    if (x.roundRect) x.roundRect(8, 8, 496, 144, 40); else x.rect(8, 8, 496, 144);
    x.fill(); x.lineWidth = 8; x.strokeStyle = '#fff'; x.stroke();
    x.fillStyle = '#fff'; x.font = '800 86px Cairo, Tahoma, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl';
    x.fillText(txt, 256, 86);
    var t = new THREE.CanvasTexture(c);
    var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false }));
    s.scale.set(w, h, 1); return s;
  }
  add(label('الصفا', 14, 4.4, '#e0527a'), 62, 12.5, 38);
  add(label('المروة', 14, 4.4, '#e0527a'), 62, 12.5, -62);

  // ---------- far mountains + clouds ----------
  for (var k = 0; k < 22; k++) {
    var ka = k / 22 * Math.PI * 2 + (k % 3) * 0.1, kr = 330 + (k % 4) * 30, kh = 40 + (k * 37 % 50);
    add(new THREE.Mesh(new THREE.ConeGeometry(48, kh, 6), mat(k % 2 ? 0xc4a06a : 0xb58f58)), Math.sin(ka) * kr, kh / 2 - 1, Math.cos(ka) * kr);
  }
  var clouds = [];
  for (var q = 0; q < 9; q++) {
    var cg = new THREE.Group();
    for (var p = 0; p < 4; p++) { var sp = add(new THREE.Mesh(new THREE.SphereGeometry(7 + (p % 2) * 3, 10, 8), new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.92 })), p * 8 - 12, (p % 2) * 2, 0, cg); sp.scale.y = 0.7; }
    cg.position.set(Math.sin(q * 0.9) * 200, 110 + (q % 3) * 14, Math.cos(q * 1.7) * 200); scene.add(cg); clouds.push(cg);
  }

  // ---------- pilgrims circling the Kaaba (counter-clockwise) ----------
  var folks = [];
  var bodyGeo = new THREE.CylinderGeometry(0.42, 0.55, 1.5, 8), headGeo = new THREE.SphereGeometry(0.34, 8, 6);
  var skin = [0xf1c9a0, 0xc68642, 0x8d5524, 0xe0ac69], dress = [0xffffff, 0xffffff, 0xffffff, 0xffffff, 0xf4b6c8, 0xbfe3f5, 0x2b2b30];
  for (var f = 0; f < (TV ? 55 : 90); f++) {
    var fg = new THREE.Group();
    add(new THREE.Mesh(bodyGeo, mat(dress[f % dress.length])), 0, 0.75, 0, fg);
    add(new THREE.Mesh(headGeo, mat(skin[f % skin.length])), 0, 1.75, 0, fg);
    var rr = 12 + (f * 7 % 22) + (f % 3) * 0.4;
    var ph = f * 2.399;
    fg.userData = { r: rr, a: ph, s: 0.85 / Math.sqrt(rr) * 0.9 };
    scene.add(fg); folks.push(fg);
  }

  // ---------- stops ----------
  function ms(i) { return minarets[i]; }
  var STOPS = [
    { n: 'نظرة من فوق', e: '🕌', t: [0, 4, 0], d: 150, th: 0.75, ph: 0.82, mk: [0, 24, 0],
      x: 'بص من فوق! ده المسجد الحرام، أكبر مسجد في الدنيا. المسلمين بييجوا له من كل بلاد العالم، عشان يعبدوا ربنا.' },
    { n: 'الكعبة المشرفة', e: '🕋', t: [0, 7, 0], d: 40, th: 1.25, ph: 1.32, mk: [0, 17.5, 0],
      x: 'دي الكعبة المشرفة، بيت ربنا. بناها سيدنا إبراهيم وابنه سيدنا إسماعيل، عليهم السلام. وكل المسلمين بيتجهوا ناحيتها وهما بيصلّوا.' },
    { n: 'الحجر الأسود', e: '⚫', t: [6, 2, 5], d: 13, th: 0.8, ph: 1.4, mk: [6.4, 4.4, 5.4],
      x: 'ده الحجر الأسود. هنا بنبدأ الطواف. والنبي محمد، صلى الله عليه وسلم، باسه. ولو الزحمة كبيرة، بنشاور له بإيدينا من بعيد.' },
    { n: 'مقام إبراهيم', e: '👣', t: [19, 1.8, -3], d: 15, th: 1.1, ph: 1.3, mk: [19, 5.6, -3],
      x: 'ده مقام إبراهيم. هو الحجر اللي وقف عليه سيدنا إبراهيم وهو بيبني الكعبة. وفيه أثر رجليه. وبعد الطواف، بنصلّي ركعتين ورا المقام.' },
    { n: 'حِجر إسماعيل', e: '🌙', t: [0, 1.6, -12], d: 26, th: 3.1, ph: 1.28, mk: [0, 5, -12],
      x: 'ده الحِجر، حيطة على شكل نص دايرة جنب الكعبة. جزء منه كان من الكعبة نفسها. وإحنا بنطوف من بره، عشان نلف حوالين الكعبة كلها.' },
    { n: 'المطاف', e: '🔄', t: [0, 1, 0], d: 58, th: 2.3, ph: 1.12, mk: [26, 5, 14],
      x: 'شايف الناس بتلف حوالين الكعبة؟ ده اسمه الطواف. بنلف سبع مرات، عكس عقارب الساعة، وإحنا بنقول أذكار ودعاء.' },
    { n: 'بئر زمزم', e: '💧', t: [25, 1.5, 19], d: 17, th: 0.9, ph: 1.3, mk: [25, 6.5, 19],
      x: 'ده بئر زمزم. ربنا فجّر الميه دي لسيدنا إسماعيل وهو لسه رضيع، لما أمه السيدة هاجر كانت بتدور له على ميه. ولحد النهارده الناس بتشرب منها.' },
    { n: 'المنارات', e: '🗼', t: [ms(0).x, 28, ms(0).z], d: 95, th: ms(0).a + 0.0, ph: 1.3, mk: [ms(0).x, 78, ms(0).z],
      x: 'بص للأبراج الطويلة دي. دي المنارات، وفي المسجد الحرام تسع منارات. زمان كان المؤذن بيطلع فوقها ويأذن، عشان الناس تسمع وتيجي تصلّي.' },
    { n: 'جبل الصفا', e: '⛰️', t: [62, 3, 36], d: 36, th: 0.0, ph: 1.25, mk: [62, 17, 38],
      x: 'وصلنا للصفا! من هنا بيبدأ السعي. السيدة هاجر جريت بين الصفا والمروة سبع مرات وهي بتدور على ميه لابنها إسماعيل. والمسلمين بيمشوا نفس الطريق في العمرة والحج.' },
    { n: 'جبل المروة', e: '🏔️', t: [62, 3, -58], d: 40, th: 0.0, ph: 1.22, mk: [62, 17, -62],
      x: 'وده المروة، آخر الطريق. من الصفا للمروة شوط واحد، وبنمشي سبع أشواط، وبننتهي هنا. والأخضر اللي في الأرض علامة المكان اللي بنسرّع فيه شوية.' },
    { n: 'الختام', e: '🌟', t: [0, 4, 0], d: 150, th: 2.2, ph: 0.82, mk: null,
      x: 'برافو عليك! عرفت دلوقتي الكعبة والحجر الأسود والمقام وزمزم والصفا والمروة. وكل ما تفتكر المسجد الحرام، قول: اللهم ارزقنا زيارة بيتك الحرام. شكراً إنك لفيت معايا!' }
  ];

  // ---------- markers + Elaf billboard ----------
  function markerTex(txt) {
    var c = document.createElement('canvas'); c.width = c.height = 128; var x = c.getContext('2d');
    var g = x.createRadialGradient(64, 64, 8, 64, 64, 58); g.addColorStop(0, '#ffb86b'); g.addColorStop(1, '#ff4f8b');
    x.fillStyle = g; x.beginPath(); x.arc(64, 64, 56, 0, 7); x.fill();
    x.lineWidth = 8; x.strokeStyle = '#fff'; x.stroke();
    x.fillStyle = '#fff'; x.font = '800 62px Cairo, Tahoma, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 64, 70);
    return new THREE.CanvasTexture(c);
  }
  var markers = [];
  STOPS.forEach(function (s, i) {
    if (!s.mk) return;
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: markerTex(String(i + 1)), transparent: true, depthTest: false }));
    sp.position.set(s.mk[0], s.mk[1], s.mk[2]); sp.scale.set(3.6, 3.6, 1); sp.userData = { i: i, base: 3.6 };
    sp.renderOrder = 10; scene.add(sp); markers.push(sp);
  });
  var elaf = null;
  (function () {
    var img = new Image();
    img.onload = function () {
      var c = document.createElement('canvas'); c.width = c.height = 256; var x = c.getContext('2d');
      x.beginPath(); x.arc(128, 128, 120, 0, 7); x.closePath(); x.save(); x.clip();
      x.drawImage(img, 0, 0, 256, 256); x.restore();
      x.lineWidth = 10; x.strokeStyle = '#fff'; x.beginPath(); x.arc(128, 128, 120, 0, 7); x.stroke();
      elaf = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthTest: false }));
      elaf.scale.set(5, 5, 1); elaf.renderOrder = 11; scene.add(elaf); placeElaf();
    };
    img.src = 'thumbs/elaf-avatar.jpg';
  })();

  // ---------- camera ----------
  var cam = { tx: 0, ty: 4, tz: 0, d: 150, th: 0.75, ph: 0.82 };
  var tw = null, cur = -1;
  function applyCam() {
    var sp = Math.sin(cam.ph);
    camera.position.set(cam.tx + cam.d * sp * Math.sin(cam.th), cam.ty + cam.d * Math.cos(cam.ph), cam.tz + cam.d * sp * Math.cos(cam.th));
    camera.lookAt(cam.tx, cam.ty, cam.tz);
  }
  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function goStop(i, instant) {
    if (i < 0 || i >= STOPS.length) return;
    cur = i; var s = STOPS[i];
    var from = { tx: cam.tx, ty: cam.ty, tz: cam.tz, d: cam.d, th: cam.th, ph: cam.ph };
    var th = s.th; while (th - from.th > Math.PI) th -= Math.PI * 2; while (th - from.th < -Math.PI) th += Math.PI * 2;
    tw = { f: from, to: { tx: s.t[0], ty: s.t[1], tz: s.t[2], d: s.d, th: th, ph: s.ph }, t0: performance.now(), dur: instant ? 1 : 1800 };
    paintGuide(i); placeElaf();
  }
  function placeElaf() {
    if (!elaf || cur < 0) return;
    var s = STOPS[cur]; elaf.userData.x = s.t[0]; elaf.userData.z = s.t[2]; elaf.userData.y = s.t[1] + Math.max(5, s.d * 0.16);
  }

  // ---------- guide UI ----------
  var gEl = document.getElementById('trGuide'), gT = document.getElementById('trTitle'), gX = document.getElementById('trText'),
    chips = document.getElementById('trChips'), intro = document.getElementById('trIntro');
  chips.innerHTML = STOPS.map(function (s, i) { return '<button data-i="' + i + '">' + s.e + ' ' + s.n + '</button>'; }).join('');
  var voiceOn = true, au = null;
  function deviceSpeak(t) {
    try {
      if (window.ElafNative && ElafNative.speak) { ElafNative.speak(t); return; }
      if (window.speechSynthesis) {
        speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(t); u.lang = 'ar-EG'; u.rate = 0.95; u.pitch = 1.15; speechSynthesis.speak(u);
      }
    } catch (e) {}
  }
  function stopVoice() { try { if (au) { au.pause(); au.onerror = null; au = null; } if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} }
  // Pre-rendered Elaf voice (audio/tour/<id>.mp3); device speech only if the file is missing.
  function speak(t, id) {
    stopVoice();
    if (!voiceOn) return;
    try {
      var a = new Audio('audio/tour/' + id + '.mp3?v=1'); au = a;
      a.onerror = function () { if (au === a) { au = null; deviceSpeak(t); } };
      var p = a.play(); if (p && p.catch) p.catch(function (err) { if (au === a && err && err.name !== 'NotAllowedError') { au = null; deviceSpeak(t); } });
    } catch (e) { deviceSpeak(t); }
  }
  function paintGuide(i) {
    var s = STOPS[i];
    gT.textContent = s.e + ' ' + s.n; gX.textContent = s.x;
    gEl.classList.add('show');
    [].forEach.call(chips.children, function (b, k) { b.className = k === i ? 'on' : ''; if (k === i && b.scrollIntoView) { try { chips.scrollLeft = b.offsetLeft - chips.clientWidth / 2 + b.clientWidth / 2; } catch (e) {} } });
    document.getElementById('trPrev').style.visibility = i > 0 ? 'visible' : 'hidden';
    document.getElementById('trNext').textContent = i < STOPS.length - 1 ? 'التالي ▶' : 'من الأول ↺';
    speak(s.x, 'tour-' + i);
  }
  function next() { goStop(cur < STOPS.length - 1 ? cur + 1 : 0); }
  function prev() { goStop(Math.max(0, cur - 1)); }
  document.getElementById('trNext').addEventListener('click', next);
  document.getElementById('trPrev').addEventListener('click', prev);
  document.getElementById('trSay').addEventListener('click', function () {
    if (au && !au.paused || (window.speechSynthesis && speechSynthesis.speaking)) { stopVoice(); voiceOn = false; this.textContent = '🔇'; return; }
    voiceOn = true; this.textContent = '🔊'; if (cur >= 0) speak(STOPS[cur].x, 'tour-' + cur);
  });
  chips.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) goStop(+b.getAttribute('data-i')); });
  document.getElementById('trStart').addEventListener('click', function () {
    intro.style.display = 'none';
    var done = false;
    function go0() { if (done) return; done = true; goStop(0); }
    try {
      var a = new Audio('audio/tour/tour-intro.mp3?v=1'); au = a;
      a.onended = go0; a.onerror = go0;
      var p = a.play(); if (p && p.catch) p.catch(go0);
      setTimeout(go0, 9000);
    } catch (e) { go0(); }
  });

  // ---------- input: drag = look, pinch/wheel = zoom, joystick = walk ----------
  var el = renderer.domElement, ptrs = {}, np = 0, moved = 0, pinch0 = 0, d0 = 0;
  el.style.touchAction = 'none';
  function dist2() { var k = Object.keys(ptrs); if (k.length < 2) return 0; var a = ptrs[k[0]], b = ptrs[k[1]]; return Math.hypot(a.x - b.x, a.y - b.y); }
  el.addEventListener('pointerdown', function (e) {
    try { el.setPointerCapture(e.pointerId); } catch (x) {}
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; np = Object.keys(ptrs).length; moved = 0; tw = null;
    if (np === 2) { pinch0 = dist2(); d0 = cam.d; }
  });
  el.addEventListener('pointermove', function (e) {
    var p = ptrs[e.pointerId]; if (!p) return;
    var dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    if (np >= 2) { var nd = dist2(); if (pinch0) cam.d = Math.max(8, Math.min(220, d0 * pinch0 / nd)); }
    else { cam.th -= dx * 0.006; cam.ph = Math.max(0.3, Math.min(1.5, cam.ph - dy * 0.005)); }
  });
  function up(e) {
    var had = ptrs[e.pointerId]; delete ptrs[e.pointerId]; np = Object.keys(ptrs).length;
    if (had && moved < 8 && np === 0 && e.type === 'pointerup') tap(e);
  }
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', function (e) { e.preventDefault(); cam.d = Math.max(8, Math.min(220, cam.d * (1 + e.deltaY * 0.001))); tw = null; }, { passive: false });
  var ray = new THREE.Raycaster(), mv = new THREE.Vector2();
  function tap(e) {
    var r = el.getBoundingClientRect();
    mv.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mv, camera);
    var hit = ray.intersectObjects(markers, false);
    if (hit.length) goStop(hit[0].object.userData.i);
  }
  // joystick
  var joy = document.getElementById('trJoy'), knob = document.getElementById('trKnob'), jv = { x: 0, y: 0 }, jid = null;
  function jmove(e) {
    var r = joy.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var dx = (e.clientX - cx) / (r.width / 2), dy = (e.clientY - cy) / (r.height / 2), l = Math.hypot(dx, dy);
    if (l > 1) { dx /= l; dy /= l; }
    jv.x = dx; jv.y = dy; knob.style.transform = 'translate(' + dx * 34 + 'px,' + dy * 34 + 'px)'; tw = null;
  }
  joy.addEventListener('pointerdown', function (e) { jid = e.pointerId; try { joy.setPointerCapture(jid); } catch (x) {} jmove(e); e.stopPropagation(); });
  joy.addEventListener('pointermove', function (e) { if (e.pointerId === jid) jmove(e); });
  function jend(e) { if (e.pointerId !== jid) return; jid = null; jv.x = jv.y = 0; knob.style.transform = ''; }
  joy.addEventListener('pointerup', jend); joy.addEventListener('pointercancel', jend);
  // keyboard / TV remote
  var keys = {};
  document.addEventListener('keydown', function (e) {
    var k = e.keyCode;
    if (intro.style.display !== 'none' && (k === 13 || k === 32)) { document.getElementById('trStart').click(); e.preventDefault(); return; }
    if (k === 13 || k === 32) { next(); e.preventDefault(); return; }
    if (k === 8 || k === 461 || k === 27) { if (cur > 0) { prev(); e.preventDefault(); } return; }
    if (k >= 37 && k <= 40) { keys[k] = 1; tw = null; e.preventDefault(); }
  });
  document.addEventListener('keyup', function (e) { delete keys[e.keyCode]; });

  // ---------- loop ----------
  function resize() {
    layout();
    var w = box.clientWidth, h = box.clientHeight;
    renderer.setSize(w, h, false); renderer.domElement.style.width = w + 'px'; renderer.domElement.style.height = h + 'px';
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();
  var last = performance.now(), t0 = last;
  function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    // tween
    if (tw) {
      var p = Math.min(1, (now - tw.t0) / tw.dur), e2 = ease(p);
      ['tx', 'ty', 'tz', 'd', 'th', 'ph'].forEach(function (k) { cam[k] = tw.f[k] + (tw.to[k] - tw.f[k]) * e2; });
      if (p >= 1) tw = null;
    }
    // walking
    var mx = jv.x, mz = jv.y;
    if (keys[39]) cam.th -= dt * 1.4; if (keys[37]) cam.th += dt * 1.4;
    if (keys[38]) cam.d = Math.max(8, cam.d - dt * 40); if (keys[40]) cam.d = Math.min(220, cam.d + dt * 40);
    if (mx || mz) {
      var sp = 22 * dt * (cam.d > 60 ? 1.8 : 1), sn = Math.sin(cam.th), cs = Math.cos(cam.th);
      cam.tx += (mz * sn + mx * cs) * sp; cam.tz += (mz * cs - mx * sn) * sp;
      cam.tx = Math.max(-90, Math.min(95, cam.tx)); cam.tz = Math.max(-90, Math.min(70, cam.tz));
    }
    applyCam();
    var T = (now - t0) / 1000;
    for (var i = 0; i < folks.length; i++) {
      var u = folks[i].userData; u.a += u.s * dt * 1.0;   // increasing angle = counter-clockwise seen from above (x=sin, z=cos)
      folks[i].position.set(Math.sin(u.a) * u.r, Math.abs(Math.sin(T * 6 + i)) * 0.12, Math.cos(u.a) * u.r);
    }
    for (var c = 0; c < clouds.length; c++) { clouds[c].position.x += dt * 1.5; if (clouds[c].position.x > 260) clouds[c].position.x = -260; }
    for (var m = 0; m < markers.length; m++) { var sc = markers[m].userData.base * (1 + 0.12 * Math.sin(T * 3 + m)); markers[m].scale.set(sc, sc, 1); markers[m].material.opacity = (markers[m].userData.i === cur) ? 0.35 : 1; }
    if (elaf && elaf.userData.x !== undefined) {
      var ud = elaf.userData; elaf.position.x += (ud.x - elaf.position.x) * Math.min(1, dt * 3);
      elaf.position.z += (ud.z - elaf.position.z) * Math.min(1, dt * 3);
      elaf.position.y += (ud.y + Math.sin(T * 2.2) * 0.5 - elaf.position.y) * Math.min(1, dt * 3);
      var sz = Math.max(3.6, cam.d * 0.1); elaf.scale.set(sz, sz, 1);
    }
    renderer.render(scene, camera);
  }
  applyCam(); requestAnimationFrame(frame);
  var gm = /[?&]go=(\d+)/.exec(location.search); if (gm) { intro.style.display = 'none'; goStop(+gm[1], true); }
})();
