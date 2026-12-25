// Elaf Kids service worker v2: network-first for pages/scripts, cache fallback.
// Videos and long-form audio are streamed from the network.
const CACHE = 'elafkids-shell-v218';
const SHELL = [
  './', './index.html', './home-stories.css', './home-stories.js', './home-install.js', './home-install.css', './watch.html', './shorts.html', './live.html', './ytshorts.html', './ytseries.html', './quran.html', './tour.html', './tour.js', './vendor/three.min.js', './quran.js', './quran-data.js', './ytseries.js', './ytseries-data.js', './quiz.html', './quiz.js', './quiz-data.js', './quiz-en-data.js', './quiz3d-data.js', './quiz3d/lion.webp',
  './quiz3d/sun.webp',
  './quiz3d/house.webp',
  './quiz3d/ball.webp',
  './quiz3d/train.webp',  './quiz3d/elephant.webp',  './quiz3d/giraffe.webp',  './quiz3d/penguin.webp',  './quiz3d/rabbit.webp',  './quiz3d/duck.webp',  './quiz3d/fish.webp',  './quiz3d/butterfly.webp',  './quiz3d/apple.webp',  './quiz3d/banana.webp',  './quiz3d/strawberry.webp',  './quiz3d/watermelon.webp',  './quiz3d/car.webp',  './quiz3d/airplane.webp', './quiz3d/orange.webp',  './quiz3d/grapes.webp',  './quiz3d/bus.webp',  './quiz3d/boat.webp', './quiz3d/moon.webp', './quiz3d/balloon.webp', './quiz3d/icecream.webp', './quiz3d/cow.webp', './audio/applause.mp3', './audio/q-bravo.mp3', './audio/q-retry.mp3', './audio/q-bravo-en.mp3', './audio/q-retry-en.mp3', './audio/trophy-song.mp3', './ytshorts.js', './ytshorts-data.js',
  './quiz3d/bee.webp',
  './quiz3d/turtle.webp',
  './quiz3d/carrot.webp',
  './quiz3d/cake.webp',
  './quiz3d/kitten.webp',
  './quiz3d/pear.webp',
  './quiz3d/pineapple.webp',
  './quiz3d/octopus.webp',
  './quiz3d/helicopter.webp',
  './quiz3d/bicycle.webp',
  './quiz3d/umbrella.webp',
  './style.css', './studio.html', './studio.js', './catalog.js', './voice.js', './account.html', './account.js', './sync.js', './parent.html', './parent.js', './parent-settings.js', './parent-history.js', './data.js', './main.js', './watch.js', './shorts.js', './live.js', './games.html', './memory.html', './memory.js', './puzzle.html', './puzzle.js', './colors.html', './colors.js', './coloring.html', './coloring.js', './drawing.html', './drawing.js', './run.html', './run.js', './learn.html', './learn.js', './bedtime.html', './ui.js', './gate.js', './nosleep.mp4', './i18n.js', './avatar.js', './welcome.js', './welcome-elaf6.mp3', './welcome-fireworks.mp3', './welcome-fireworks-elaf.mp3', './welcome-fireworks-elaf-v272.mp3', './thumbs/elaf-avatar.jpg',
  './splash.js', './pair.html', './pair.js', './tv.js', './tv-reyah-data.js', './tv-reyah.js', './idleframes.js', './tv-protect.js', './tv.css', './qr.js', './tv/index.html', './thumbs/series-elaf.jpg', './splash-logo.webp', './manifest.webmanifest', './icon-192.png', './favicon-48.png', './icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('elafkids-shell-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.pathname === '/version.txt' || /\.apk$/i.test(url.pathname)) return; // release checks and APKs must never be served from the offline cache
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (/\.(mp4|m4a|webm|mov|jpg|jpeg|png|webp)$/i.test(url.pathname)) return; // media: network only
  // network-first: always prefer fresh content, fall back to cache when offline
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
