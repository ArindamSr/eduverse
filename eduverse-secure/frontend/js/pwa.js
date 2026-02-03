export function initPwa() {
  const manifestData = {
    name: "EduVerse Student",
    short_name: "EduVerse",
    start_url: "./edust.htm",
    scope: "./",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#00c2a8",
    orientation: "natural",
    icons: [
      {
        src: "https://frantic-teal-tous5fqrn7.edgeone.app/unnamed.png",
        sizes: "192x192",
        type: "image/png"
      },
      {
        src: "https://frantic-teal-tous5fqrn7.edgeone.app/unnamed.png",
        sizes: "512x512",
        type: "image/png"
      }
    ]
  };

  const manifestBlob = new Blob([JSON.stringify(manifestData)], { type: "application/manifest+json" });
  const manifestUrl = URL.createObjectURL(manifestBlob);
  const manifestLink = document.createElement("link");
  manifestLink.rel = "manifest";
  manifestLink.href = manifestUrl;
  document.head.appendChild(manifestLink);

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      const swCode = `
const CACHE_VERSION = 'v2';
const PRECACHE_NAME = 'eduverse-precache-' + CACHE_VERSION;
const RUNTIME_CACHE = 'eduverse-runtime-' + CACHE_VERSION;

const PRECACHE_URLS = [
  './',
  './edust.htm',
  'https://offline.edgeone.app/',
  './manifest.json'
];

const MAX_RUNTIME_ENTRIES = 80;

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(PRECACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== PRECACHE_NAME && key !== RUNTIME_CACHE).map(key => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

async function trimCache(cacheName, maxItems) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length > maxItems) {
    await cache.delete(keys[0]);
    return trimCache(cacheName, maxItems);
  }
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const requestUrl = new URL(event.request.url);

  if (PRECACHE_URLS.includes(requestUrl.pathname) || requestUrl.pathname.endsWith('edust.htm')) {
    event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
    return;
  }

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).then(response => {
        const copy = response.clone();
        caches.open(RUNTIME_CACHE).then(cache => { cache.put(event.request, copy); trimCache(RUNTIME_CACHE, MAX_RUNTIME_ENTRIES); });
        return response;
      }).catch(() => caches.match('https://offline.edgeone.app/'))
    );
    return;
  }

  if (requestUrl.pathname.startsWith('/api') || event.request.headers.get('accept')?.includes('application/json')) {
    event.respondWith(
      fetch(event.request).then(resp => {
        const resCopy = resp.clone();
        caches.open(RUNTIME_CACHE).then(cache => { try { cache.put(event.request, resCopy); trimCache(RUNTIME_CACHE, MAX_RUNTIME_ENTRIES); } catch(e){} });
        return resp;
      }).catch(() => caches.match(event.request))
    );
    return;
  }

  if (event.request.destination === 'image' || /\\.(png|jpg|jpeg|gif|svg|webp)$/.test(requestUrl.pathname)) {
    event.respondWith(
      caches.match(event.request).then(cached => cached || fetch(event.request).then(resp => {
        const copy = resp.clone();
        caches.open(RUNTIME_CACHE).then(cache => { try { cache.put(event.request, copy); trimCache(RUNTIME_CACHE, MAX_RUNTIME_ENTRIES); } catch(e){} });
        return resp;
      }).catch(() => caches.match('https://offline.edgeone.app/')))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(networkResponse => {
        if (networkResponse && networkResponse.status === 200 && event.request.url.startsWith(self.location.origin)) {
          const copy = networkResponse.clone();
          caches.open(RUNTIME_CACHE).then(cache => { try { cache.put(event.request, copy); trimCache(RUNTIME_CACHE, MAX_RUNTIME_ENTRIES); } catch(e){} });
        }
        return networkResponse;
      }).catch(() => {
        if (event.request.destination === 'document') return caches.match('https://offline.edgeone.app/');
      });
    })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
`;

      const blob = new Blob([swCode], { type: "application/javascript" });
      const swUrl = URL.createObjectURL(blob);

      navigator.serviceWorker
        .register(swUrl)
        .then((reg) => {
          console.log("ServiceWorker registered:", reg.scope);
          reg.addEventListener("updatefound", () => {
            const newWorker = reg.installing;
            newWorker.addEventListener("statechange", () => {
              if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
                console.log("New content is available; please refresh.");
              }
            });
          });
        })
        .catch((err) => console.warn("ServiceWorker registration failed:", err));
    });
  }

  let deferredPrompt;
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    console.log("beforeinstallprompt fired. Install button will show.");
  });

  function promptInstall() {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choice) => {
      console.log("User choice:", choice.outcome);
      deferredPrompt = null;
    });
  }

  window.promptInstall = promptInstall;

  document.addEventListener("DOMContentLoaded", () => {
    const installBtn = document.getElementById("install-btn");
    if (!installBtn) return;
    if (deferredPrompt) installBtn.classList.remove("hidden");
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredPrompt = event;
      installBtn.classList.remove("hidden");
    });
    installBtn.addEventListener("click", async () => {
      installBtn.classList.add("hidden");
      await promptInstall();
    });
  });
}
