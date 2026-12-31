/* Elaf Kids — New Year celebration.
   Self-contained, no dependencies, no network. Shows only on Dec 31 and Jan 1
   (local time), then disappears on its own. Safe to leave deployed. */
(function () {
  try {
    var now = new Date(), m = now.getMonth(), d = now.getDate();
    var eve = (m === 11 && d === 31);
    var day = (m === 0 && d === 1);
    if (!eve && !day) return;

    var midnight = eve ? new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0)
                       : new Date(now.getFullYear(), 0, 1, 0, 0, 0);

    var reduced = false;
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

    var T = {
      ar: {
        pill: 'كل سنة وأنت طيب',
        left: 'فاضل',
        cardTitle: 'كل سنة وأنت طيب!',
        cardBody: 'سنة جديدة سعيدة عليك وعلى أهلك',
        cardBodyEve: 'فاضل شوية على السنة الجديدة.. كل سنة وأنت طيب',
        cardBtn: 'يلا نلعب',
        close: 'إغلاق'
      },
      en: {
        pill: 'Happy New Year',
        left: 'in',
        cardTitle: 'Happy New Year!',
        cardBody: 'Wishing you and your family a lovely year',
        cardBodyEve: 'The new year is almost here. Happy New Year!',
        cardBtn: "Let's play",
        close: 'Close'
      }
    };
    function t() { return document.documentElement.lang === 'en' ? T.en : T.ar; }

    var css = ''
      + '#ek-ny-pill{position:fixed;z-index:60;left:50%;transform:translateX(-50%);'
      + 'bottom:calc(var(--barnav-h,62px) + 40px);display:flex;align-items:center;gap:.45em;'
      + 'background:linear-gradient(135deg,#ff5d73,#ff8f6b);color:#fff;border:0;border-radius:999px;'
      + 'padding:.55em 1em .6em;font:800 clamp(13px,3.4vw,17px)/1.2 Cairo,Arial,sans-serif;'
      + 'box-shadow:0 8px 22px rgba(255,93,115,.42);cursor:pointer;max-width:calc(100vw - 24px)}'
      + '#ek-ny-pill .ny-emo{display:inline-flex;align-items:center;line-height:0}'
      + '#ek-ny-pill .ny-cd{font-weight:700;opacity:.92;font-variant-numeric:tabular-nums;direction:ltr}'
      + '#ek-ny-pill .ny-x{background:rgba(255,255,255,.22);border:0;color:#fff;border-radius:999px;'
      + 'width:1.5em;height:1.5em;font:700 1em/1 Arial,sans-serif;cursor:pointer;margin-inline-start:.15em}'
      + '#ek-ny-fx{position:fixed;inset:0;z-index:55;pointer-events:none}'
      + '#ek-ny-card{position:fixed;inset:0;z-index:61;display:flex;align-items:center;justify-content:center;'
      + 'background:rgba(19,23,51,.55);padding:20px}'
      + '#ek-ny-card .ny-box{background:#fff9f2;color:#641c48;border-radius:26px;padding:26px 22px 20px;'
      + 'max-width:340px;width:100%;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.35);'
      + 'font-family:Cairo,Arial,sans-serif}'
      + '#ek-ny-card .ny-big{font-size:2em;line-height:1.3;margin:0 0 .3em;display:flex;gap:.3em;align-items:center;justify-content:center;flex-wrap:wrap}'
      + '#ek-ny-card p{margin:0 0 1.1em;font-size:1em;line-height:1.5;opacity:.85}'
      + '#ek-ny-card button{background:#ff5d73;color:#fff;border:0;border-radius:999px;padding:.7em 1.6em;'
      + 'font:800 1em Cairo,Arial,sans-serif;cursor:pointer}'
      + '@media (prefers-reduced-motion: reduce){#ek-ny-fx{display:none}}';
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var COLORS = ['#ff5d73', '#ffd166', '#4ecdc4', '#a06bff', '#ff9f1c', '#ff8fab'];

    var cvs = null, ctx = null, parts = [], raf = 0, lastBurst = 0, stopAt = 0;
    function setupFx() {
      if (reduced) return;
      cvs = document.createElement('canvas');
      cvs.id = 'ek-ny-fx';
      cvs.setAttribute('aria-hidden', 'true');
      document.body.appendChild(cvs);
      ctx = cvs.getContext('2d');
      size();
      window.addEventListener('resize', size, { passive: true });
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
        else if (!raf) { lastBurst = 0; raf = requestAnimationFrame(loop); }
      });
      raf = requestAnimationFrame(loop);
    }
    function size() {
      var r = Math.min(window.devicePixelRatio || 1, 2);
      cvs.width = Math.floor(innerWidth * r);
      cvs.height = Math.floor(innerHeight * r);
      ctx.setTransform(r, 0, 0, r, 0, 0);
    }
    function burst(x, y, n) {
      if (!ctx) return;
      n = n || 34;
      for (var i = 0; i < n; i++) {
        var a = Math.random() * Math.PI * 2, sp = 1.6 + Math.random() * 4.2;
        parts.push({
          x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          life: 1, c: COLORS[(Math.random() * COLORS.length) | 0],
          r: 1.6 + Math.random() * 1.8
        });
      }
      if (parts.length > 520) parts.splice(0, parts.length - 520);
    }
    function loop(ts) {
      raf = requestAnimationFrame(loop);
      if (!stopAt) stopAt = ts + 1000 * 60 * 3;
      if (ts > stopAt && !parts.length) { cancelAnimationFrame(raf); raf = 0; return; }
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      if (ts - lastBurst > 2600 && ts < stopAt) {
        lastBurst = ts;
        burst(innerWidth * (0.16 + Math.random() * 0.68), innerHeight * (0.14 + Math.random() * 0.36));
      }
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.055; p.vx *= 0.992; p.vy *= 0.992;
        p.life -= 0.012;
        if (p.life <= 0 || p.y > innerHeight + 40) { parts.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    var pill, cdEl;
    function fmt(ms) {
      var s = Math.max(0, Math.floor(ms / 1000));
      var h = Math.floor(s / 3600), mn = Math.floor((s % 3600) / 60), sc = s % 60;
      return h > 0 ? h + ':' + ('0' + mn).slice(-2) + ':' + ('0' + sc).slice(-2)
                   : ('0' + mn).slice(-2) + ':' + ('0' + sc).slice(-2);
    }
    function paint() {
      var s = t();
      if (!pill) return;
      pill.querySelector('.ny-txt').textContent = s.pill;
      if (cdEl) {
        var ms = midnight - new Date();
        if (ms > 0) { cdEl.textContent = s.left + ' ' + fmt(ms); cdEl.hidden = false; }
        else { cdEl.hidden = true; }
      }
    }
    function buildPill() {
      pill = document.createElement('button');
      pill.id = 'ek-ny-pill';
      pill.type = 'button';
      pill.innerHTML = '<span class="ny-emo"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="width:1.15em;height:1.15em;vertical-align:-.18em"><path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8z"/><path d="M18.6 13.8l.85 2.45 2.45.85-2.45.85-.85 2.45-.85-2.45-2.45-.85 2.45-.85z"/><path d="M5.2 14.6l.66 1.9 1.9.66-1.9.66-.66 1.9-.66-1.9-1.9-.66 1.9-.66z"/></svg></span><span class="ny-txt"></span>'
        + '<span class="ny-cd"></span><span class="ny-x" role="button" tabindex="0">×</span>';
      cdEl = pill.querySelector('.ny-cd');
      pill.addEventListener('click', function (ev) {
        if (ev.target.classList.contains('ny-x')) {
          try { sessionStorage.setItem('ek-ny-off', '1'); } catch (e) {}
          pill.remove(); pill = null;
          if (cvs) { cvs.remove(); cvs = null; }
          if (raf) { cancelAnimationFrame(raf); raf = 0; }
          return;
        }
        burst(innerWidth / 2, innerHeight * 0.42, 46);
      });
      document.body.appendChild(pill);
      paint();
      setInterval(paint, 1000);
    }

    var shown = false;
    function greeting() {
      if (shown) return;
      shown = true;
      try { if (sessionStorage.getItem('ek-ny-greet') === '1') return; sessionStorage.setItem('ek-ny-greet', '1'); } catch (e) {}
      var s = t();
      var wrap = document.createElement('div');
      wrap.id = 'ek-ny-card';
      wrap.innerHTML = '<div class="ny-box"><div class="ny-big"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="width:1.15em;height:1.15em;vertical-align:-.18em"><path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8z"/><path d="M18.6 13.8l.85 2.45 2.45.85-2.45.85-.85 2.45-.85-2.45-2.45-.85 2.45-.85z"/><path d="M5.2 14.6l.66 1.9 1.9.66-1.9.66-.66 1.9-.66-1.9-1.9-.66 1.9-.66z"/></svg> ' + s.cardTitle + '</div>'
        + '<p>' + ((midnight - new Date()) > 0 ? s.cardBodyEve : s.cardBody) + '</p>'
        + '<button type="button">' + s.cardBtn + '</button></div>';
      wrap.querySelector('button').addEventListener('click', function () {
        wrap.remove();
        burst(innerWidth / 2, innerHeight * 0.4, 60);
      });
      document.body.appendChild(wrap);
      burst(innerWidth / 2, innerHeight * 0.34, 70);
    }

    function tickMidnight() {
      var ms = midnight - new Date();
      if (ms <= 0) { greeting(); return; }
      setTimeout(tickMidnight, Math.min(ms, 60000));
    }

    function start() {
      var off = false;
      try { off = sessionStorage.getItem('ek-ny-off') === '1'; } catch (e) {}
      if (off) return;
      setupFx();
      buildPill();
      try {
        new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
      } catch (e) {}
      if (eve) {
        if (midnight - new Date() <= 0) greeting();
        else { setTimeout(greeting, 1400); tickMidnight(); }
      } else {
        greeting();
      }
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  } catch (e) {}
})();
