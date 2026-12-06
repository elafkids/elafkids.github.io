// Elaf Kids hands-free voice playback.
// The child talks (Egyptian / MSA Arabic or English); the best matching video opens and plays by itself.
(function () {
  if (window.__ekVoiceLoaded) return;
  window.__ekVoiceLoaded = true;
  if (typeof VIDEOS === 'undefined') return;

  var NAT = window.ElafNative && window.ElafNative.startLoop ? window.ElafNative : null;
  var NAT_ANY = window.ElafNative && window.ElafNative.startVoice ? window.ElafNative : null;
  var NAT_OLD = !NAT && window.ElafNative && window.ElafNative.startVoice ? window.ElafNative : null;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!NAT_ANY && !SR) return;

  var LS = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var enabled = true;  // tap-to-talk only: nothing starts until the mic button is tapped
  var oneShotTries = 0;
  var listening = false, paused = false, acted = false, busy = false;
  var rec = null, langIdx = 0, errs = 0, stableT = null, restartT = null;
  var LANGS = ['ar-EG', 'en-US', 'ar-SA'];

  // ---------- text normalisation + matching ----------
  function norm(s) {
    s = String(s || '').toLowerCase();
    s = s.replace(/[\u064B-\u065F\u0670\u0640]/g, '');
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '');
    s = s.replace(/[^a-z0-9\u0621-\u064A\s]/g, ' ');
    return s.replace(/\s+/g, ' ').trim();
  }
  function fold(t) {
    t = t.replace(/^(وال|بال|فال|كال|لل|ال)(?=.{2})/, '');
    t = t.replace(/[ثص]/g, 'س').replace(/[ذظ]/g, 'ز').replace(/ض/g, 'د').replace(/ط/g, 'ت').replace(/ق/g, 'ك');
    t = t.replace(/(.)\1+/g, '$1');
    return t;
  }
  var STOP = {};
  ('شغل شغلي شغلنا شغلو شغلولي شغلهالي عايز عايزه عاوز عاوزه عاوزين عايزين نفسي ممكن لو سمحت سمحتي يا ماما بابا ' +
   'حدوته حدوتة قصه قصص فيديو فيديوهات فيلم اغنيه اغاني كرتون هات هاتلي لي ليا لينا ده دي دا اللي الي ' +
   'افتح افتحلي خليني اشوف عايز اشوف ورينا وريني شوف تشغيل في من على علي عن مع ايه ايلاف كيدز ' +
   'مره تاني بتاع بتاعه بتاعت يلا طيب اه لا بقي بقى هو هي ' +
   'play watch show put open want please can you i me the a an to of some story video song cartoon movie episode let lets let\'s my').split(' ').forEach(function (w) { STOP[fold(norm(w))] = 1; STOP[norm(w)] = 1; });

  // English words kids may say -> Arabic catalog words
  var EN = {
    rabbit: 'ارنب', bunny: 'ارنب', lion: 'اسد', mouse: 'فار', cat: 'قطه', kitten: 'قطه', dog: 'كلب', bear: 'دب', teddy: 'دبدوب',
    elephant: 'فيل', monkey: 'قرد', fish: 'سمكه', sea: 'بحر', ocean: 'بحر', underwater: 'بحر', moon: 'قمر', space: 'فضاء', forest: 'غابه',
    jungle: 'غابه', star: 'نجمه', train: 'قطار', house: 'بيت', home: 'بيت', butterfly: 'فراشه', sleep: 'نوم', bedtime: 'نوم', night: 'نوم',
    songs: 'اغنيه', colors: 'الوان', colours: 'الوان', color: 'الوان', teeth: 'اسنان', brush: 'فرشه', honesty: 'صدق', truth: 'صدق',
    honest: 'صدق', sharing: 'مشاركه', share: 'مشاركه', friends: 'صحبتها', friend: 'صحبتها', elaf: 'ايلاف', ilaf: 'ايلاف', eilaf: 'ايلاف', elaaf: 'ايلاف',
    noah: 'نوح', moses: 'موسي', musa: 'موسي', joseph: 'يوسف', yusuf: 'يوسف', abraham: 'ابراهيم', ibrahim: 'ابراهيم', solomon: 'سليمان',
    sulayman: 'سليمان', david: 'داود', dawud: 'داود', jesus: 'عيسي', isa: 'عيسي', jonah: 'يونس', yunus: 'يونس', adam: 'ادم', idris: 'ادريس',
    salih: 'صالح', saleh: 'صالح', lot: 'لوط', lut: 'لوط', ismail: 'اسماعيل', ishmael: 'اسماعيل', isaac: 'اسحاق', jacob: 'يعقوب', yaqub: 'يعقوب',
    job: 'ايوب', ayyub: 'ايوب', shuaib: 'شعيب', shuayb: 'شعيب', aaron: 'هارون', harun: 'هارون', prophet: 'انبياء', prophets: 'انبياء',
    quran: 'قران', alphabet: 'حروف', letters: 'حروف', english: 'انجليزيه', draw: 'رسم', drawing: 'رسم', paint: 'رسم', biscuit: 'بسكوته', cookie: 'بسكوته',
    glass: 'كوبايه', cup: 'كوبايه', candy: 'حلويات', sweets: 'حلويات', party: 'حفله', adventure: 'مغامرات', adventures: 'مغامرات', treasure: 'كنز',
    animals: 'حيوانات', animal: 'حيوانات', cartoon: 'كارتون', clean: 'ترتيب', cleanup: 'ترتيب', tidy: 'ترتيب', flower: 'زهره', car: 'عربيه', bird: 'عصفور',
    sun: 'شمس', rain: 'مطر', baby: 'بيبي', princess: 'اميره', king: 'ملك', hunger: 'جوع', dark: 'ضلمه', afraid: 'خوف', scared: 'خوف'
  };
  // extra spoken aliases per video id (folded matching is applied on top)
  var ALIAS = {
    rabbit: 'ارنب ارنوب bunny rabbit الارنب اللي مش بيسمع الكلام',
    'song-bunny': 'ارنوبه ارنب bunny rabbit song',
    'sleep-teddy': 'دبدوب teddy bear sleep',
    'ani-lion': 'اسد lion',
    'adv-sea': 'بحر سمك sea ocean fish',
    'adv-space': 'قمر فضاء space moon',
    'adv-forest': 'غابه jungle forest treasure',
    'song-colors': 'الوان colors colours',
    'song-cleanup': 'ترتيب cleanup tidy',
    'alphabet-az': 'abc alphabet a b c english letters حروف',
    'draw-cat': 'قطه cat draw',
    'draw-butterfly': 'فراشه butterfly draw'
  };

  var idx = null, idxLen = -1, df = {};
  function toks(s) {
    var o = [], a = norm(s).split(' ');
    for (var i = 0; i < a.length; i++) { if (a[i].length > 1) o.push(fold(a[i])); }
    return o;
  }
  function build() {
    if (idx && idxLen === VIDEOS.length) return;
    idx = []; df = {}; idxLen = VIDEOS.length;
    VIDEOS.forEach(function (v) {
      if (!v || !v.id || String(v.id).indexOf('cc-') === 0) return;
      var w = {};
      function add(list, wt) { list.forEach(function (t) { if (STOP[t]) return; if (!w[t] || w[t] < wt) w[t] = wt; }); }
      add(toks(v.title), 1);
      add(toks(ALIAS[v.id] || ''), 1);
      add(toks(v.cat), 0.55);
      add(toks(v.desc), 0.5);
      var keys = Object.keys(w);
      keys.forEach(function (t) { df[t] = (df[t] || 0) + 1; });
      idx.push({ v: v, w: w, k: keys });
    });
  }
  function lev(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) d[i] = [i];
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function sim(q, t) {
    if (q === t) return 1;
    if (q.length < 3 || t.length < 3) return 0;
    if (q.length >= 4 && t.length >= 4 && (t.indexOf(q) === 0 || q.indexOf(t) === 0)) return 0.88;
    var s = 1 - lev(q, t) / Math.max(q.length, t.length);
    return s >= 0.7 ? s : 0;
  }
  function qtokens(text) {
    var out = [], a = norm(text).split(' ');
    for (var i = 0; i < a.length; i++) {
      var t = a[i];
      if (!t) continue;
      if (EN[t]) t = EN[t];
      else if (/s$/.test(t) && EN[t.slice(0, -1)]) t = EN[t.slice(0, -1)];
      t = fold(t);
      if (t.length < 2 || STOP[t] || STOP[a[i]]) continue;
      out.push(t);
    }
    return out;
  }
  // returns {best, score, ranked[], tokens}
  function match(texts) {
    build();
    var bestAll = null, rankedAll = [];
    for (var ti = 0; ti < texts.length; ti++) {
      var q = qtokens(texts[ti]);
      if (!q.length) continue;
      var nt = norm(texts[ti]), wantStory = /حدوت|قص[هص]|story|tale/.test(nt), wantSong = /اغني|اغاني|song|sing/.test(nt);
      var N = idx.length, tot = 0, wts = [];
      q.forEach(function (t) { var d = df[t] || 0; var w = Math.log(1 + N / (1 + d)); wts.push(w); tot += w; });
      var ranked = idx.map(function (it) {
        var sc = 0;
        for (var i = 0; i < q.length; i++) {
          var b = 0;
          if (it.w[q[i]]) b = it.w[q[i]];
          else for (var k = 0; k < it.k.length; k++) { var s = sim(q[i], it.k[k]) * it.w[it.k[k]]; if (s > b) b = s; }
          sc += wts[i] * b;
        }
        var sco = sc / tot, cat = norm(it.v.cat);
        if (sco > 0.3) {
          if (wantStory && cat.indexOf('اغاني') < 0) sco += 0.06;
          if (wantSong && cat.indexOf('اغاني') >= 0) sco += 0.06;
        }
        return { v: it.v, score: sco, pub: it.v.published || '' };
      });
      ranked.sort(function (a, b) { return b.score - a.score || (a.pub < b.pub ? 1 : -1); });
      // earlier transcripts (recognizer's top choice) get a tiny bonus
      var top = ranked[0].score - ti * 0.02;
      if (!bestAll || top > bestAll.score) bestAll = { score: top, ranked: ranked, tokens: q, text: texts[ti] };
    }
    return bestAll;
  }
  function confident(m) {
    if (!m) return false;
    var s2 = m.ranked[1] ? m.ranked[1].score : 0;
    return m.score >= 0.62 && (m.score - s2 >= 0.04 || m.score >= 0.8 || !m.ranked[1] || m.ranked[0].v.published >= m.ranked[1].v.published);
  }

  // ---------- UI ----------
  var css = document.createElement('style');
  css.textContent =
    '.ek-mic{display:none!important}' +
    '#ekv-fab{position:fixed;left:14px;bottom:78px;z-index:9998;width:54px;height:54px;border-radius:50%;border:0;cursor:pointer;display:grid;place-items:center;' +
    'background:linear-gradient(135deg,#ff4f8b,#ff8a3d);color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.35);padding:0}' +
    '#ekv-fab svg{width:28px;height:28px;fill:#fff}' +
    '#ekv-fab.off{background:#777}#ekv-fab.on{animation:ekvp 1.3s infinite}' +
    '@keyframes ekvp{0%{box-shadow:0 0 0 0 rgba(255,79,139,.6)}100%{box-shadow:0 0 0 18px rgba(255,79,139,0)}}' +
    '#ekv-bub{position:fixed;left:76px;bottom:86px;z-index:9998;max-width:70vw;background:rgba(20,20,40,.92);color:#fff;border-radius:16px;padding:9px 14px;font:700 15px/1.4 Tajawal,system-ui,sans-serif;direction:rtl;display:none}' +
    '#ekv-sg{position:fixed;inset-inline:0;bottom:0;z-index:9999;background:rgba(15,15,35,.96);padding:14px 12px 18px;display:none;direction:rtl;color:#fff;text-align:center;font:700 16px Tajawal,system-ui,sans-serif}' +
    '#ekv-sg .r{display:flex;gap:10px;justify-content:center;margin-top:10px;overflow-x:auto}' +
    '#ekv-sg a{flex:0 0 auto;width:132px;color:#fff;text-decoration:none;font-size:13px}' +
    '#ekv-sg img{width:132px;height:74px;object-fit:cover;border-radius:10px;display:block;margin-bottom:4px}' +
    '#ekv-play{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.6);display:none;place-items:center;color:#fff;font:800 22px Tajawal,system-ui,sans-serif;direction:rtl}';
  document.head.appendChild(css);

  var fab = document.createElement('button');
  fab.id = 'ekv-fab'; fab.type = 'button'; fab.setAttribute('aria-label', 'تحكم بالصوت');
  fab.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11h-2z"/></svg>';
  var bub = document.createElement('div'); bub.id = 'ekv-bub';
  var sg = document.createElement('div'); sg.id = 'ekv-sg';
  function mount() { document.body.appendChild(fab); document.body.appendChild(bub); document.body.appendChild(sg); paintFab(); }
  function paintFab() { fab.className = !enabled ? 'off' : (listening ? 'on' : ''); }
  var bubT = null;
  function say(t, ms) {
    bub.textContent = t; bub.style.display = 'block';
    clearTimeout(bubT); bubT = setTimeout(function () { bub.style.display = 'none'; }, ms || 3500);
  }
  var hintShown = false;

  // ---------- speech out ----------
  function speak(t, done) {
    var finished = false;
    function fin() { if (finished) return; finished = true; done && done(); }
    try {
      if (NAT && NAT.speak) { NAT.speak(t); setTimeout(fin, 1300); return; }
      if (window.speechSynthesis) {
        var u = new SpeechSynthesisUtterance(t);
        u.lang = /[A-Za-z]{3}/.test(t) ? 'en-US' : 'ar-EG'; u.rate = 1.05; u.pitch = 1.15;
        u.onend = fin; u.onerror = fin;
        speechSynthesis.cancel(); speechSynthesis.speak(u);
        setTimeout(fin, 1600); return;
      }
    } catch (e) {}
    fin();
  }

  // ---------- actions ----------
  function playId(v, heard) {
    if (acted) return; acted = true; busy = true;
    pauseListen();
    var title = v.title || '';
    say('🎬 ' + title, 4000);
    var go = function () { location.href = 'watch.html?v=' + encodeURIComponent(v.id) + '&voice=1'; };
    var en = /[A-Za-z]{3}/.test(heard || '') && !/[\u0600-\u06FF]/.test(heard || '');
    speak(en ? 'Playing now' : 'جاري تشغيل ' + title.replace(/^(مغامرات|إيلاف|قصة)\s*/, 'قصة '), go);
  }
  function suggest(m) {
    if (acted) return; acted = true; busy = true;
    pauseListen();
    var list = [];
    if (m) m.ranked.forEach(function (r) { if (r.score >= 0.3 && list.length < 4) list.push(r.v); });
    if (!list.length) {
      var all = VIDEOS.filter(function (v) { return String(v.id).indexOf('cc-') !== 0; }).slice();
      all.sort(function () { return Math.random() - 0.5; });
      list = all.slice(0, 4);
    }
    sg.innerHTML = '<div>مش متأكدة سمعتك صح 🤔 تقصد إيه؟</div><div class="r">' + list.map(function (v) {
      return '<a href="watch.html?v=' + encodeURIComponent(v.id) + '&voice=1"><img src="' + (v.thumb || '') + '" alt="">' + String(v.title).replace(/</g, '&lt;') + '</a>';
    }).join('') + '</div>';
    sg.style.display = 'block';
    speak('مش متأكدة سمعتك صح، تقصد إيه؟', function () {});
    setTimeout(function () { sg.style.display = 'none'; acted = false; busy = false; }, 9000);
  }
  function handle(texts, final) {
    if (!texts.length || busy) return false;
    var m = match(texts);
    var heardTxt = texts[0];
    if (!m) { if (final) { say('قول اسم الحدوتة اللي عايزاها 🎤', 2500); } return false; }
    if (confident(m)) { playId(m.ranked[0].v, m.text); return true; }
    if (final) { say('سمعتك: ' + heardTxt, 2500); suggest(m); return true; }
    return false;
  }

  // ---------- listening ----------
  function pauseListen() {
    paused = true; clearTimeout(restartT); clearTimeout(stableT);
    if (NAT) { try { NAT.pauseLoop(); } catch (e) {} }
    else if (rec) { try { rec.abort(); } catch (e) {} }
    listening = false; paintFab();
  }
  function resumeListen() {
    if (!enabled) return;
    paused = false;
    if (NAT) { try { NAT.resumeLoop(); } catch (e) {} }
    else startWeb();
  }
  var localOK = {};
  try {
    if (SR && SR.available) LANGS.forEach(function (l) {
      SR.available({ langs: [l], processLocally: true }).then(function (r) { if (r === 'available') localOK[l] = true; }, function () {});
    });
  } catch (e) {}
  function startWeb() {
    if (!SR || !enabled || paused || rec && listening) return;
    try {
      rec = new SR();
      rec.lang = LANGS[langIdx % 2];
      rec.interimResults = true; rec.maxAlternatives = 5; rec.continuous = false;
      // privacy: keep audio on the device when the browser already has this language pack installed
      try { if (localOK[rec.lang]) rec.processLocally = true; } catch (e) {}
      var got = false;
      rec.onstart = function () { listening = true; acted = false; paintFab(); };
      rec.onresult = function (e) {
        var r = e.results[e.results.length - 1], alts = [];
        for (var i = 0; i < r.length; i++) alts.push(r[i].transcript);
        got = true; errs = 0;
        clearTimeout(stableT);
        say('🎤 ' + alts[0], 2500);
        if (r.isFinal) { handle(alts, true); return; }
        // act on a stable confident partial without waiting for the silence cutoff
        stableT = setTimeout(function () { handle(alts, false); }, 380);
      };
      rec.onerror = function (e) {
        errs++;
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
          paintFab();
          if (!hintShown) { hintShown = true; say('دوس على المايك 🎤 وسمح للمتصفح بالمايك عشان أسمعك', 6000); }
        }
        if (e.error === 'language-not-supported') langIdx++;
      };
      rec.onend = function () {
        listening = false; paintFab();
        if (!got && !acted && !paused && oneShotTries < 1 && errs === 0) { oneShotTries++; langIdx++; clearTimeout(restartT); restartT = setTimeout(startWeb, 150); return; }
        if (!got && !acted && !paused) say('مسمعتش حاجة.. دوس على المايك وجرّب تاني 🎤', 3000);
      };
      rec.start();
    } catch (e) { errs++; restartT = setTimeout(startWeb, 1000); }
  }
  function startAll() {
    if (!enabled) return;
    paused = false;
    if (NAT) { try { NAT.startLoop(); } catch (e) {} }
    else if (NAT_OLD) { /* old app: single listen per tap */ }
    else startWeb();
  }
  function stopAll() {
    paused = true; clearTimeout(restartT); clearTimeout(stableT);
    if (NAT) { try { NAT.stopLoop(); } catch (e) {} }
    else if (rec) { try { rec.abort(); } catch (e) {} }
    listening = false; paintFab();
  }

  fab.addEventListener('click', function () {
    if (listening) {
      paused = true;
      if (NAT_ANY) { try { NAT_ANY.stopVoice(); } catch (e) {} } else if (rec) { try { rec.abort(); } catch (e) {} }
      listening = false; paintFab(); return;
    }
    acted = false; busy = false; paused = false; errs = 0; oneShotTries = 0; langIdx = 0;
    if (NAT_ANY) { try { NAT_ANY.startVoice(); } catch (e) {} say('بسمعك 🎤 قول اسم الحدوتة', 2500); }
    else startWeb();
  });

  // native callbacks (app v1.2+ also v1.1 single-shot)
  window.ekVoice = {
    start: function () { listening = true; paintFab(); },
    text: function (t, final, alts) {
      var a = (alts && alts.length) ? alts : [t];
      say('🎤 ' + a[0], 2500);
      if (final) { handle(a, true); return; }
      clearTimeout(stableT);
      stableT = setTimeout(function () { handle(a, false); }, 380);
    },
    end: function () { listening = false; paintFab(); },
    err: function (c) {
      listening = false; paintFab();
      if (c === 'not-allowed') { say('محتاج تسمح للتطبيق بالمايك 🎤', 6000); }
      else if (c === 'unavailable') { say('التعرف على الصوت مش متاح على التليفون ده', 6000); }
    }
  };

  // ---------- watch page: make sure the chosen video starts by itself ----------
  function autoplayWatch() {
    if (!/[?&]voice=1/.test(location.search)) return;
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      var v = document.querySelector('video');
      if (v && v.readyState >= 1) {
        clearInterval(iv);
        if (!v.paused) return;
        var p = v.play();
        if (p && p.catch) p.catch(function () {
          v.muted = true;
          var p2 = v.play(); if (p2 && p2.catch) p2.catch(function () {});
          var bn = document.createElement('div'); bn.id = 'ekv-play'; bn.style.display = 'grid';
          bn.textContent = '🔊 دوس هنا عشان الصوت يشتغل';
          bn.addEventListener('click', function () { v.muted = false; v.play(); bn.remove(); });
          document.body.appendChild(bn);
        });
      } else if (tries > 60) clearInterval(iv);
    }, 250);
  }

  function init() {
    mount(); autoplayWatch();
  }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
