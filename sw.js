const CACHE_NAME = "cfs-homepage-v11";
const CACHE_ASSETS = [
  "./",
  "./index.html",
  "./contact.html",
  "./cfs-term-of-use/",
  "./cfs-term-of-use/index.html",
  "./cfs-pages/",
  "./cfs-pages/index.html",
  "./cfs-pages/company-introduction.html",
  "./cfs-pages/company-profile.html",
  "./cfs-pages/services.html",
  "./cfs-pages/game-solution.html",
  "./cfs-pages/usdc-terms.html",
  "./cfs-pages/cfs-payment-service-terms.html",
  "./cfs-pages/pay-master-user-agreement.html",
  "./cfs-pages/pay-master-payment-service-agreement.html",
  "./cfs-pages/pay-master-privacy-policy.html",
  "./cfs-pages/large-payment-method.html",
  "./cfs-pages/large-payment-method-2.html",
  "./cfs-pages/home-backup.html",
  "./cfs-pages/home-legacy.html",
  "./cfs-pages/home-copy.html",
  "./privacy-policy.html",
  "./information-security-policy.html",
  "./antisocial-policy.html",
  "./aml-cft-policy.html",
  "./merchant-inf-exchange.html",
  "./assets/cfs-pages/game-solution/game-solution-2.png",
  "./assets/cfs-pages/home-backup/home-backup-2.jpg",
  "./assets/cfs-pages/home-backup/home-backup-3.jpg",
  "./assets/cfs-pages/home-backup/home-backup-4.jpg",
  "./assets/cfs-pages/home-backup/home-backup-5.jpg",
  "./assets/cfs-pages/large-payment-method-2/large-payment-method-2-2.png",
  "./assets/cfs-pages/large-payment-method/large-payment-method-2.png",
  "./assets/cfs-pages/manifest.json",
  "./assets/cfs-pages/services/services-2.jpg",
  "./assets/cfs-pages/services/services-3.jpg",
  "./assets/cfs-pages/services/services-4.jpg",
  "./assets/cfs-pages/services/services-5.jpg",
  "./assets/cfs-pages/services/services-6.jpg",
  "./assets/cfs-logo-mark.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  const acceptsHtml = event.request.headers.get("accept")?.includes("text/html");

  if (event.request.mode === "navigate" || acceptsHtml) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});
