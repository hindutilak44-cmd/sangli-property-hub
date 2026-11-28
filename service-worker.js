/* =========================================================
   Sangli Property Hub - Safe PWA Service Worker
   Caches ONLY Static App Shell; NEVER serves stale live prices
   ========================================================= */
const CACHE_NAME = "sph-shell-v1";
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/common.css",
  "./css/customer.css",
  "./css/dashboard.css",
  "./js/lang.js",
  "./js/components.js",
  "./js/calculators.js",
  "./js/image-compress.js",
  "./assets/logo.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = event.request.url;

  // Never cache Firebase API / Firestore / Auth requests
  if (
    event.request.method !== "GET" ||
    url.includes("firestore.googleapis.com") ||
    url.includes("identitytoolkit.googleapis.com") ||
    url.includes("firebase")
  ) {
    return;
  }

  // Network-First for HTML pages (so live availability & updates stay fresh)
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Cache-First for static shell assets (CSS, JS, Icons)
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
