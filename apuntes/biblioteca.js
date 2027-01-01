// Biblioteca: buscador de títulos y de todo el texto, filtros, marcas de estudio y aviso de audiolibro.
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
  if (location.hash) vista = "todos"; // Desde la portada se llega a un bloque concreto.
  let voces;

  // El texto de los temas (herramientas/buscador.py) se pide al usar el buscador, no antes.
  let indice, pedido;
  const pedirIndice = () => pedido ??= fetch("indice.json", { cache: "no-cache" }).then(respuesta => respuesta.json()).then(temas => {
    indice = temas.map(([numero, titulo, partes]) => ({
      numero, titulo,
      parrafos: partes.flatMap(([ancla, apartado, textos]) => textos.map(texto => ({ ancla, apartado, texto, plano: plano(texto) })))
    }));
    pintar();
  }).catch(() => { pedido = undefined; });
  // Igual que llano, pero sin cambiar de longitud: así cada letra está en el mismo sitio que en el original.
  const plano = texto => [...texto].map(letra => { const base = llano(letra); return base.length === letra.length ? base : letra; }).join("");
  const escapar = texto => texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // «Alfonso X» no debe dar con «Alfonso XII»: los números romanos y las palabras cortas se buscan enteros; las demás, por el comienzo.
  const pieza = palabra => `${escapar(palabra)}${palabra.length < 4 || /^[ivxlcdm]+$/.test(palabra) ? "(?![\\p{L}\\p{N}])" : ""}`;
  const patron = cuerpo => new RegExp(`(?<![\\p{L}\\p{N}])${cuerpo}`, "gu");

  function buscarDentro(consulta) {
    const palabras = plano(consulta).match(/[\p{L}\p{N}]+/gu) || [];
    if (!palabras.length || palabras.join("").length < 3) return [];
    const frase = patron(palabras.map(pieza).join("[^\\p{L}\\p{N}]+"));
    const sueltas = palabras.filter(palabra => palabra.length > 2 || palabras.length === 1).map(palabra => patron(pieza(palabra)));
    const casos = (texto, buscado) => [...texto.matchAll(buscado)].map(caso => [caso.index, caso.index + caso[0].length]);
    // Primero, la expresión completa. Si no está en ningún tema, párrafos con todas las palabras.
    const mirar = acierto => indice.map(tema => {
      const aciertos = tema.parrafos.map(parrafo => ({ parrafo, marcas: acierto(parrafo.plano) })).filter(({ marcas }) => marcas.length);
      return { ...tema, aciertos, veces: aciertos.reduce((suma, { marcas }) => suma + marcas.length, 0) };
    }).filter(({ aciertos }) => aciertos.length);
    let temas = mirar(texto => casos(texto, frase));
    if (!temas.length && sueltas.length > 1) temas = mirar(texto => {
      const todas = sueltas.map(una => casos(texto, una));
      return todas.every(lista => lista.length) ? todas.map(lista => lista[0]).sort(([a], [b]) => a - b) : [];
    });
    return temas.sort((a, b) => b.veces - a.veces || a.numero - b.numero);
  }

  // Un trozo del párrafo alrededor de lo encontrado, con lo buscado en negrita.
  function crearTrozo({ parrafo: { texto, apartado, ancla }, marcas }, numero) {
    const [desde, hasta] = marcas[0];
    let inicio = Math.max(0, desde - 70), fin = Math.min(texto.length, hasta + 110);
    if (inicio) inicio = texto.indexOf(" ", inicio) + 1;
    if (fin < texto.length) fin = Math.max(hasta, texto.lastIndexOf(" ", fin));
    const enlace = document.createElement("a");
    // El navegador baja hasta la frase y la resalta; si no sabe hacerlo, se queda en el apartado.
    enlace.href = `tema-${numero}.html#${ancla}:~:text=${encodeURIComponent(texto.slice(desde, hasta)).replace(/-/g, "%2D")}`;
    const donde = document.createElement("strong");
    donde.textContent = apartado;
    const frase = document.createElement("span");
    let punto = inicio;
    if (inicio) frase.append("… ");
    for (const [a, b] of marcas.filter(([a, b]) => a >= inicio && b <= fin)) {
      if (a < punto) continue;
      const marca = document.createElement("mark");
      marca.textContent = texto.slice(a, b);
      frase.append(texto.slice(punto, a), marca);
      punto = b;
    }
    frase.append(texto.slice(punto, fin), fin < texto.length ? " …" : "");
    enlace.append(donde, frase);
    return enlace;
  }

  function pintarDentro(consulta, enVista) {
    const caja = $("#dentro");
    const soloNumero = /^\s*\d{1,2}\s*$/.test(consulta);
    if (!consulta.trim() || soloNumero || !indice) { caja.hidden = true; return 0; }
    const temas = buscarDentro(consulta).filter(({ numero }) => enVista(String(numero)));
    caja.hidden = !temas.length;
    $("#dentro-cuantos").textContent = `${temas.length === 1 ? "1 tema" : `${temas.length} temas`}`;
    $("#dentro-lista").replaceChildren(...temas.map(({ numero, titulo, aciertos, veces }) => {
      const fila = document.createElement("li");
      const nombre = document.createElement("h3");
      const enlace = document.createElement("a");
      enlace.href = `tema-${numero}.html`;
      enlace.textContent = `Tema ${numero}. ${titulo}`;
      const cuenta = document.createElement("small");
      cuenta.textContent = veces === 1 ? "1 vez" : `${veces} veces`;
      nombre.append(enlace, cuenta);
      fila.append(nombre, ...aciertos.slice(0, 2).map(acierto => crearTrozo(acierto, numero)));
      if (aciertos.length > 2) {
        const mas = document.createElement("details");
        const rotulo = document.createElement("summary");
        rotulo.textContent = aciertos.length === 3 ? "Ver otro párrafo" : `Ver otros ${aciertos.length - 2} párrafos`;
        mas.append(rotulo);
        mas.addEventListener("toggle", () => { if (mas.children.length === 1) mas.append(...aciertos.slice(2).map(acierto => crearTrozo(acierto, numero))); });
        fila.append(mas);
      }
      return fila;
    }));
    return temas.length;
  }

  function pintar() {
    const consulta = $("#buscar").value;
    const palabras = llano(consulta).split(/\s+/).filter(Boolean);
    const avance = progreso.leer();
    const repasar = marcas.leer().repasar;
    let vistos = 0;
    const enVista = numero => ({ todos: true, audio: !voces || Boolean(voces[numero]), pendientes: avance[numero] !== "hecho", repasar: repasar.includes(`tema-${numero}`) })[vista];
    const dentro = pintarDentro(consulta, enVista);
    for (const { tarjeta, numero, texto } of tarjetas) {
      const coincide = palabras.every(palabra => /^\d+$/.test(palabra) && palabra <= 72 ? numero === String(Number(palabra)) : texto.includes(palabra));
      tarjeta.hidden = !(enVista(numero) && coincide);
      if (!tarjeta.hidden) vistos++;
    }
    for (const bloque of document.querySelectorAll(".library-block")) bloque.hidden = !bloque.querySelector(".library-card:not([hidden])");
    for (const boton of document.querySelectorAll("[data-vista]")) boton.setAttribute("aria-pressed", String(boton.dataset.vista === vista));
    const hechos = Object.values(avance).filter(estado => estado === "hecho").length;
    const cuantos = numero => numero === 1 ? "1 tema" : `${numero} temas`;
    $("#cuenta").textContent = dentro
      ? `${vistos ? `En el título de ${cuantos(vistos)}. ` : ""}Dentro del texto de ${cuantos(dentro)}.`
      : vistos ? `${cuantos(vistos)} a la vista. Has estudiado ${hechos} de 72.`
      : consulta.trim() && !indice ? "Buscando dentro de los temas…"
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
  $("#buscar").addEventListener("focus", pedirIndice);
  $("#buscar").addEventListener("input", () => { pedirIndice(); pintar(); });
  // La búsqueda puede venir en la dirección: apuntes/?buscar=Alfonso+X
  $("#buscar").value = new URLSearchParams(location.search).get("buscar") || "";
  if ($("#buscar").value) pedirIndice();
  $("#limpiar").addEventListener("click", mostrarTodo);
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
