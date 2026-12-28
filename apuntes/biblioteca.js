// Biblioteca: buscador, filtros, marcas de estudio y aviso de audiolibro.
(() => {
  const $ = selector => document.querySelector(selector);
  const llano = texto => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const tarjetas = [...document.querySelectorAll(".library-card")].map(tarjeta => ({
    tarjeta, numero: tarjeta.dataset.tema, texto: llano(tarjeta.textContent)
  }));
  const auriculares = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17v-4a8 8 0 0 1 16 0v4M4 14h4v6H4zM16 14h4v6h-4z"/></svg>';
  // El filtro elegido se mantiene al recargar.
  const claveVista = "opogina-geh:vista-temas";
  const elegir = nueva => { vista = nueva; try { localStorage.setItem(claveVista, vista); } catch (error) { /* Dura esta visita. */ } };
  let vista = "todos";
  try { vista = localStorage.getItem(claveVista) || vista; } catch (error) { /* Se empieza por todos. */ }
  if (!document.querySelector(`[data-vista="${CSS.escape(vista)}"]`)) vista = "todos";
  let voces;

  function pintar() {
    const palabras = llano($("#buscar").value).split(/\s+/).filter(Boolean);
    const avance = progreso.leer();
    const repasar = marcas.leer().repasar;
    let vistos = 0;
    for (const { tarjeta, numero, texto } of tarjetas) {
      const enVista = { todos: true, audio: !voces || Boolean(voces[numero]), pendientes: avance[numero] !== "hecho", repasar: repasar.includes(`tema-${numero}`) }[vista];
      const coincide = palabras.every(palabra => /^\d+$/.test(palabra) && palabra <= 72 ? numero === String(Number(palabra)) : texto.includes(palabra));
      tarjeta.hidden = !(enVista && coincide);
      if (!tarjeta.hidden) vistos++;
    }
    for (const bloque of document.querySelectorAll(".library-block")) bloque.hidden = !bloque.querySelector(".library-card:not([hidden])");
    for (const boton of document.querySelectorAll("[data-vista]")) boton.setAttribute("aria-pressed", String(boton.dataset.vista === vista));
    const hechos = Object.values(avance).filter(estado => estado === "hecho").length;
    $("#cuenta").textContent = vistos
      ? `${vistos === 1 ? "1 tema" : `${vistos} temas`} a la vista. Has estudiado ${hechos} de 72.`
      : "No hay ningún tema así. Prueba con otra palabra o pulsa «Todos».";
  }

  function mostrarTodo() {
    elegir("todos");
    $("#buscar").value = "";
    pintar();
  }

  function ponerMarcas() {
    for (const libro of tarjetas) {
      const { tarjeta, numero } = libro;
      libro.pintar ||= crearLibro(tarjeta.querySelector(".library-cover img"), Number(numero));
      libro.pintar();
      tarjeta.querySelector(".marks")?.remove();
      tarjeta.lastElementChild.append(crearMarcas({ id: `tema-${numero}`, tema: numero, nombre: `tema ${numero}`, alCambiar: () => { libro.pintar(true); pintar(); } }));
    }
  }

  ponerMarcas();
  for (const boton of document.querySelectorAll("[data-vista]")) boton.addEventListener("click", () => { elegir(boton.dataset.vista); pintar(); });
  // Un bloque oculto por el filtro no se podría alcanzar desde los accesos de arriba.
  for (const enlace of document.querySelectorAll(".library-jump a")) enlace.addEventListener("click", mostrarTodo);
  $("#buscar").addEventListener("input", pintar);
  $(".library-tools").hidden = false;
  pintar();
  addEventListener("pageshow", evento => { if (evento.persisted) { ponerMarcas(); pintar(); } });

  fetch("https://fcallejah.github.io/opogina-audios/voces.json").then(respuesta => respuesta.json()).then(lista => {
    voces = lista;
    for (const { tarjeta, numero } of tarjetas) {
      if (!voces[numero]) continue;
      const aviso = document.createElement("span");
      aviso.className = "library-audio";
      aviso.innerHTML = `${auriculares}Audiolibro`;
      tarjeta.querySelector(".library-number").append(aviso);
    }
    pintar();
  }).catch(() => { $('[data-vista="audio"]').hidden = true; if (vista === "audio") { vista = "todos"; pintar(); } });
})();
