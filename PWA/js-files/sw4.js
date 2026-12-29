const CACHE_NAME = 'eslem-nur-v4';
const urlsToCache = [
  
  'ilmandcode/tr/',
  'ilmandcode/de/',
  'ilmandcode/en/',
  'ilmandcode/fr/',
  'ilmandcode/tr/arapca.html',
  'ilmandcode/de/arabisch.html',
  'ilmandcode/en/arabic-words.html',
  '/ilmandcode/tr/gelisim.html',
  'ilmandcode/de/ilm-ibadah.html',
  'ilmandcode/en/tracker-en.html',
  '/ilmandcode/tr/umre-hac.html',
  'ilmandcode/en/hajj-umrah-en.html',
  'ilmandcode/de/hajj-umrah.html',
  'ilmandcode/tr/zikir.html',
  'ilmandcode/de/Zikirz.html',
  'ilmandcode/en/dhikr.html',
  'ilmandcode/tr/kuran.html',
  'ilmandcode/de/nur-kuran-de.html',
  'ilmandcode/en/nur-kuran.html',
  'ilmandcode/fr/nur-kuran-fr.html',
  'ilmandcode/tr/kelime-oyunu.html',
  'ilmandcode/de/wortspiel.html',
  'ilmandcode/en/word-hunt.html',
  'ilmandcode/tr/planner.html',
  'ilmandcode/de/ilm-ibadah-Planer.html',
  'ilmandcode/en/planner.html',
  'ilmandcode/tr/ikuran-pink.html',
  'ilmandcode/de/ikuran-pink.html',
  'ilmandcode/en/ikuran-pink.html',
  '/ilmandcode/PWA/icon/favicon4.ico',
  '/ilmandcode/PWA/png/favicon4-96x96.png',
  '/ilmandcode/PWA/manifest/site4.webmanifest',
];

// Service Worker'ı kaydet
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Önbelleğe alındı');
        return cache.addAll(urlsToCache);
      })
  );
});

// Eski sürümleri sil
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// İstekleri yakala ve önbellekten döndür
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});
