// El audiolibro continúa al pasar a otra página: una barra pequeña lo retoma donde iba. Lo carga apariencia.js, y solo si algo estaba sonando.
// El tema deja en sessionStorage qué sonaba (apuntes/audiolibro.js). Si el navegador no permite que arranque solo, como en el iPad, basta con un toque.
(() => {
  const clave = "opogina-geh:sonando", raiz = new URL(".", document.currentScript.src);
  const icono = trazo => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="${trazo}"/></svg>`;
  const play = icono("M7 4.5v15L20 12Z"), pausa = icono("M6 4.5h4.500v15H6zM13.5 4.500H18v15h-4.500z");
  const reloj = segundos => `${Math.floor(segundos / 60)}:${String(Math.floor(segundos % 60)).padStart(2, "0")}`;
  let quitar;
  function abrir() {
    quitar?.();
    let datos;
    try { datos = JSON.parse(sessionStorage.getItem(clave)); } catch (error) { return; }
    if (!datos?.url || !datos.numero) return;
    const audio = new Audio();
    audio.preload = "auto";
    audio.src = datos.url;
    audio.currentTime = datos.segundo;
    audio.defaultPlaybackRate = audio.playbackRate = datos.velocidad || 1;
    const barra = document.createElement("section");
    barra.className = "audio-sigue";
    barra.setAttribute("aria-label", "Audiolibro en marcha");
    barra.innerHTML = `<button type="button" class="sigue-play" aria-label="Seguir escuchando">${play}</button>
      <p><strong>Tema ${datos.numero}</strong><span></span></p>
      <a href="${new URL(`apuntes/tema-${datos.numero}.html`, raiz).href}">Volver al tema</a>
      <button type="button" class="sigue-cerrar" aria-label="Cerrar el audiolibro">×</button>`;
    document.body.append(barra);
    document.body.classList.add("con-sigue");
    const boton = barra.querySelector(".sigue-play"), tiempo = barra.querySelector("span");
    const pintar = nota => {
      boton.innerHTML = audio.paused ? play : pausa;
      boton.setAttribute("aria-label", audio.paused ? "Seguir escuchando" : "Pausar");
      tiempo.textContent = nota || `${reloj(audio.currentTime || datos.segundo)} / ${reloj(datos.duracion)}`;
    };
    const arrancar = () => audio.play().catch(error => pintar(error.name === "NotAllowedError" ? "Toca para seguir" : error.name === "AbortError" ? "" : "No se ha podido cargar"));
    const apuntar = () => {
      const segundo = audio.currentTime || datos.segundo;
      try {
        const tema = `opogina-geh:audio:${datos.numero}`;
        localStorage.setItem(tema, JSON.stringify({ ...JSON.parse(localStorage.getItem(tema)), segundo }));
        sessionStorage.setItem(clave, JSON.stringify({ ...datos, segundo, sonaba: !audio.paused, hora: Date.now() }));
      } catch (error) { /* Sin almacenamiento no se puede continuar en la página siguiente. */ }
    };
    boton.addEventListener("click", () => audio.paused ? arrancar() : audio.pause());
    for (const tipo of ["play", "pause"]) audio.addEventListener(tipo, () => pintar());
    audio.addEventListener("timeupdate", () => pintar());
    audio.addEventListener("ended", () => { datos.segundo = 0; audio.currentTime = 0; apuntar(); cerrar(); });
    const cerrar = () => { try { sessionStorage.removeItem(clave); } catch (error) { /* Nada que borrar. */ } quitar(); };
    barra.querySelector(".sigue-cerrar").addEventListener("click", () => { apuntar(); cerrar(); });
    // Si se pone en marcha el audio de otro tema, este se retira.
    const ceder = () => { apuntar(); quitar(); };
    addEventListener("pagehide", apuntar);
    addEventListener("opogina:audio", ceder);
    quitar = () => {
      audio.pause();
      audio.removeAttribute("src");
      barra.remove();
      document.body.classList.remove("con-sigue");
      removeEventListener("pagehide", apuntar);
      removeEventListener("opogina:audio", ceder);
      quitar = undefined;
    };
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: `Tema ${datos.numero}`, artist: "OPÓgina GEH", artwork: [{ src: new URL(`assets/audio/tema-${datos.numero}.jpg`, raiz).href, sizes: "640x640", type: "image/jpeg" }] });
      for (const [accion, hacer] of [["play", arrancar], ["pause", () => audio.pause()], ["seekbackward", () => { audio.currentTime -= 15; }], ["seekforward", () => { audio.currentTime += 30; }]]) try { navigator.mediaSession.setActionHandler(accion, hacer); } catch (error) { /* Acción no admitida. */ }
    }
    pintar();
    if (datos.sonaba && Date.now() - datos.hora < 60000) arrancar(); // Pasado un minuto, mejor no ponerlo por sorpresa.
  }
  abrir();
  addEventListener("pageshow", evento => { if (evento.persisted) abrir(); });
})();
