const selector = document.querySelector("#territory");
const nombre = document.querySelector("#territory-name");
const resumen = document.querySelector("#territory-summary");
const enlaceDocumentos = document.querySelector("#territory-link");
const mapa = document.querySelector("#map");
const anoMapa = document.querySelector("#map-year");
const anos = document.querySelector("#years");
const titulo = document.querySelector("#selection-title");
const descripcion = document.querySelector("#selection-description");
const documentos = document.querySelector("#documents");
let anoSeleccionado = 0; // 0: ningún año elegido.

for (const [codigo, comunidad] of territorios) {
  const total = buscar(codigo).length;
  const option = document.createElement("option");
  option.value = codigo;
  option.textContent = total ? `${comunidad} (${total})` : comunidad;
  selector.append(option);
}

for (let ano = 2026; ano >= 1994; ano--) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "year-button";
  button.dataset.year = ano;
  button.textContent = ano;
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => {
    anoSeleccionado = ano === anoSeleccionado ? 0 : ano; // Pulsar el año elegido lo quita.
    guardarSeleccion();
    actualizar();
  });
  anos.append(button);
}

// La comunidad y el año elegidos van en la dirección: se mantienen al recargar y se pueden compartir. Desde otra página se entra sin nada elegido.
function guardarSeleccion() {
  const url = new URL(location.href);
  for (const [campo, valor] of Object.entries({ ccaa: selector.value, ano: anoSeleccionado })) valor ? url.searchParams.set(campo, valor) : url.searchParams.delete(campo);
  history.replaceState(null, "", url);
  mantenerEnlace();
}
// El enlace del menú a esta misma página también conserva la selección.
function mantenerEnlace() {
  const enlace = document.querySelector('.topbar a[aria-current="page"]');
  if (enlace) enlace.href = `almacen.html${location.search}`;
}
function recuperarSeleccion() {
  try { localStorage.removeItem("opogina-geh:almacen"); } catch (error) { /* Sin almacenamiento no hay nada que quitar. */ }
  const datos = Object.fromEntries(new URLSearchParams(location.search));
  if (territorios.some(([codigo]) => codigo === datos.ccaa)) selector.value = datos.ccaa;
  if (anos.querySelector(`[data-year="${Number(datos.ano)}"]`)) anoSeleccionado = Number(datos.ano);
  mantenerEnlace();
}

function buscar(codigo, ano) {
  return examenes.filter(item => (!codigo || item.ccaa === codigo) && (!ano || item.ano === ano));
}

function contar(total) {
  return `${total} ${total === 1 ? "documento" : "documentos"}`;
}

// El año ya está en la cabecera de la tarjeta: solo se repite si la convocatoria es de otro año.
function convocatoriaSinAno(item) {
  return item.convocatoria?.replace(new RegExp(`^(Proceso selectivo|Proceso de estabilización|Convocatoria) ${item.ano}(?= ·|$)`), (_, tipo) => tipo === "Convocatoria" ? "" : tipo).replace(/^ · /, "");
}

function crearFicha(item, nivel) {
  const article = document.createElement("article");
  article.className = "stored-document";
  const heading = document.createElement(nivel);
  heading.textContent = item.titulo;
  const details = document.createElement("p");
  details.textContent = [convocatoriaSinAno(item), item.tribunal, item.tipo, item.fuente.tipo].filter(Boolean).join(" · ");
  const links = document.createElement("div");
  links.className = "document-links";
  if (item.drive) {
    links.append(...enlacesExamen(item));
  }
  const sourceLink = document.createElement("a");
  sourceLink.href = item.fuente.url;
  sourceLink.textContent = "Ver fuente original";
  sourceLink.target = "_blank";
  sourceLink.rel = "noopener noreferrer";
  links.append(sourceLink);
  article.append(heading, details, links);
  if (item.nota) {
    const note = document.createElement("p");
    note.textContent = item.nota;
    article.append(note);
  }
  if (item.temario) {
    const mapping = document.createElement("p");
    mapping.textContent = `Clasificación orientativa: ${item.temario}`;
    article.append(mapping);
  }
  return article;
}

