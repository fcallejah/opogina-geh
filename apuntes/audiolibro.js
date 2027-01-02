// Audiolibro del tema: reproductor, capítulos y párrafo que se está leyendo.
// El repositorio opogina-audios tiene voces.json, con las voces publicadas de cada tema, y tema-N-voz.mp3 y .json. Las que figuran en «segundo» están en opogina-audios-2.
(async () => {
  const almacen = "https://fcallejah.github.io/opogina-audios/";
  const numero = Number(location.pathname.match(/tema-(\d+)/)?.[1]);
  const descarga = document.querySelector(".topic-download");
  if (!numero || !descarga) return;
  let segundo, normativas;
  const voces = await fetch(`${almacen}voces.json`).then(respuesta => respuesta.json()).then(lista => { segundo = lista.segundo || []; normativas = lista.normativa; return lista[numero]; }).catch(() => {});
  if (!voces) return;
  const archivo = cual => `${segundo.includes(`${numero}-${cual}`) ? almacen.replace(/\/$/, "-2/") : almacen}tema-${numero}-${cual}`;

  // La voz elegida vale para todos los temas.
  const claveVoz = "opogina-geh:voz";
  let voz, preguntar = false;
  try { voz = localStorage.getItem(claveVoz); preguntar = !voz; } catch (error) { /* Sin almacenamiento, se usa la primera. */ }
  if (!voces.includes(voz)) voz = voces[0];
  const clave = `opogina-geh:audio:${numero}`;
  const leer = () => { try { return JSON.parse(localStorage.getItem(clave)) || {}; } catch (error) { return {}; } };
  const guardar = datos => { try { localStorage.setItem(clave, JSON.stringify({ ...leer(), ...datos })); } catch (error) { /* Sin almacenamiento, el audio funciona igual. */ } };
  const reloj = segundos => `${Math.floor(segundos / 60)}:${String(Math.floor(segundos % 60)).padStart(2, "0")}`;
  const icono = trazo => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${trazo}</svg>`;
  const play = icono('<path d="M7 4.500v15L20 12Z"/>');
  const pausa = icono('<path d="M6 4.500h4.500v15H6zM13.500 4.500H18v15h-4.500z"/>');

  const inicio = document.createElement("div");
  inicio.className = "audio-start";
  inicio.innerHTML = `<button type="button">${play}<span>Escuchar el tema</span></button><span class="audio-hint"></span><a class="audio-more" href="../escuchar.html?tema=${numero}">Guardarlo para escucharlo sin conexión</a><a class="podcast-add" href="../escuchar.html#podcast">${icono('<path d="M12 3a9 9 0 0 0-5 16.500l1.100-1.700a7 7 0 1 1 7.800 0l1.100 1.700A9 9 0 0 0 12 3Zm0 4a5 5 0 0 0-2.900 9.100l.4-2.300a3 3 0 1 1 5 0l.4 2.300A5 5 0 0 0 12 7Zm0 3.200a1.900 1.900 0 1 0 0 3.800 1.900 1.900 0 0 0 0-3.800Zm-1.700 5L11 21h2l.7-5.800Z"/>')}<span>Añadir a mis pódcasts</span></a>`;
  descarga.after(inicio);

  const barra = document.createElement("section");
  barra.className = "audio-bar";
  barra.hidden = true;
  barra.setAttribute("aria-label", "Audiolibro");
  barra.innerHTML = `
    <input type="range" class="audio-progress" min="0" step="1" value="0" aria-label="Posición del audio">
    <div class="audio-row">
      <button type="button" class="audio-back" aria-label="Retroceder 15 segundos">−15</button>
      <button type="button" class="audio-play" aria-label="Reproducir">${play}</button>
      <button type="button" class="audio-forward" aria-label="Avanzar 30 segundos">+30</button>
      <button type="button" class="audio-follow" aria-label="Seguir lectura: ir al párrafo que se está leyendo" title="Ir al párrafo que se está leyendo" disabled>${icono('<path d="M4 4h16v2H4zM4 18h16v2H4z" opacity=".55"/><path d="M9 9h11v6H9zM2 8.500 6.500 12 2 15.500z"/>')}<span>Seguir lectura</span></button>
      <span class="audio-time"></span>
      <select class="audio-chapter" aria-label="Capítulo"></select>
      <select class="audio-speed" aria-label="Velocidad">${[0.8, 1, 1.15, 1.3, 1.5, 1.75, 2].map(v => `<option value="${v}">${String(v).replace(".", ",")}×</option>`).join("")}</select>
      <select class="audio-voice" aria-label="Voz"${voces.length < 2 ? " hidden" : ""}>${voces.map(v => `<option value="${v}"${v === voz ? " selected" : ""}>${v === "mujer" ? "Voz femenina" : "Voz masculina"}</option>`).join("")}</select>
      <button type="button" class="audio-close" aria-label="Cerrar el audiolibro">×</button>
    </div>
    <p class="audio-error" role="status"></p>`;
  const $ = selector => barra.querySelector(selector);
  const audio = new Audio();
  audio.preload = "none";
  const ley = normativaAudio(audio, () => { estado(); pintar(); });
  const callado = () => audio.paused && !ley.suena();

  let datos, bloques = [], activo = -1, seguir = true, moviendo = false, cargando;

  // Los mismos bloques, y en el mismo orden, que lee el generador del audio.
  function buscarBloques() {
    const fuentes = document.getElementById("fuentes");
    return [...document.querySelectorAll(".topic-content :is(h2, h3, p, li, table)")].filter(elemento =>
      !elemento.closest(".law-box, .law-inline, .topic-notice, .topic-extra, #datos")
      && !elemento.parentElement.closest(".topic-content :is(p, li, table)")
      && !(fuentes && (fuentes.contains(elemento) || fuentes.compareDocumentPosition(elemento) & Node.DOCUMENT_POSITION_FOLLOWING)));
  }

  // Los datos de cada voz se piden una sola vez.
  const pedidos = {};
  const pedir = cual => pedidos[cual] ??= fetch(`${archivo(cual)}.json`).then(respuesta => {
    if (!respuesta.ok) throw new Error(respuesta.status);
    return respuesta.json();
  }).catch(error => { delete pedidos[cual]; throw error; });

  // Si el tema se guardó en escuchar.html, suena la copia del dispositivo.
  const guardada = async cual => {
    try {
      const copia = await (await caches.open("opogina-audio")).match(`${archivo(cual)}.mp3`);
      return copia && await copia.blob();
    } catch (error) { return undefined; }
  };

  function preparar() {
    cargando ??= Promise.all([pedir(voz), guardada(voz)]).then(([json, copia]) => {
      datos = json;
      bloques = buscarBloques();
      if (bloques.length !== datos.bloques.length) bloques = []; // El texto ha cambiado: se escucha, pero sin seguir el párrafo.
      $(".audio-progress").max = Math.floor(datos.duracion);
      $(".audio-chapter").replaceChildren(...datos.capitulos.map(([segundo, titulo]) => new Option(titulo, segundo)));
      if (audio.src.startsWith("blob:")) URL.revokeObjectURL(audio.src);
      // Una copia de otra versión del audio no cuadra con los tiempos: se escucha la nueva.
      audio.src = copia && (!datos.peso || copia.size === datos.peso) ? URL.createObjectURL(copia) : `${archivo(voz)}.mp3`;
      ley.preparar(datos.aula, voz, normativas);
      const guardado = leer();
      audio.defaultPlaybackRate = audio.playbackRate = guardado.velocidad || 1;
      $(".audio-speed").value = String(guardado.velocidad || 1);
      if (guardado.segundo > 5 && guardado.segundo < datos.duracion - 15) audio.currentTime = guardado.segundo;
      if ("mediaSession" in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: `Tema ${numero}`, artist: "OPÓgina GEH", album: document.querySelector("h1").textContent, artwork: [{ src: new URL(`../assets/audio/tema-${numero}.jpg`, location.href).href, sizes: "640x640", type: "image/jpeg" }] });
        const acciones = { play: () => callado() && alternar(), pause: () => callado() || alternar(), seekbackward: () => saltar(-15), seekforward: () => saltar(30) };
        for (const [accion, hacer] of Object.entries(acciones)) try { navigator.mediaSession.setActionHandler(accion, hacer); } catch (error) { /* Acción no admitida. */ }
      }
      pintar();
    }).catch(error => {
      cargando = undefined;
      throw error;
    });
    return cargando;
  }

  // Al cambiar de voz sigue por el mismo punto del mismo párrafo.
  async function cambiarVoz(nueva) {
    const sonaba = !callado(), anterior = datos, ahora = audio.currentTime;
    audio.pause();
    voz = nueva;
    try { localStorage.setItem(claveVoz, voz); } catch (error) { /* La elección dura esta visita. */ }
    cargando = datos = undefined;
    activo = -1;
    $(".audio-error").textContent = "";
    document.querySelector(".is-reading")?.classList.remove("is-reading");
    try {
      await preparar();
      if (anterior && ahora > 1) {
        const i = Math.max(0, ultimo(anterior.bloques, ahora));
        const parte = (ahora - anterior.bloques[i]) / ((anterior.bloques[i + 1] ?? anterior.duracion) - anterior.bloques[i]);
        const segundo = ahora < anterior.bloques[0] ? 0 : datos.bloques[i] + parte * ((datos.bloques[i + 1] ?? datos.duracion) - datos.bloques[i]);
        audio.currentTime = segundo;
        guardar({ segundo });
      }
      pintar();
      if (sonaba) alternar();
    } catch (error) { $(".audio-error").textContent = "No se ha podido cargar esa voz. Comprueba tu conexión."; }
  }

  const ultimo = (lista, segundo) => { let i = -1; while (i + 1 < lista.length && lista[i + 1] <= segundo + .05) i++; return i; };

  function pintar() {
    if (!datos) return;
    const ahora = audio.currentTime;
    if (!moviendo) $(".audio-progress").value = ahora;
    $(".audio-progress").setAttribute("aria-valuetext", `${reloj(ahora)} de ${reloj(datos.duracion)}`);
    $(".audio-time").textContent = `${reloj(ahora)} / ${reloj(datos.duracion)}`;
    $(".audio-chapter").selectedIndex = Math.max(0, ultimo(datos.capitulos.map(([segundo]) => segundo), ahora));
    lejos();
    const nuevo = audio.paused && !ahora ? -1 : ultimo(datos.bloques, ahora);
    if (nuevo === activo || !bloques.length) return;
    bloques[activo]?.classList.remove("is-reading");
    activo = nuevo;
    const elemento = bloques[activo];
    elemento?.classList.add("is-reading");
    dispatchEvent(new Event("opogina:parrafo"));
    if (seguir && !audio.paused) mostrar();
    lejos();
  }

  // Lo que no cabe en la pantalla, como una tabla larga, se enseña desde el principio.
  function mostrar() {
    const elemento = bloques[activo];
    elemento?.scrollIntoView({ block: elemento.offsetHeight > innerHeight * .6 ? "start" : "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  // «Seguir lectura» se enciende cuando el párrafo que suena ha quedado fuera de la pantalla.
  function lejos() {
    const boton = $(".audio-follow"), lugar = bloques[activo]?.getBoundingClientRect();
    boton.disabled = !lugar;
    boton.classList.toggle("is-away", !!lugar && (lugar.bottom < 70 || lugar.top > innerHeight - barra.offsetHeight - 20));
  }

  function saltar(segundos) { ir(audio.currentTime + segundos); }
  function ir(segundo) { seguir = true; audio.currentTime = Math.min(Math.max(0, segundo), datos.duracion - 1); pintar(); }

  function alternar() {
    if (ley.activa()) return ley.suena() ? ley.parar() : ley.seguir();
    if (!audio.paused) return audio.pause();
    ley.cargar();
    $(".audio-error").textContent = "";
    seguir = true;
    audio.play().catch(error => {
      if (error.name === "AbortError") return;
      $(".audio-error").textContent = error.name === "NotAllowedError" ? "Pulsa el botón de reproducir para empezar." : "No se ha podido cargar el audio. Comprueba tu conexión.";
    });
  }

  // Lo que suena se apunta al salir, para que continúe en la página siguiente (audio-sigue.js) o al volver a esta.
  const claveSonando = "opogina-geh:sonando";
  const olvidar = () => { try { sessionStorage.removeItem(claveSonando); } catch (error) { /* Nada que borrar. */ } };
  function dejarDicho() {
    if (!datos || barra.hidden || callado()) return;
    try { sessionStorage.setItem(claveSonando, JSON.stringify({ numero, url: `${archivo(voz)}.mp3`, segundo: audio.currentTime, duracion: datos.duracion, velocidad: audio.playbackRate, sonaba: true, hora: Date.now() })); } catch (error) { /* Sin almacenamiento, el audio acaba aquí. */ }
  }
  function retomar() {
    let venia;
    try { venia = JSON.parse(sessionStorage.getItem(claveSonando)); } catch (error) { return; }
    if (venia?.numero !== numero) return;
    olvidar();
    guardar({ segundo: venia.segundo });
    if (datos) audio.currentTime = venia.segundo;
    if (venia.sonaba && Date.now() - venia.hora < 60000) abrir();
  }

  async function abrir() {
    barra.hidden = false;
    document.body.classList.add("has-audio");
    try { await preparar(); alternar(); } catch (error) { $(".audio-error").textContent = "No se ha podido cargar el audio. Comprueba tu conexión e inténtalo otra vez."; }
  }

  function estado() {
    const suena = !callado();
    document.body.classList.toggle("audio-plays", suena); // El índice del tema sigue lo que suena (tema.js).
    dispatchEvent(new Event("opogina:parrafo"));
    $(".audio-play").innerHTML = suena ? pausa : play;
    $(".audio-play").setAttribute("aria-label", suena ? "Pausar" : "Reproducir");
    inicio.querySelector("button").innerHTML = suena ? `${pausa}<span>Pausar</span>` : `${play}<span>${audio.currentTime > 5 || leer().segundo > 5 ? "Seguir escuchando" : "Escuchar el tema"}</span>`;
    if (!suena && datos) guardar({ segundo: audio.currentTime });
  }

  document.body.append(barra);
  inicio.querySelector(".audio-hint").textContent = "Audiolibro con voz sintética.";
  estado();
  // Se cargan los datos (3 KB) al acercarse al botón, para que el primer toque arranque el audio también en iPad.
  inicio.querySelector("button").addEventListener("pointerenter", () => preparar().catch(() => {}), { once: true });
  requestAnimationFrame(() => preparar().then(() => { inicio.querySelector(".audio-hint").textContent = `Audiolibro de ${Math.round(datos.duracion / 60)} minutos, con voz sintética.`; }).catch(() => {}));
  inicio.querySelector("button").addEventListener("click", () => { if (datos) { barra.hidden = false; document.body.classList.add("has-audio"); alternar(); } else abrir(); });
  $(".audio-play").addEventListener("click", () => datos ? alternar() : abrir());
  $(".audio-back").addEventListener("click", () => datos && saltar(-15));
  $(".audio-forward").addEventListener("click", () => datos && saltar(30));
  $(".audio-follow").addEventListener("click", () => { seguir = true; mostrar(); });
  $(".audio-close").addEventListener("click", () => {
    ley.parar();
    audio.pause();
    barra.hidden = true;
    document.body.classList.remove("has-audio");
    bloques[activo]?.classList.remove("is-reading");
    activo = -1;
    inicio.querySelector("button").focus();
  });
  $(".audio-progress").addEventListener("input", evento => { moviendo = true; $(".audio-time").textContent = `${reloj(evento.target.value)} / ${reloj(datos?.duracion || 0)}`; });
  $(".audio-progress").addEventListener("change", evento => { moviendo = false; if (datos) ir(Number(evento.target.value)); });
  $(".audio-chapter").addEventListener("change", evento => ir(Number(evento.target.value)));
  $(".audio-speed").addEventListener("change", evento => { audio.defaultPlaybackRate = audio.playbackRate = Number(evento.target.value); guardar({ velocidad: Number(evento.target.value) }); });
  $(".audio-voice").addEventListener("change", evento => cambiarVoz(evento.target.value));

  // La primera vez se pregunta la voz; la que aún no está grabada sale desactivada. Elegir o cerrar queda guardado y no se vuelve a preguntar.
  if (preguntar) {
    const ventana = document.createElement("dialog");
    ventana.className = "voice-dialog";
    ventana.setAttribute("aria-labelledby", "voice-title");
    const opcion = cual => `<button type="button" value="${cual}"${voces.includes(cual) ? "" : " disabled"}>${play}<span>Voz ${cual === "mujer" ? "femenina" : "masculina"}${voces.includes(cual) ? "" : "<small>Aún no disponible</small>"}</span></button>`;
    ventana.innerHTML = `
      <h2 id="voice-title" tabindex="-1" autofocus>¿Quieres escuchar este tema?</h2>
      <p>${voces.length > 1 ? "Elige una voz y empezará a sonar. Podrás cambiarla cuando quieras en la barra del audio." : "Pulsa la voz disponible y empezará a sonar."}</p>
      <div class="voice-options">${opcion("hombre")}${opcion("mujer")}</div>
      <button type="button" class="voice-close with-x">Cerrar ventana</button>`;
    document.body.append(ventana);
    ventana.addEventListener("click", async evento => {
      const boton = evento.target.closest("button");
      if (!boton && evento.target !== ventana) return;
      const elegida = boton?.value;
      ventana.close();
      if (!elegida) return;
      $(".audio-voice").value = elegida;
      try { await preparar(); } catch (error) { /* Lo avisa abrir(). */ }
      await cambiarVoz(elegida);
      abrir();
    });
    ventana.addEventListener("close", () => {
      try { if (!localStorage.getItem(claveVoz)) localStorage.setItem(claveVoz, "cerrada"); } catch (error) { /* Se preguntará otra vez. */ }
      ventana.remove();
    });
    for (const cual of voces) pedir(cual).catch(() => {}); // Así el audio arranca con el mismo toque, también en iPad.
    ventana.showModal();
  }

  // Si la persona se desplaza por su cuenta, la página deja de seguir la lectura.
  for (const tipo of ["wheel", "touchmove"]) addEventListener(tipo, evento => { if (!barra.contains(evento.target)) seguir = false; }, { passive: true });
  addEventListener("click", evento => { if (evento.target.closest?.('a[href^="#"]')) seguir = false; });
  addEventListener("keydown", evento => { if (["PageUp", "PageDown", "Home", "End", "ArrowUp", "ArrowDown"].includes(evento.key) && !barra.contains(evento.target)) seguir = false; });
  let pendiente;
  addEventListener("scroll", () => { if (!barra.hidden) pendiente ??= requestAnimationFrame(() => { pendiente = undefined; lejos(); }); }, { passive: true });
  let guardado = 0;
  audio.addEventListener("timeupdate", () => { pintar(); if (Math.abs(audio.currentTime - guardado) > 5) { guardado = audio.currentTime; guardar({ segundo: guardado }); } });
  for (const tipo of ["play", "pause"]) audio.addEventListener(tipo, () => { estado(); pintar(); });
  audio.addEventListener("play", () => { dispatchEvent(new Event("opogina:audio")); olvidar(); });
  audio.addEventListener("ended", () => { audio.currentTime = 0; guardar({ segundo: 0 }); estado(); });
  addEventListener("pagehide", () => { if (datos && audio.currentTime) guardar({ segundo: audio.currentTime }); dejarDicho(); if (!audio.paused) audio.pause(); });
  addEventListener("pageshow", evento => { if (evento.persisted) retomar(); });
  retomar();
})();
