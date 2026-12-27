// Biblioteca: buscador, filtros, marcas de estudio y aviso de audiolibro.
(() => {
  const $ = selector => document.querySelector(selector);
  const llano = texto => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const tarjetas = [...document.querySelectorAll(".library-card")].map(tarjeta => ({
    tarjeta, numero: tarjeta.dataset.tema, texto: llano(tarjeta.textContent)
  }));
  const auriculares = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17v-4a8 8 0 0 1 16 0v4M4 14h4v6H4zM16 14h4v6h-4z"/></svg>';
  let vista = "todos";
  let voces = {};

  function pintar() {
    const palabras = llano($("#buscar").value).split(/\s+/).filter(Boolean);
    const avance = progreso.leer();
    const repasar = marcas.leer().repasar;
    let vistos = 0;
    for (const { tarjeta, numero, texto } of tarjetas) {
      const enVista = { todos: true, audio: Boolean(voces[numero]), pendientes: avance[numero] !== "hecho", marcados: avance[numero] === "plan" || repasar.includes(`tema-${numero}`) }[vista];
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
    vista = "todos";
    $("#buscar").value = "";
    pintar();
  }

  // La cinta significa «para estudiar» o, si el tema ya está estudiado, «para repasar».
  const cinta = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M7 3h10v18l-5-5-5 5z"/></svg>';
  const estado = numero => {
    const avance = progreso.leer()[numero];
    const repasar = marcas.tiene("repasar", `tema-${numero}`);
    return { hecho: avance === "hecho", cinta: repasar || avance === "plan" };
  };

  function ponerMarcas() {
    for (const { tarjeta, numero } of tarjetas) {
      tarjeta.querySelector(".marks")?.remove();
      const portada = tarjeta.querySelector(".library-cover");
      if (!portada.querySelector(".library-ribbon")) {
        portada.insertAdjacentHTML("beforeend", `<span class="library-ribbon"></span><span class="library-seal">${iconosMarca.hecho}</span>`);
      }
      const grupo = document.createElement("div");
      grupo.className = "marks";
      grupo.setAttribute("role", "group");
      grupo.setAttribute("aria-label", `Mis marcas: tema ${numero}`);
      grupo.innerHTML = `<button type="button" data-marca="cinta">${cinta}<span></span></button><button type="button" data-marca="hecho">${iconosMarca.hecho}<span>Estudiado</span></button><span class="marks-status" role="status"></span>`;
      const [botonCinta, botonHecho] = grupo.querySelectorAll("button");
      const reflejar = () => {
        const ahora = estado(numero);
        portada.classList.toggle("con-cinta", ahora.cinta);
        portada.classList.toggle("con-sello", ahora.hecho);
        botonCinta.lastChild.textContent = ahora.hecho ? "Para repasar" : "Para estudiar";
        botonCinta.setAttribute("aria-pressed", String(ahora.cinta));
        botonHecho.setAttribute("aria-pressed", String(ahora.hecho));
      };
      const cambiar = accion => {
        const antes = estado(numero);
        grupo.lastChild.textContent = accion(antes) ? "" : "Tu navegador no permite guardar las marcas.";
        const ahora = estado(numero);
        // Solo se mueve lo que cambia.
        if (antes.cinta !== ahora.cinta) portada.classList.add("mueve-cinta");
        if (antes.hecho !== ahora.hecho) portada.classList.add("mueve-sello");
        reflejar();
        pintar();
      };
      botonCinta.addEventListener("click", () => cambiar(antes => {
        const id = `tema-${numero}`;
        if (antes.hecho) return marcas.poner("repasar", id, !antes.cinta);
        return progreso.poner(numero, antes.cinta ? null : "plan") && (!antes.cinta || marcas.poner("repasar", id, false));
      }));
      botonHecho.addEventListener("click", () => cambiar(antes => progreso.poner(numero, antes.hecho ? "plan" : "hecho")));
      tarjeta.lastElementChild.append(grupo);
      reflejar();
    }
  }

  ponerMarcas();
  for (const boton of document.querySelectorAll("[data-vista]")) boton.addEventListener("click", () => { vista = boton.dataset.vista; pintar(); });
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
  }).catch(() => { $('[data-vista="audio"]').hidden = true; });
})();