// Una tarjeta por comunidad o por año: la cabecera se pliega y todo lo suyo queda dentro.
function crearGrupo(texto, propios) {
  const tarjeta = document.createElement("details");
  tarjeta.className = "document-set";
  tarjeta.open = true;
  const cabecera = document.createElement("summary");
  const rotulo = document.createElement("h4");
  rotulo.textContent = texto;
  const cuantos = document.createElement("span");
  cuantos.textContent = contar(propios.length);
  cabecera.append(rotulo, cuantos);
  tarjeta.append(cabecera, ...propios.map(item => crearFicha(item, "h5")));
  return tarjeta;
}

function actualizar() {
  const codigo = selector.value;
  const territorio = territorios.find(item => item[0] === codigo);
  const ambito = territorio ? territorio[1] : "Todos los territorios";
  const encontrados = buscar(codigo, anoSeleccionado);
  const sinElegir = !codigo && !anoSeleccionado;

  nombre.textContent = ambito;
  anoMapa.textContent = anoSeleccionado || "algún año";
  document.querySelector(".map-others").hidden = !anoSeleccionado;
  enlaceDocumentos.hidden = !encontrados.length || sinElegir;
  if (!anoSeleccionado && encontrados.length) {
    resumen.textContent = sinElegir ? "Elige una comunidad o un año para ver sus documentos." : `${contar(encontrados.length)} entre todos los años.`;
  } else if (encontrados.length) {
    resumen.textContent = `${contar(encontrados.length)} en ${anoSeleccionado}.`;
  } else {
    const otrosAnos = [...new Set(buscar(codigo).map(item => item.ano))].sort((a, b) => b - a);
    resumen.textContent = `Pendiente de documentar${anoSeleccionado ? ` en ${anoSeleccionado}` : ""}.${otrosAnos.length ? ` Hay documentos en: ${otrosAnos.join(", ")}.` : ""}`;
  }

  mapa.querySelectorAll("path[data-community]").forEach(path => {
    const region = territorios.find(item => item[0] === path.dataset.community)[1];
    const disponibles = buscar(path.dataset.community, anoSeleccionado).length;
    const deOtros = !disponibles && buscar(path.dataset.community).length;
    const etiqueta = `${region}: ${disponibles ? `${contar(disponibles)}${anoSeleccionado ? ` en ${anoSeleccionado}` : ""}` : deOtros ? `${contar(deOtros)} de otros años` : "pendiente de documentar"}`;
    path.classList.toggle("has-records", disponibles > 0);
    path.classList.toggle("has-others", deOtros > 0);
    path.setAttribute("aria-pressed", String(path.dataset.community === codigo));
    path.setAttribute("aria-label", etiqueta);
    path.querySelector("title").textContent = etiqueta;
  });
  document.querySelectorAll("[data-city]").forEach(button => {
    button.classList.toggle("has-records", buscar(button.dataset.city).length > 0);
    button.setAttribute("aria-pressed", String(button.dataset.city === codigo));
  });
  anos.querySelectorAll("button").forEach(button => {
    const ano = Number(button.dataset.year);
    const disponibles = buscar(codigo, ano).length;
    button.classList.toggle("has-records", disponibles > 0);
    button.setAttribute("aria-pressed", String(ano === anoSeleccionado));
    button.setAttribute("aria-label", `${ano}: ${disponibles ? contar(disponibles) : "pendiente de documentar"}`);
  });

  titulo.textContent = sinElegir ? "Elige una comunidad o un año." : `${ambito} · ${anoSeleccionado || "todos los años"}`;
  documentos.replaceChildren();
  if (sinElegir) {
    descripcion.textContent = `Hay ${contar(encontrados.length)} en el archivo. Aquí aparecerán los que elijas.`;
    return;
  }
  if (!encontrados.length) {
    descripcion.textContent = "Pendiente de documentar. Todavía no hemos incorporado fuentes para este año; esto no indica si hubo convocatoria.";
    return;
  }
  descripcion.textContent = `${encontrados.length} ${encontrados.length === 1 ? "documento registrado" : "documentos registrados"}. Consulta la fuente y el contexto de cada prueba.`;
  if (territorio && !anoSeleccionado) {
    for (const ano of [...new Set(encontrados.map(item => item.ano))].sort((a, b) => b - a)) {
      const propios = encontrados.filter(item => item.ano === ano);
      documentos.append(crearGrupo(`${ambito} ${ano}`, propios));
    }
    return;
  }
  if (territorio) {
    documentos.append(crearGrupo(`${ambito} ${anoSeleccionado}`, encontrados));
    return;
  }
  for (const [id, comunidad] of territorios) {
    const propios = encontrados.filter(item => item.ccaa === id);
    if (!propios.length) continue;
    documentos.append(crearGrupo(`${comunidad} ${anoSeleccionado}`, propios));
  }
}

