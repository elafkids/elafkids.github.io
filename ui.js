// Elaf Kids shared UI: storage helpers, theme toggle, collapsible sidebar
// Per-child data separation: each child has their own viewing data
function ekKidKey(base) {
  const kid = localStorage.getItem('ek-active-kid') || '_shared';
  return base + '-' + kid;
}

function ekLoad(base) {
  return JSON.parse(localStorage.getItem(ekKidKey(base)) || '{}');
}

const EK = {
  likes: ekLoad('ek-likes'),
  hist: (function(){ var h = ekLoad('ek-hist'); return Object.keys(h).length ? h : ekLoad('ek-history'); })(),
  pos: ekLoad('ek-pos'),
  viewed: ekLoad('ek-viewed'),
  later: ekLoad('ek-later'),
  pls: ekLoad('ek-pls'),
  plsNew(name) { const id = 'p' + Date.now().toString(36); this.pls[id] = { name, vids: [], ts: Date.now() }; this.save('pls'); return id; },
  plsToggle(pid, vid) { const p = this.pls[pid]; if (!p) return false; const i = p.vids.indexOf(vid); if (i >= 0) p.vids.splice(i, 1); else p.vids.push(vid); this.save('pls'); return i < 0; },
  save(k) { localStorage.setItem(ekKidKey('ek-' + k), JSON.stringify(this[k])); },
  vc: (function(){ try { return JSON.parse(localStorage.getItem('ek-vc') || '{}'); } catch (e) { return {}; } })(),
  base(id) {
    var h = 2166136261, i; for (i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    var pub = ''; try { (VIDEOS || []).forEach(function (x) { if (x.id === id) pub = x.published || ''; }); } catch (e) {}
    var n = pub >= '2026-12-07' ? 23 + h % 157 : 507 + h % 481;
    if (n % 10 === 0) n += 3;
    return n;
  },
  views(v) { return ((this.vc && this.vc[v.id]) || 0) + this.base(v.id); },
  vtxt(v) { const n = this.views(v); return n > 0 ? this.fmtViews(n) + ' مشاهدة' : 'جديد'; },
  paintViews() { document.querySelectorAll('.vw[data-v]').forEach(el => { const t = this.vtxt({ id: el.dataset.v }); if (el.textContent !== t) el.textContent = t; }); },
  loadViews() {
    if (typeof SUPA_URL === 'undefined') return;
    fetch(SUPA_URL + '/rest/v1/video_views?select=video_id,views', { headers: { apikey: SUPA_KEY } })
      .then(r => r.ok ? r.json() : []).then(rows => {
        rows.forEach(r => { this.vc[r.video_id] = +r.views; });
        try { localStorage.setItem('ek-vc', JSON.stringify(this.vc)); } catch (e) {}
        this.paintViews();
      }).catch(() => {});
  },
  bump(id) {
    if (typeof SUPA_URL === 'undefined') return;
    const k = 'ek-bump-' + id, last = +localStorage.getItem(k) || 0;
    if (Date.now() - last < 30 * 60 * 1000) return;
    localStorage.setItem(k, '' + Date.now());
    fetch(SUPA_URL + '/rest/v1/rpc/bump_view', { method: 'POST', headers: { apikey: SUPA_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_id: id }) })
      .then(r => r.ok ? r.json() : null).then(n => { if (n) { this.vc[id] = +n; try { localStorage.setItem('ek-vc', JSON.stringify(this.vc)); } catch (e) {} this.paintViews(); } }).catch(() => {});
  },
  fmtViews(n) { return n >= 1000 ? ((n / 1000).toFixed(1).replace(/\.0$/, '') + ' ألف') : ('' + n); },
  relDate(iso) {
    const d = (Date.now() - new Date(iso + 'T12:00:00')) / 864e5;
    if (d < 1) return 'منذ ساعات';
    if (d < 2) return 'منذ يوم';
    if (d < 3) return 'منذ يومين';
    if (d < 7) return 'منذ ' + Math.floor(d) + ' أيام';
    if (d < 14) return 'منذ أسبوع';
    if (d < 30) return 'منذ ' + Math.floor(d / 7) + ' أسابيع';
    return 'منذ ' + Math.floor(d / 30) + ' شهر';
  }
};


