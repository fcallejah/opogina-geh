// Hace que escuchar.html se abra sin conexión. El resto de la web no pasa por aquí.
// Siempre pide primero la versión de internet y solo usa la copia si no hay conexión. Los audios guardados los gestiona escuchar.js.
const CAJA = "opogina-escuchar";
const base = new URL("./", self.location).pathname;
const paginas = ["escuchar.html", "escuchar.js", "normativa-audio.js", "data/territorios.js", "escuchar.css", "escuchar.webmanifest", "styles.css", "almacen.css", "recorrido.css", "apuntes/apuntes.css", "apariencia.js", "assets/favicon.svg", "assets/logo.svg", "assets/audio/icono-192.png"].map(ruta => base + ruta);
const esNuestro = ({ origin, pathname }) => origin === self.location.origin
  && (paginas.includes(pathname) || pathname.startsWith(`${base}assets/audio/`) || /^\/opogina-audios(-2)?\/[\w-]+\.json$/.test(pathname));

self.addEventListener("install", evento => evento.waitUntil(caches.open(CAJA).then(caja => caja.addAll(paginas)).then(() => self.skipWaiting())));
self.addEventListener("activate", evento => evento.waitUntil(self.clients.claim()));
self.addEventListener("fetch", evento => {
  const url = new URL(evento.request.url);
  if (evento.request.method !== "GET" || !esNuestro(url)) return;
  const clave = url.origin + url.pathname; // Sin ?v=, para no acumular versiones.
  evento.respondWith((async () => {
    const caja = await caches.open(CAJA);
    try {
      const respuesta = await fetch(evento.request);
      if (respuesta.ok) evento.waitUntil(caja.put(clave, respuesta.clone()));
      return respuesta;
    } catch (error) {
      const copia = await caja.match(clave);
      if (copia) return copia;
      throw error;
    }
  })());
});