// Si el territorio no tiene nada en el año elegido, se muestran todos sus años.
function elegirTerritorio(codigo) {
  selector.value = codigo;
  if (codigo && anoSeleccionado && !buscar(codigo, anoSeleccionado).length) anoSeleccionado = 0;
  guardarSeleccion();
  actualizar();
}
selector.addEventListener("change", () => elegirTerritorio(selector.value));
document.querySelectorAll("[data-city]").forEach(button => {
  button.addEventListener("click", () => {
    elegirTerritorio(button.dataset.city);
  });
});

async function cargarMapa() {
  try {
    const response = await fetch("assets/spainLow.svg");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = await response.text();
    const parsed = new DOMParser().parseFromString(text, "image/svg+xml");
    if (parsed.querySelector("parsererror") || parsed.documentElement.localName !== "svg") {
      throw new Error("SVG no válido");
    }
    const svg = document.importNode(parsed.documentElement, true);
    svg.setAttribute("aria-label", "Selecciona una comunidad autónoma");
    svg.setAttribute("viewBox", "350 40 620 580");
    const canarias = svg.querySelector("#ES-CN");
    canarias.setAttribute("transform", "translate(390 -310)");
    const recuadro = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    recuadro.setAttribute("x", "380");
    recuadro.setAttribute("y", "500");
    recuadro.setAttribute("width", "220");
    recuadro.setAttribute("height", "110");
    recuadro.setAttribute("fill", "none");
    recuadro.setAttribute("stroke", "#cddbd0");
    recuadro.setAttribute("stroke-width", "2");
    recuadro.setAttribute("aria-hidden", "true");
    svg.insertBefore(recuadro, canarias);
    const credit = svg.querySelector("#amcharts-credit");
    if (credit) credit.setAttribute("transform", "translate(0 -320)");
    svg.querySelectorAll("path[id]").forEach(path => {
      const region = territorios.find(item => item[0] === path.id);
      if (!region) return;
      path.dataset.community = region[0];
      path.setAttribute("role", "button");
      path.setAttribute("tabindex", "0");
      path.prepend(document.createElementNS("http://www.w3.org/2000/svg", "title"));
      function elegir() {
        elegirTerritorio(region[0]);
      }
      path.addEventListener("click", elegir);
      path.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          elegir();
        }
      });
    });
    mapa.replaceChildren(svg);
    actualizar();
  } catch (error) {
    console.error("No se ha podido cargar el mapa:", error);
    mapa.textContent = "No se ha podido cargar el mapa. Puedes elegir una comunidad en la lista.";
  } finally {
    mapa.setAttribute("aria-busy", "false");
  }
}

recuperarSeleccion();
actualizar();
cargarMapa();