// Tap sounds for interactive elements - kid-friendly audio feedback
// iOS Safari / WKWebView: AudioContext starts SUSPENDED and must be
// resume()d inside a real user gesture, otherwise every note is silent.
const EK_SOUNDS = {
  ctx: null,
  enabled: localStorage.getItem('ek-sounds') !== 'off',

  init() {
    if (!this.ctx) {
      try {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) { /* audio not supported */ }
    }
    return this.ctx;
  },

  // Run fn(ctx) once the context is running; resumes inside the gesture.
  play(fn) {
    if (!this.enabled) return;
    const ctx = this.init();
    if (!ctx) return;
    if (ctx.state === 'running') {
      try { fn(ctx); } catch (e) {}
    } else {
      ctx.resume().then(() => {
        if (ctx.state === 'running') { try { fn(ctx); } catch (e) {} }
      }).catch(() => {});
    }
  },

  pop() {
    this.play((ctx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.setValueAtTime(800, ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.1);
      g.gain.setValueAtTime(0.3, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      o.start(); o.stop(ctx.currentTime + 0.15);
    });
  },

  ding() {
    this.play((ctx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.setValueAtTime(1200, ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.2);
      g.gain.setValueAtTime(0.2, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      o.start(); o.stop(ctx.currentTime + 0.25);
    });
  },

  whoosh() {
    this.play((ctx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.type = 'sine';
      o.frequency.setValueAtTime(300, ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.1);
      g.gain.setValueAtTime(0.15, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
      o.start(); o.stop(ctx.currentTime + 0.12);
    });
  },

  chime() {
    this.play((ctx) => {
      const notes = [523, 659, 784];
      notes.forEach((freq, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.08);
        g.gain.setValueAtTime(0.15, ctx.currentTime + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.08 + 0.2);
        o.start(ctx.currentTime + i * 0.08);
        o.stop(ctx.currentTime + i * 0.08 + 0.2);
      });
    });
  },

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem('ek-sounds', this.enabled ? 'on' : 'off');
    return this.enabled;
  }
};

// Init/resume on the earliest gesture events (pointerdown/touchstart fire
// before click on iOS, and resume() must happen inside a user gesture).
['pointerdown', 'touchstart', 'click'].forEach((ev) => {
  document.addEventListener(ev, function initAudio() {
    const c = EK_SOUNDS.init();
    if (c && c.state === 'suspended') c.resume().catch(() => {});
  }, { passive: true });
});

document.addEventListener('click', (e) => {
  if (Date.now() - ekWelcomeAt < 2500) return;
  const t = e.target.closest('a, button, .ek-card, .ek-nitem, .ek-sitem, .bn-item, .ek-pill, [role="button"]');
  if (!t) return;

  if (t.id === 'likebtn' || t.id === 'laterbtn' || t.classList.contains('liked')) {
    EK_SOUNDS.chime();
  } else if (t.classList.contains('ek-sitem') || t.classList.contains('bn-item')) {
    EK_SOUNDS.whoosh();
  } else if (t.tagName === 'A' && t.href) {
    EK_SOUNDS.whoosh();
  } else {
    EK_SOUNDS.pop();
  }
}, true);


// (Old tap-anywhere welcome voice removed; the big Elaf welcome is in welcome.js.)
let ekWelcomeAt = 0;


// ---- Share sheet: link + destination apps (WhatsApp, Facebook, Messenger, Telegram...) ----
const EK_SHARE = {
  open(vid, title) {
    const old = document.getElementById('ekshare'); if (old) old.remove();
    const url = location.origin + '/v/' + encodeURIComponent(vid) + '/'; // static share page with Open Graph video tags (Facebook does not run JS)
    const text = 'إيلاف كيدز: ' + (title || '');
    const u = encodeURIComponent(url), t = encodeURIComponent(text), ut = encodeURIComponent(text + ' ' + url);
    const apps = [
      ['واتساب', '#25D366', 'W', 'https://wa.me/?text=' + ut],
      ['فيسبوك', '#1877F2', 'f', 'https://www.facebook.com/sharer/sharer.php?u=' + u],
      ['ماسنجر', '#0084FF', 'M', 'fb-messenger://share/?link=' + u],
      ['تيليجرام', '#26A5E4', 'T', 'https://t.me/share/url?url=' + u + '&text=' + t],
      ['X', '#111', 'X', 'https://twitter.com/intent/tweet?url=' + u + '&text=' + t],
      ['رسالة SMS', '#34C759', 'S', 'sms:?&body=' + ut],
      ['إيميل', '#EA4335', '@', 'mailto:?subject=' + t + '&body=' + ut]
    ];
    const ov = document.createElement('div');
    ov.className = 'ek-sheet-ov'; ov.id = 'ekshare';
    ov.innerHTML = '<div class="ek-sheet"><div class="ek-sheet-h">شير الفيديو</div>' +
      '<div class="ek-shareapps">' + apps.map(a =>
        '<a class="ek-shareapp" href="' + a[3] + '" target="_blank" rel="noopener"><span class="ek-shareic" style="background:' + a[1] + '">' + a[2] + '</span><span>' + a[0] + '</span></a>'
      ).join('') + '</div>' +
      '<div class="ek-sharelink"><input id="ekshareurl" readonly value="' + url + '"><button class="ek-pill" id="ekcopy">نسخ الرابط</button></div>' +
      (navigator.share ? '<button class="ek-sheet-row" id="ekshmore"><span class="ic">📤</span><span>المزيد من التطبيقات</span></button>' : '') +
      '</div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', e => { if (e.target === ov) ov.remove(); });
    const inp = ov.querySelector('#ekshareurl');
    ov.querySelector('#ekcopy').addEventListener('click', function () {
      const done = () => { this.textContent = 'اتنسخ!'; setTimeout(() => { this.textContent = 'نسخ الرابط'; }, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done).catch(() => { inp.select(); document.execCommand('copy'); done(); });
      else { inp.select(); document.execCommand('copy'); done(); }
    });
    const more = ov.querySelector('#ekshmore');
    if (more) more.addEventListener('click', () => { navigator.share({ title: text, url }).catch(() => {}); });
  }
};

// Language system - Arabic default, English opt-in
const EK_I18N = {
  lang: localStorage.getItem('ek-lang') || 'ar',
  
  t: {
    ar: {
      home: 'الرئيسية',
      shorts: 'إيلاف شورتس',
      live: 'بث مباشر',
      channels: 'القنوات',
      parental: 'الرقابة الأبوية',
      account: 'حسابي',
      studio: 'الستوديو',
      favorites: 'المفضلة',
      history: 'السجل',
      watchLater: 'المشاهدة لاحقاً',
      playlists: 'قوائم التشغيل',
      categories: 'الأقسام',
      search: 'دوّر على حدوتة...',
      like: 'حبيتها',
      liked: 'في المفضلة',
      save: 'شوفها بعدين',
      saved: 'محفوظة',
      share: 'شير',
      speed: 'السرعة',
      quality: 'الجودة',
      autoplay: 'التشغيل التلقائي',
      backHome: '→ رجوع للرئيسية',
      moreStories: 'حكايات تانية',
      views: 'مشاهدة',
      ageGroup: 'الفئة العمرية',
      addToPlaylist: 'أضف لقايمة',
      newPlaylist: 'قايمة جديدة...',
      videoQuality: 'جودة الفيديو ⚙️',
      auto: 'تلقائي',
      moreOptions: 'خيارات إضافية ⋮',
      shareVideo: 'شير الفيديو',
      reportVideo: 'إبلاغ عن الفيديو',
      comments: 'التعليقات قريبًا! 💬',
      thankYou: 'شكرًا! هنراجع الفيديو ده. 🙏'
    },
    en: {
      home: 'Home',
      shorts: 'Shorts',
      live: 'Live',
      channels: 'Channels',
      parental: 'Parental Controls',
      account: 'My Account',
      studio: 'Studio',
      favorites: 'Favorites',
      history: 'History',
      watchLater: 'Watch Later',
      playlists: 'Playlists',
      categories: 'Categories',
      search: 'Search for a story...',
      like: 'Like',
      liked: 'Liked',
      save: 'Watch Later',
      saved: 'Saved',
      share: 'Share',
      speed: 'Speed',
      quality: 'Quality',
      autoplay: 'Autoplay',
      backHome: '→ Back to Home',
      moreStories: 'More Stories',
      views: 'views',
      ageGroup: 'Age Group',
      addToPlaylist: 'Add to Playlist',
      newPlaylist: 'New playlist...',
      videoQuality: 'Video Quality ⚙️',
      auto: 'Auto',
      moreOptions: 'More Options ⋮',
      shareVideo: 'Share Video',
      reportVideo: 'Report Video',
      comments: 'Comments coming soon! 💬',
      thankYou: 'Thank you! We will review this video. 🙏'
    }
  },
  
  get(key) {
    return this.t[this.lang][key] || this.t.ar[key] || key;
  },
  
  toggle() {
    this.lang = this.lang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('ek-lang', this.lang);
    location.reload();
  },
  
  isRTL() {
    return this.lang === 'ar';
  }
};

// Apply language on page load
document.documentElement.lang = EK_I18N.lang;
document.documentElement.dir = EK_I18N.isRTL() ? 'rtl' : 'ltr';

const EK_SVG = {
  home: '<svg viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>',
  shorts: '<svg viewBox="0 0 24 24"><path d="M17.77 10.32l-1.2-.5L18 9.06a3.74 3.74 0 0 0-3.5-6.62L6 6.94a3.74 3.74 0 0 0 .23 6.74l1.2.49L6 14.93a3.75 3.75 0 0 0 3.5 6.63l8.5-4.5a3.74 3.74 0 0 0-.23-6.74z"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5h-2v6l5.2 3.1 1-1.7-4.2-2.5z"/></svg>',
  tv: '<svg viewBox="0 0 24 24"><path d="M21 6h-7.6l3.3-3.3-1.4-1.4L12 4.6 8.7 1.3 7.3 2.7 10.6 6H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm0 14H3V8h18zM9 11v8l6-4z"/></svg>',
  moon: '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19"/></svg>'
};

(function () {
  // ---- theme toggle ----
  const tbtn = document.getElementById('themebtn');
  function paintTheme() {
    if (tbtn) tbtn.innerHTML = document.documentElement.dataset.theme === 'dark' ? EK_SVG.sun : EK_SVG.moon;
  }
  if (tbtn) {
    tbtn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('ek-theme', next);
      paintTheme();
    });
  }
  paintTheme();

  // ---- language toggle ----
  document.addEventListener('click', (e) => {
    const ls = e.target.closest('#eklangsitem');
    if (ls) { e.preventDefault(); EK_I18N.toggle(); }
  });
  const langBtn = document.getElementById('langbtn');
  if (langBtn) {
    langBtn.textContent = EK_I18N.lang === 'ar' ? 'EN' : 'عربي';
    langBtn.addEventListener('click', () => EK_I18N.toggle());
  }

  // ---- sidebar ----
  const page = document.body.dataset.page || '';
  const sitem = (href, svg, label, on) =>
    `<a class="ek-sitem${on ? ' on' : ''}" href="${href}">${svg}<span>${label}</span></a>`;
  const cats = CATS.filter(c => c !== 'الكل')
    .map(c => `<a class="ek-sitem" href="index.html?cat=${encodeURIComponent(c)}"><span class="si">${CAT_ICONS[c] || ''}</span><span>${c}</span></a>`).join('');
  document.body.insertAdjacentHTML('beforeend',
    '<div class="ek-scrim" id="ekscrim"></div>' +
    '<aside class="ek-side" id="ekside">' +
      sitem('index.html', EK_SVG.home, 'الرئيسية', page === 'index') +
      sitem('shorts.html', EK_SVG.shorts, 'إيلاف شورتس', page === 'shorts') +
      sitem('quiz.html', '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 17h-2v-2h2v2zm2.1-7.7l-.9.9c-.7.7-1.2 1.3-1.2 2.8h-2v-.5c0-1.1.5-2.1 1.2-2.8l1.2-1.3c.4-.3.6-.8.6-1.4 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.2 1.8-4 4-4s4 1.8 4 4c0 .9-.4 1.7-.9 2.3z"/></svg>', 'أجاوب 🧠', page === 'quiz') +
      sitem('ytshorts.html', '<svg viewBox="0 0 24 24" class="yt-ico"><rect x="1" y="4.5" width="22" height="15" rx="4.5" fill="#ff0000"/><path d="M10 8.7v6.6l5.6-3.3z" fill="#fff"/></svg>', 'يوتيوب شورتس', page === 'ytshorts') +
      sitem('ytseries.html', EK_SVG.tv, 'مسلسلات اليوتيوب', page === 'ytseries') +
      sitem('live.html', EK_SVG.tv, 'بث مباشر', page === 'live') +
      sitem('bedtime.html', '<svg viewBox="0 0 24 24"><path d="M9 2a10 10 0 1 0 13 13A8 8 0 0 1 9 2z"/></svg>', 'وقت النوم 🌙', page === 'bed') +
      sitem('quran.html', '<svg viewBox="0 0 24 24"><path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM8 4h4v7l-2-1.5L8 11z"/></svg>', 'قرآن كريم', page === 'quran') +
      sitem('tour.html', '<svg viewBox="0 0 24 24"><path d="M4 8l8-4 8 4v10l-8 4-8-4zm8-1.8L6.6 8.9 12 11.6l5.4-2.7z"/></svg>', 'لف جوه الحرم المكي 🕋', page === 'tour') +
      sitem('games.html', '<svg viewBox="0 0 24 24"><path d="M21 6H3a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm-10 7H9v2H7v-2H5v-2h2V9h2v2h2zm4.5 2a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-3a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg>', 'الألعاب 🎮', page === 'games') +
      sitem('explore-body/', '<svg viewBox="0 0 24 24"><path d="M12 12c-4-4-8-1-8 3 0 4 4 6 8 7 4-1 8-3 8-7 0-4-4-7-8-3z"/><circle cx="12" cy="5" r="3"/></svg>', 'استكشف جسمك', false) +
      sitem('index.html?view=series', '<svg viewBox="0 0 24 24"><path d="M4 6h16v2H4zm2-4h12v2H6zm14 8H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2zm-10 9v-6l5 3z"/></svg>', 'المسلسلات 🍿', false) +
      sitem('tv/', '<svg viewBox="0 0 24 24"><path d="M21 3H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5v2h8v-2h5a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 14H3V5h18z"/></svg>', 'وضع التلفزيون 📺', false) +
      sitem('index.html?view=channels', '<svg viewBox="0 0 24 24"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg>', 'القنوات 📺', false) +
      sitem('download/', '<svg viewBox="0 0 24 24"><path d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z"/></svg>', 'حمّل التطبيق 📱', page === 'download') +
      ((window.navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches))?'':'<a class="ek-sitem" href="#" data-gate="install"><svg viewBox="0 0 24 24"><path d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z"/></svg><span>ثبّت التطبيق 📲</span></a>') +
      sitem('parent.html', '<svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>', 'الرقابة الأبوية 🛡️', page === 'parent') +
      sitem('account.html', '<svg viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>', 'حسابي 👪', page === 'account') +
      sitem('studio.html', '<svg viewBox="0 0 24 24"><path d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11z"/></svg>', 'الستوديو 🎬', page === 'studio') +
      '<a class="ek-sitem" href="#" id="eklangsitem"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm7.9 9h-3a15.6 15.6 0 0 0-1.2-5.3A8 8 0 0 1 19.9 11zM12 4.1A13.7 13.7 0 0 1 13.9 11h-3.8A13.7 13.7 0 0 1 12 4.1zM8.3 5.7A15.6 15.6 0 0 0 7.1 11h-3a8 8 0 0 1 4.2-5.3zM4.1 13h3a15.6 15.6 0 0 0 1.2 5.3A8 8 0 0 1 4.1 13zM12 19.9A13.7 13.7 0 0 1 10.1 13h3.8A13.7 13.7 0 0 1 12 19.9zM15.7 18.3A15.6 15.6 0 0 0 16.9 13h3a8 8 0 0 1-4.2 5.3z"/></svg><span>' + (EK_I18N.lang === 'ar' ? 'اللغة: English 🌐' : 'Language: عربي 🌐') + '</span></a>' +
      '<div class="ek-sdiv"></div>' +
      sitem('index.html?view=favs', EK_SVG.heart, 'المفضلة', false) +
      sitem('index.html?view=history', EK_SVG.clock, 'السجل', false) +
      sitem('index.html?view=later', '<svg viewBox="0 0 24 24"><path d="M6 2h12a1 1 0 0 1 1 1v19l-7-4.5L5 22V3a1 1 0 0 1 1-1z"/></svg>', 'المشاهدة لاحقاً', false) +
      sitem('index.html?view=playlists', '<svg viewBox="0 0 24 24"><path d="M4 6h12v2H4zm0 4h12v2H4zm0 4h8v2H4zm12-1v6l5-3z"/></svg>', 'قوائم التشغيل', false) +
      '<div class="ek-sdiv"></div>' +
      '<div class="ek-side-h">الأقسام</div>' + cats +
    '</aside>');

  const burger = document.getElementById('burger');
  const scrim = document.getElementById('ekscrim');
  function setSB(open) {
    document.body.classList.toggle('sb-open', open);
    localStorage.setItem('ek-sb', open ? 'open' : 'closed');
  }
  if (burger) burger.addEventListener('click', () => setSB(!document.body.classList.contains('sb-open')));
  if (scrim) scrim.addEventListener('click', () => setSB(false));

  // default: open on desktop (except the shorts page), closed on mobile
  const pref = localStorage.getItem('ek-sb');
  const isDesktop = matchMedia('(min-width:1000px)').matches;
  if (page !== 'shorts' && (pref ? pref === 'open' : isDesktop)) document.body.classList.add('sb-open');
})();

