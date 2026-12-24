// Primero la red y, si no hay, la copia guardada. Así nunca se queda en una versión vieja.
const COPIA = "pagurus";
const ARCHIVOS = [
  "./", "css/pagurus.css", "assets/icono.svg", "manifest.webmanifest",
  "js/ideas.js", "js/ideas.en.js", "js/textos.js", "js/packs.js", "js/reglas.js", "js/sorteo.js", "js/progreso.js",
  "js/github.js", "js/icono.js", "js/caja.js", "js/sonido.js", "js/app.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(COPIA).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
  const { request } = e;
  if (request.method !== "GET" || new URL(request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const copia = await caches.open(COPIA);
    try {
      const res = await fetch(request);
      if (res.ok) await copia.put(request, res.clone());
      return res;
    } catch {
      return (await copia.match(request, { ignoreSearch: true })) ?? Response.error();
    }
  })());
});
