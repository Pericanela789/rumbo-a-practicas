const CACHE = "rumbo-a-practicas-v1";
const PAGINA = new URL("./index.html", self.registration.scope).href;

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE).then((cache) => cache.add(PAGINA))
  );
});

self.addEventListener("fetch", (evento) => {
  if (evento.request.mode !== "navigate") return;

  evento.respondWith(
    fetch(evento.request).catch(async () => {
      const cache = await caches.open(CACHE);
      return cache.match(PAGINA);
    })
  );
});