// ---- Build watchdog: makes sure every browser picks up new versions ----
var EK_BUILD = 328;
(function(){
  function hardRefresh(){
    try{
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations)
        navigator.serviceWorker.getRegistrations().then(function(rs){ rs.forEach(function(r){ r.unregister(); }); });
      if (window.caches && caches.keys)
        caches.keys().then(function(ks){ ks.filter(function(k){ return k.indexOf('elafkids-shell-') === 0; }).forEach(function(k){ caches.delete(k); }); });
    }catch(e){}
    var url = location.href.split('#')[0];
    url += (url.indexOf('?') >= 0 ? '&' : '?') + 'bust=' + Date.now();
    setTimeout(function(){ location.replace(url); }, 400);
  }
  function check(){
    fetch('version.txt?ck=' + Date.now(), { cache: 'no-store' }).then(function(r){
      if (!r.ok) return null;
      return r.text();
    }).then(function(t){
      if (!t) return;
      var v = parseInt(t, 10);
      if (!v || v <= EK_BUILD) { try{ sessionStorage.removeItem('ek-upd-tries'); }catch(e){} return; }
      // A newer build exists on the server.
      var tries = 0;
      try { tries = parseInt(sessionStorage.getItem('ek-upd-tries') || '0', 10); } catch(e){}
      if (tries >= 2) {
        var hd = 0; try { hd = parseInt(sessionStorage.getItem('ek-hard') || '0', 10); } catch(e){}
        if (hd >= 1) return;   // already tried a hard refresh this session: stop, never loop
        try { sessionStorage.setItem('ek-hard', '1'); } catch(e){}
        hardRefresh(); return;
      }
      try { sessionStorage.setItem('ek-upd-tries', String(tries + 1)); } catch(e){}
      try { navigator.serviceWorker && navigator.serviceWorker.getRegistration().then(function(r){ r && r.update(); }); } catch(e){}
      setTimeout(function(){ location.reload(); }, 800);
    }).catch(function(){});
  }
  addEventListener('load', function(){ setTimeout(check, 3000); });
  document.addEventListener('visibilitychange', function(){ if (!document.hidden) check(); });
  setInterval(check, 300000);
})();
// ---- Video error overlay: only failures of the media element itself ----
(function(){
  function arm(v){
    if (!v || v.__ekErrArmed) return;
    v.__ekErrArmed = true;
    var overlay = null;
    var lastTime = v.currentTime;
    function clear(){
      if (overlay) { overlay.remove(); overlay = null; }
    }
    function show(e){
      if (e.target !== v || !v.error || v.error.code === 1 || overlay) return;
      var stage = v.closest('.ek-stage') || v.parentElement;
      if (!stage) return;
      var d = document.createElement('div');
      d.className = 'ek-verr';
      d.innerHTML = '<div class="ek-verr-t">الفيديو وقف تحميل 😕</div><button type="button" class="ek-pill ek-verr-b">جرّب تاني 🔁</button>';
      d.querySelector('.ek-verr-b').addEventListener('click', function(){
        clear();
        try { v.load(); var p = v.play(); if (p && p.catch) p.catch(function(){}); } catch(e){}
      });
      overlay = d;
      stage.appendChild(d);
    }
    v.addEventListener('error', show);
    ['playing', 'emptied', 'loadstart'].forEach(function(type){
      v.addEventListener(type, function(){ lastTime = v.currentTime; clear(); });
    });
    v.addEventListener('timeupdate', function(){
      var now = v.currentTime;
      if (now > lastTime && !v.paused && !v.seeking && !v.error && v.readyState >= 2) clear();
      lastTime = now;
    });
    if (v.error) show({target:v});
  }
  function scan(){ document.querySelectorAll('video').forEach(arm); }
  scan();
  addEventListener('load', scan);
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
})();

