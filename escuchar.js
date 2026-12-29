// Reproductor de todos los temas en una sola página: no se recarga al cambiar de tema y sigue con la pantalla apagada.
// Los audios que se guardan van a Cache Storage; la posición, a localStorage, con la misma clave que usa la página de cada tema.
(async () => {
  const almacen = "https://fcallejah.github.io/opogina-audios/";
  const $ = selector => document.querySelector(selector);
  const leer = (clave, otro) => { try { return JSON.parse(localStorage.getItem(clave)) ?? otro; } catch (error) { return otro; } };
  const guardar = (clave, valor) => { try { localStorage.setItem(clave, JSON.stringify(valor)); } catch (error) { /* Sin almacenamiento, el audio funciona igual. */ } };
  const punto = n => leer(`opogina-geh:audio:${n}`, {});
  const apuntar = (n, datos) => guardar(`opogina-geh:audio:${n}`, { ...punto(n), ...datos });
  const reloj = s => `${s >= 3600 ? `${Math.floor(s / 3600)}:${String(Math.floor(s / 60 % 60)).padStart(2, "0")}` : Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const megas = bytes => bytes > 1e9 ? `${(bytes / 1e9).toFixed(1).replace(".", ",")} GB` : `${Math.round(bytes / 1e6)} MB`;
  const relleno = trazo => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${trazo}</svg>`;
  const linea = trazo => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${trazo}</svg>`;
  const play = relleno('<path d="M7 4.5v15L20 12Z"/>'), pausa = relleno('<path d="M6 4.5h4.5v15H6zM13.5 4.5H18v15h-4.5z"/>');
  const bajar = linea('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'), hecho = linea('<path d="m5 13 4 4L19 7"/>'), aspa = linea('<path d="M6 6l12 12M18 6 6 18"/>');

  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

  // Copia para abrir sin conexión lo que sw.js aún no haya visto pasar en la primera visita.
  const copiar = async respuesta => "caches" in window && caches.open("opogina-escuchar").then(caja => caja.put(respuesta.url.split("?")[0], respuesta)).catch(() => {});
  let catalogo;
  try {
    const respuesta = await fetch(`${almacen}catalogo.json`);
    if (!respuesta.ok) throw new Error(respuesta.status);
    copiar(respuesta.clone());
    catalogo = await respuesta.json();
  } catch (error) { $("#estado").textContent = "No se han podido cargar los audios. Comprueba tu conexión y recarga la página."; return; }

  const abrirCaja = () => "caches" in window ? caches.open("opogina-audio") : Promise.reject(new Error("Sin caché"));
  const guardados = new Set(await abrirCaja().then(caja => caja.keys()).then(claves => claves.map(peticion => peticion.url)).catch(() => []));
  const bajando = new Map();
  // Copias de una versión anterior del audio: se pueden escuchar, pero sus tiempos ya no valen para intercalar la normativa.
  const viejas = new Set();
  abrirCaja().then(async caja => {
    for (const { voces } of Object.values(catalogo)) for (const { url, peso } of Object.values(voces)) {
      if (guardados.has(url) && (await (await caja.match(url)).blob()).size !== peso) viejas.add(url);
    }
  }).catch(() => {});

  // La voz se guarda como texto, igual que en la página del tema.
  let voz = "hombre";
  try { voz = localStorage.getItem("opogina-geh:voz"); } catch (error) { /* Se usa la de hombre. */ }
  if (!["hombre", "mujer"].includes(voz)) voz = "hombre";
  let normativas;
  fetch(`${almacen}voces.json`).then(respuesta => respuesta.json()).then(lista => { normativas = lista.normativa; }).catch(() => {});
  const temas = () => Object.keys(catalogo).map(Number).filter(n => catalogo[n].voces[voz]).sort((a, b) => a - b);
  const genero = () => voz === "mujer" ? "femenina" : "masculina"; // «hombre» y «mujer» son los nombres de los archivos.
  const ficha = n => catalogo[n].voces[voz];

  const barra = document.createElement("section");
  barra.className = "audio-bar";
  barra.hidden = true;
  barra.setAttribute("aria-label", "Reproductor");
  barra.innerHTML = `
    <input type="range" class="audio-progress" min="0" step="1" value="0" aria-label="Posición del audio">
    <div class="audio-row">
      <button type="button" class="audio-back" aria-label="Retroceder 15 segundos">−15</button>
      <button type="button" class="audio-play" aria-label="Reproducir">${play}</button>
      <button type="button" class="audio-forward" aria-label="Avanzar 30 segundos">+30</button>
      <span class="audio-now"></span>
      <span class="audio-time"></span>
      <select class="audio-speed" aria-label="Velocidad">${[0.8, 1, 1.15, 1.3, 1.5, 1.75, 2].map(v => `<option value="${v}">${String(v).replace(".", ",")}×</option>`).join("")}</select>
    </div>
    <p class="audio-error" role="status"></p>`;
  document.body.append(barra);
  const audio = new Audio();
  audio.preload = "metadata";
  const ley = normativaAudio(audio, () => pintar());
  const callado = () => audio.paused && !ley.suena();
  let actual = 0, vozActual = voz, fuente = "", moviendo = false, quiere = false, intentos = 0, espera, turno = 0, proximo;
  const duracion = () => audio.duration || catalogo[actual]?.voces[vozActual]?.duracion || 0;

  // De la copia guardada si existe; si no, de internet.
  async function direccion(url) {
    if (guardados.has(url)) try {
      const copia = await (await abrirCaja()).match(url);
      if (copia) return URL.createObjectURL(await copia.blob());
      guardados.delete(url);
    } catch (error) { /* Se usa internet. */ }
    return url;
  }
  const soltar = direccion => { if (direccion?.startsWith("blob:")) URL.revokeObjectURL(direccion); };

  async function poner(n, sonar) {
    const mio = ++turno, { url } = ficha(n);
    if (actual && actual !== n) anotar();
    quiere = sonar;
    const lista = proximo?.url === url && proximo.src ? proximo.src : await direccion(url);
    if (proximo && proximo.url !== url) soltar(proximo.src);
    proximo = undefined;
    if (mio !== turno) return soltar(lista);
    const anterior = fuente;
    actual = 0; // Mientras cambia el audio no se apunta ninguna posición.
    fuente = audio.src = lista;
    soltar(anterior);
    actual = n;
    vozActual = voz;
    intentos = 0;
    ley.preparar(undefined, voz);
    fetch(url.replace(/mp3$/, "json")).then(respuesta => respuesta.json()).then(({ aula }) => { if (mio === turno) { ley.preparar(viejas.has(url) ? undefined : aula, vozActual, normativas); if (quiere) ley.cargar(); } }).catch(() => {});
    const { segundo = 0, velocidad = 1 } = { ...punto(n), velocidad: leer("opogina-geh:velocidad", punto(n).velocidad || 1) };
    if (segundo > 5 && segundo < ficha(n).duracion - 15) audio.currentTime = segundo;
    audio.defaultPlaybackRate = audio.playbackRate = velocidad;
    barra.querySelector(".audio-speed").value = String(velocidad);
    guardar("opogina-geh:ultimo", { tema: n });
    barra.hidden = false;
    document.body.classList.add("has-audio");
    $(".audio-now").textContent = `Tema ${n}. ${catalogo[n].titulo}`;
    if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: `Tema ${n}. ${catalogo[n].titulo}`, artist: "OPÓgina GEH", album: catalogo[n].bloque, artwork: [{ src: new URL(`assets/audio/tema-${n}.jpg`, location.href).href, sizes: "640x640", type: "image/jpeg" }] });
    pintar();
    if (sonar) sonarYa();
  }

  function sonarYa() {
    quiere = true;
    $(".audio-error").textContent = "";
    if (ley.activa()) return ley.seguir();
    if (audio.error) return recuperar();
    ley.cargar();
    audio.play().catch(error => {
      if (error.name === "NotAllowedError") { quiere = false; $(".audio-error").textContent = "Pulsa el botón de reproducir para empezar."; }
    });
  }
  function parar() { quiere = false; clearTimeout(espera); ley.parar(); audio.pause(); }
  const alternar = () => callado() ? sonarYa() : parar();

  // Si se corta la conexión, vuelve a cargar el audio por el mismo segundo, cada vez con más espera.
  function recuperar() {
    if (!actual || !quiere) return;
    clearTimeout(espera);
    $(".audio-error").textContent = "Se ha cortado la conexión. Seguirá por el mismo punto en cuanto vuelva.";
    espera = setTimeout(async () => {
      const segundo = punto(actual).segundo || 0, anterior = fuente, mio = turno;
      const nueva = await direccion(catalogo[actual].voces[vozActual].url);
      if (mio !== turno || !quiere) return soltar(nueva);
      fuente = audio.src = nueva;
      soltar(anterior);
      audio.currentTime = segundo;
      sonarYa();
    }, Math.min(30000, 1000 * 2 ** intentos++));
  }

  const anotar = () => { if (actual && audio.currentTime > 1) apuntar(actual, { segundo: audio.currentTime }); };
  const ir = segundo => { audio.currentTime = Math.min(Math.max(0, segundo), Math.max(0, duracion() - 1)); anotar(); situar(); tiempo(); };
  const vecino = paso => { const lista = temas(); return paso > 0 ? lista.find(n => n > actual) : lista.findLast(n => n < actual); };
  const pasar = paso => { if (paso < 0 && audio.currentTime > 5) return ir(0); const n = vecino(paso); if (n) poner(n, true); };

  function situar() {
    if (!("mediaSession" in navigator) || !navigator.mediaSession.setPositionState || !audio.duration) return;
    try { navigator.mediaSession.setPositionState({ duration: audio.duration, position: Math.min(audio.currentTime, audio.duration), playbackRate: audio.playbackRate }); } catch (error) { /* Dato no admitido. */ }
  }
  function tiempo() {
    const total = duracion(), ahora = audio.currentTime, rango = $(".audio-progress");
    rango.max = Math.floor(total);
    if (!moviendo) rango.value = ahora;
    rango.setAttribute("aria-valuetext", `${reloj(ahora)} de ${reloj(total)}`);
    $(".audio-time").textContent = `${reloj(ahora)} / ${reloj(total)}`;
    const avance = document.querySelector(`.listen-row[data-tema="${actual}"] progress`);
    if (avance) { avance.hidden = ahora < 5; avance.value = ahora; }
  }

  const texto = n => {
    const { segundo = 0 } = punto(n), { duracion, peso } = ficha(n);
    return segundo > 5 ? `Quedan ${Math.max(1, Math.round((duracion - segundo) / 60))} min` : `${Math.round(duracion / 60)} min · ${megas(peso)}`;
  };
  function botonGuardar(n) {
    const { url } = ficha(n), va = bajando.get(url);
    if (va) return `<button type="button" class="listen-save" data-hacer="cancelar" aria-label="Cancelar la descarga del tema ${n}">${aspa}<span>${va.parte} %</span></button>`;
    return guardados.has(url)
      ? `<button type="button" class="listen-save is-saved" data-hacer="borrar" aria-label="Tema ${n} guardado. Quitar del dispositivo">${hecho}<span>Guardado</span></button>`
      : `<button type="button" class="listen-save" data-hacer="guardar" aria-label="Guardar el tema ${n} en este dispositivo">${bajar}<span>Guardar</span></button>`;
  }
  function pintar() {
    const lista = temas(), suena = !callado() && vozActual === voz;
    for (const boton of document.querySelectorAll("[data-voz]")) boton.setAttribute("aria-pressed", String(boton.dataset.voz === voz));
    const bloques = [...new Set(lista.map(n => catalogo[n].bloque))];
    $("#lista").innerHTML = bloques.map(bloque => `<h2 class="listen-block">${bloque}</h2><ul class="listen-list">${lista.filter(n => catalogo[n].bloque === bloque).map(n => {
      const este = n === actual && suena, { segundo = 0 } = punto(n);
      return `<li class="listen-row${n === actual ? " is-current" : ""}" data-tema="${n}">
        <button type="button" class="listen-play" data-hacer="sonar" aria-label="${este ? "Pausar" : "Reproducir"} el tema ${n}">${este ? pausa : play}</button>
        <div><a href="apuntes/tema-${n}.html" target="_blank" rel="noopener">${n}. ${catalogo[n].titulo}</a><small>${texto(n)}</small><progress max="${ficha(n).duracion}" value="${segundo}" aria-hidden="true"${segundo > 5 ? "" : " hidden"}></progress></div>
        ${botonGuardar(n)}</li>`;
    }).join("")}</ul>`).join("");
    const enCasa = lista.filter(n => guardados.has(ficha(n).url)), faltan = lista.filter(n => !guardados.has(ficha(n).url));
    $("#estado").textContent = `${lista.length} de los 72 temas ya grabados con voz ${genero()}. ${enCasa.length ? `Guardados aquí: ${enCasa.length} (${megas(enCasa.reduce((suma, n) => suma + ficha(n).peso, 0))}).` : "Los demás se añaden a medida que se graban."}`;
    const todos = $("#guardar-todos");
    todos.disabled = !faltan.length;
    todos.textContent = bajando.size ? "Cancelar las descargas" : faltan.length ? `Guardar ${enCasa.length ? "los que faltan" : "todos"} (${megas(faltan.reduce((suma, n) => suma + ficha(n).peso, 0))})` : "Todos guardados";
    const podcast = `${almacen}podcast-${voz}.xml`, sinHttps = podcast.replace("https://", "");
    $("#direccion").textContent = podcast;
    $("#voz-podcast").textContent = genero();
    $("#caratula").src = `assets/audio/podcast-mini-${voz}.jpg`;
    $('[data-app="antennapod"]').href = `https://antennapod.org/deeplink/subscribe?url=${encodeURIComponent(podcast)}&title=${encodeURIComponent("OPÓgina GEH")}`;
    $('[data-app="apple"]').href = `podcast://${sinHttps}`;
    $('[data-app="pocket"]').href = `pktc://subscribe/${sinHttps}`;
    $(".audio-play").innerHTML = callado() ? play : pausa;
    $(".audio-play").setAttribute("aria-label", callado() ? "Reproducir" : "Pausar");
    seguir();
    tiempo();
  }
  function seguir() {
    const { tema } = leer("opogina-geh:ultimo", {}), caja = $("#seguir");
    caja.hidden = !tema || !catalogo[tema]?.voces[voz] || !callado();
    if (!caja.hidden) caja.innerHTML = `<img src="assets/audio/tema-${tema}.jpg" width="92" height="92" alt=""><div><p>Lo último que has escuchado</p><strong>Tema ${tema}. ${catalogo[tema].titulo}</strong><button type="button">${play}<span>${punto(tema).segundo > 5 ? `Seguir en ${reloj(punto(tema).segundo)}` : "Reproducir"}</span></button></div>`;
  }

  // Descarga completa a Cache Storage, con el porcentaje. Pide al navegador que no borre los datos por su cuenta.
  async function guardarTema(n) {
    const { url, peso } = ficha(n);
    if (guardados.has(url) || bajando.has(url)) return;
    const control = new AbortController(), va = { parte: 0, control };
    bajando.set(url, va);
    pintar();
    try {
      navigator.storage?.persist?.().catch(() => {});
      const respuesta = await fetch(url, { signal: control.signal });
      if (!respuesta.ok) throw new Error(respuesta.status);
      const lector = respuesta.body.getReader(), trozos = [];
      for (let llevo = 0; ;) {
        const { done, value } = await lector.read();
        if (done) break;
        trozos.push(value);
        llevo += value.length;
        const parte = Math.min(99, Math.floor(llevo / peso * 100));
        if (parte !== va.parte) { va.parte = parte; const rotulo = document.querySelector(`.listen-row[data-tema="${n}"] [data-hacer="cancelar"] span`); if (rotulo && ficha(n).url === url) rotulo.textContent = `${parte} %`; }
      }
      const archivo = new Blob(trozos, { type: "audio/mpeg" });
      const total = Number(respuesta.headers.get("content-length"));
      if (total && archivo.size !== total) throw new Error("Descarga incompleta");
      await (await abrirCaja()).put(url, new Response(archivo, { headers: { "Content-Type": "audio/mpeg", "Content-Length": String(archivo.size) } }));
      guardados.add(url);
      fetch(`assets/audio/tema-${n}.jpg`).then(imagen => imagen.ok && copiar(imagen)).catch(() => {});
    } finally { bajando.delete(url); pintar(); }
  }
  const avisar = error => {
    if (error.name === "AbortError") return;
    $("#estado").textContent = error.name === "QuotaExceededError" ? "No queda espacio en el dispositivo para guardar más temas." : "No se ha podido guardar el tema. Comprueba tu conexión e inténtalo otra vez.";
  };
  async function guardarTodos() {
    if (bajando.size) { cola = false; for (const { control } of bajando.values()) control.abort(); return; }
    cola = true;
    for (const n of temas()) {
      if (!cola) return;
      try { await guardarTema(n); } catch (error) { avisar(error); return; }
    }
  }
  let cola = false;

  $("#lista").addEventListener("click", async evento => {
    const boton = evento.target.closest("[data-hacer]");
    if (!boton) return;
    const n = Number(boton.closest("[data-tema]").dataset.tema), { url } = ficha(n);
    const hacer = boton.dataset.hacer;
    if (hacer === "sonar") return n === actual && vozActual === voz ? alternar() : poner(n, true);
    if (hacer === "guardar") await guardarTema(n).catch(avisar);
    if (hacer === "cancelar") { cola = false; bajando.get(url)?.control.abort(); }
    if (hacer === "borrar") { await (await abrirCaja()).delete(url); guardados.delete(url); pintar(); }
    document.querySelector(`[data-tema="${n}"] .listen-save`)?.focus({ preventScroll: true });
  });
  $("#seguir").addEventListener("click", evento => {
    if (!evento.target.closest("button")) return;
    const { tema } = leer("opogina-geh:ultimo", {});
    if (tema === actual && vozActual === voz) sonarYa(); else poner(tema, true);
  });
  $("#guardar-todos").addEventListener("click", guardarTodos);
  for (const boton of document.querySelectorAll("[data-voz]")) boton.addEventListener("click", () => {
    voz = boton.dataset.voz;
    try { localStorage.setItem("opogina-geh:voz", voz); } catch (error) { /* La elección dura esta visita. */ }
    pintar();
  });
  $("#copiar").addEventListener("click", async evento => {
    const boton = evento.currentTarget.firstChild;
    try { await navigator.clipboard.writeText($("#direccion").textContent); boton.data = "Enlace copiado "; } catch (error) { getSelection().selectAllChildren($("#direccion")); boton.data = "Enlace seleccionado "; }
    setTimeout(() => { boton.data = "Copiar el enlace "; }, 2000);
  });
  $("#compartir").hidden = !navigator.share;
  $("#compartir").addEventListener("click", () => navigator.share({ title: "OPÓgina GEH en pódcast", url: $("#direccion").textContent }).catch(() => {}));
  const comunidad = $("#comunidad");
  comunidad.append(...territorios.map(([codigo, nombre]) => new Option(nombre, codigo)));
  try { comunidad.value = localStorage.getItem("opogina-geh:comunidad") || ""; } catch (error) { /* Solo la estatal. */ }
  comunidad.addEventListener("change", () => { try { localStorage.setItem("opogina-geh:comunidad", comunidad.value); } catch (error) { /* Sin almacenamiento, no se puede recordar. */ } if (!callado()) ley.cargar(); });
  $(".audio-play").addEventListener("click", alternar);
  $(".audio-back").addEventListener("click", () => ir(audio.currentTime - 15));
  $(".audio-forward").addEventListener("click", () => ir(audio.currentTime + 30));
  $(".audio-progress").addEventListener("input", evento => { moviendo = true; $(".audio-time").textContent = `${reloj(evento.target.value)} / ${reloj(duracion())}`; });
  $(".audio-progress").addEventListener("change", evento => { moviendo = false; ir(Number(evento.target.value)); });
  $(".audio-speed").addEventListener("change", evento => { audio.defaultPlaybackRate = audio.playbackRate = Number(evento.target.value); guardar("opogina-geh:velocidad", audio.playbackRate); situar(); });

  let apuntado = 0;
  audio.addEventListener("timeupdate", () => {
    tiempo();
    if (Math.abs(audio.currentTime - apuntado) > 4) { apuntado = audio.currentTime; anotar(); }
    // Un minuto antes de acabar prepara el siguiente, para enlazarlos aunque la pantalla esté apagada.
    if (actual && !proximo && audio.duration - audio.currentTime < 60) {
      const n = vecino(1);
      if (n) { const { url } = ficha(n), hueco = proximo = { url, src: undefined }; direccion(url).then(src => { if (proximo === hueco) hueco.src = src; else soltar(src); }); }
    }
  });
  audio.addEventListener("playing", () => { intentos = 0; $(".audio-error").textContent = ""; });
  for (const tipo of ["play", "pause"]) audio.addEventListener(tipo, () => { if (tipo === "pause") anotar(); if ("mediaSession" in navigator) navigator.mediaSession.playbackState = callado() ? "paused" : "playing"; pintar(); });
  for (const tipo of ["loadedmetadata", "ratechange", "seeked", "play"]) audio.addEventListener(tipo, situar);
  audio.addEventListener("error", () => { if (audio.error && actual) recuperar(); });
  audio.addEventListener("ended", () => {
    const n = vecino(1);
    apuntar(actual, { segundo: 0 });
    if (n) { const acabado = actual; if (proximo && !proximo.src) proximo = undefined; actual = 0; poner(n, true).catch(() => { actual = acabado; }); } else { quiere = false; pintar(); }
  });
  addEventListener("online", () => { if (quiere && callado()) { intentos = 0; recuperar(); } });
  addEventListener("pagehide", anotar);
  document.addEventListener("visibilitychange", () => { if (document.hidden) anotar(); });

  // Botones del coche, de los auriculares y de la pantalla de bloqueo.
  if ("mediaSession" in navigator) for (const [accion, hacer] of Object.entries({
    play: sonarYa, pause: parar, stop: parar,
    seekbackward: datos => ir(audio.currentTime - (datos.seekOffset || 15)), seekforward: datos => ir(audio.currentTime + (datos.seekOffset || 30)),
    seekto: datos => ir(datos.seekTime), previoustrack: () => pasar(-1), nexttrack: () => pasar(1)
  })) try { navigator.mediaSession.setActionHandler(accion, hacer); } catch (error) { /* Acción no admitida. */ }

  let instalar;
  addEventListener("beforeinstallprompt", evento => { evento.preventDefault(); instalar = evento; $("#instalar").hidden = false; });
  addEventListener("appinstalled", () => { $("#instalar").hidden = true; });
  $("#instalar").addEventListener("click", () => instalar?.prompt());

  // Al volver, el último tema queda cargado en su sitio: basta con pulsar reproducir, también desde el coche.
  const pedido = Number(new URLSearchParams(location.search).get("tema")), ultimo = leer("opogina-geh:ultimo", {}).tema;
  const primero = [pedido, ultimo].find(n => catalogo[n]?.voces[voz]);
  pintar();
  if (primero) poner(primero, false);
})();