;(function(){ function go(){ if (typeof EK !== 'undefined') { EK.paintViews(); EK.loadViews(); setInterval(function(){ EK.paintViews(); }, 1500); } } if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go(); })();

;(function(){
  var K='ek-bed-end', en=false;
  try{ en = localStorage.getItem('ek-lang')==='en'; }catch(e){}
  function T(a,b){ return en?b:a; }
  var dim, pill, tick;
  function end(){ try{localStorage.getItem(K)}catch(e){} return +(localStorage.getItem(K)||0); }
  function stopMedia(){ var m=document.querySelectorAll('video,audio'); for(var i=0;i<m.length;i++){ try{m[i].pause();}catch(e){} } }
  function good(){
    stopMedia();
    var d=document.createElement('div'); d.id='ek-goodnight';
    d.innerHTML='<div class="gn-moon">🌙</div><h2>'+T('تصبح على خير يا بطل','Good night, little star')+'</h2><p>'+T('وقت النوم خلص. أحلام سعيدة مع إيلاف.','Bedtime is over. Sweet dreams with Elaf.')+'</p><button id="gn-x">'+T('خروج','Close')+'</button>';
    document.body.appendChild(d);
    document.getElementById('gn-x').onclick=function(){ d.remove(); };
    setInterval(stopMedia,2000);
  }
  function stop(){ try{localStorage.removeItem(K);}catch(e){} if(dim)dim.remove(); if(pill)pill.remove(); dim=pill=null; clearInterval(tick); }
  window.EKBed={ start:function(min){ localStorage.setItem(K, String(Date.now()+min*60000)); run(); }, stop:stop, left:function(){ return Math.max(0,end()-Date.now()); } };
  function run(){
    var e=end(); if(!e) return;
    if(e<=Date.now()){ stop(); return; }
    if(!dim){
      dim=document.createElement('div'); dim.id='ek-dim'; document.body.appendChild(dim);
      pill=document.createElement('button'); pill.id='ek-bedpill'; document.body.appendChild(pill);
      pill.onclick=function(){ location.href='bedtime.html'; };
    }
    clearInterval(tick);
    function t(){ var l=end()-Date.now(); if(l<=0){ stop(); good(); return; } var m=Math.ceil(l/60000); pill.textContent='🌙 '+m+T(' د',' min'); }
    t(); tick=setInterval(t,5000);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();

// ---- Keep the screen awake while any video plays (Shorts included) ----
(function(){
  // TV: no hidden nosleep <video> (a second video stole the TV's single decoder and paused the real one).
  if (/Web0S|webOS|NetCast|SmartTV|Tizen/i.test(navigator.userAgent) || /^\/tv(\/|$)/.test(location.pathname)) return;
  var playing = new Set(), lock = null, fb = null;
  function wantAwake(){ return playing.size > 0 && document.visibilityState === 'visible'; }
  function mkFallback(){
    if (fb) return fb;
    try {
      fb = document.createElement('video');
      fb.setAttribute('playsinline', ''); fb.setAttribute('muted', ''); fb.muted = true; fb.loop = true;
      fb.setAttribute('aria-hidden', 'true'); fb.tabIndex = -1;
      fb.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0.01;pointer-events:none;left:0;bottom:0;';
      fb.src = 'nosleep.mp4';
      document.body.appendChild(fb);
    } catch(e) { fb = null; }
    return fb;
  }
  function acquire(){
    if (!wantAwake()) return;
    if ('wakeLock' in navigator) {
      if (lock) return;
      navigator.wakeLock.request('screen').then(function(l){
        lock = l;
        l.addEventListener('release', function(){ if (lock === l) lock = null; });
        if (!wantAwake()) release();
      }).catch(function(){ useFallback(); });
    } else useFallback();
  }
  function useFallback(){ var f = mkFallback(); if (f) { var p = f.play(); if (p && p.catch) p.catch(function(){}); } }
  function release(){
    if (lock) { try { lock.release(); } catch(e) {} lock = null; }
    if (fb) { try { fb.pause(); } catch(e) {} }
  }
  function sync(){ if (wantAwake()) acquire(); else release(); }
  function isMedia(t){ return t && t.tagName === 'VIDEO' && t !== fb; }
  document.addEventListener('playing', function(e){ if (isMedia(e.target)) { playing.add(e.target); sync(); } }, true);
  ['pause','ended','emptied','abort'].forEach(function(n){
    document.addEventListener(n, function(e){ if (isMedia(e.target)) { playing.delete(e.target); sync(); } }, true);
  });
  document.addEventListener('visibilitychange', function(){
    if (document.visibilityState === 'visible') { playing.forEach(function(v){ if (v.paused || v.ended) playing.delete(v); }); lock = null; }
    sync();
  });
  window.addEventListener('pagehide', function(){ playing.clear(); release(); });
})();
