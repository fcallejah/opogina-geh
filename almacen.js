const selector = document.querySelector("#territory");
const enlacePracticas = document.querySelector("#practice-link a");
const mapa = document.querySelector("#map");
const anoMapa = document.querySelector("#map-year");
const anos = document.querySelector("#years");
const titulo = document.querySelector("#selection-title");
const descripcion = document.querySelector("#selection-description");
const bajar = document.querySelector("#jump"); // Solo en el móvil, donde los resultados quedan lejos del mapa.
const documentos = document.querySelector("#documents");
let anoSeleccionado = 0; // 0: ningún año elegido.

const zonas = crearZonas({
  selector,
  contar: codigo => buscar(codigo).length,
  // Si lo elegido no tiene nada en ese año, se muestran todos los años.
  alCambiar() {
    if (zonas.valores().length && anoSeleccionado && !elegidos(anoSeleccionado).length) anoSeleccionado = 0;
    guardarSeleccion();
    actualizar();
  }
});
document.querySelector(".finder-place").after(zonas.fichas);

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

// Las comunidades y el año elegidos van en la dirección: se mantienen al recargar y se pueden compartir. Desde otra página se entra sin nada elegido.
function guardarSeleccion() {
  const url = new URL(location.href);
  for (const [campo, valor] of Object.entries({ ccaa: zonas.tiene("ES-IB") ? zonas.unidades().map(({ codigo }) => codigo).join(",") : zonas.valores().join(","), ano: anoSeleccionado })) valor ? url.searchParams.set(campo, valor) : url.searchParams.delete(campo);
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
  zonas.poner((datos.ccaa || "").split(","));
  if (anos.querySelector(`[data-year="${Number(datos.ano)}"]`)) anoSeleccionado = Number(datos.ano);
  mantenerEnlace();
}

function buscar(codigo, ano) {
  return examenes.filter(item => (!codigo || item.ccaa === codigo || zonasDe(item).includes(codigo)) && (!ano || item.ano === ano));
}
// Lo que hay en las comunidades elegidas, o en todas si no se ha elegido ninguna.
function elegidos(ano) {
  return examenes.filter(item => zonas.incluye(item) && (!ano || item.ano === ano));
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
  details.textContent = [convocatoriaSinAno(item), item.tribunal, item.titulo.startsWith(item.tipo) ? "" : item.tipo, item.fuente.tipo].filter(Boolean).join(" · ");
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
  const rotulo = document.createElement("h3");
  rotulo.textContent = texto;
  const cuantos = document.createElement("span");
  cuantos.textContent = contar(propios.length);
  cabecera.append(rotulo, cuantos);
  tarjeta.append(cabecera, ...propios.map(item => crearFicha(item, "h4")));
  return tarjeta;
}

function actualizar() {
  const unidades = zonas.unidades();
  const territorio = unidades.length > 0;
  const encontrados = elegidos(anoSeleccionado);
  const sinElegir = !territorio && !anoSeleccionado;
  const ambito = unidades.length > 3 ? `${unidades.length} comunidades` : unidades.map(({ nombre }) => nombre).join(", ").replace(/, ([^,]*)$/, " y $1");

  anoMapa.textContent = anoSeleccionado ? ` en ${anoSeleccionado}` : "";
  document.querySelector(".map-others").hidden = !anoSeleccionado;
  // Cada comunidad enlaza con su ficha; sin elegir, con la página entera.
  enlacePracticas.href = `practicas-por-comunidad.html${unidades.length === 1 ? `#${unidades[0].codigo.slice(3, 5).toLowerCase()}` : ""}`;
  enlacePracticas.textContent = `Cómo pregunta ${unidades.length === 1 ? unidades[0].nombre : "cada comunidad"} →`;

  mapa.querySelectorAll("path[data-community]").forEach(path => {
    const region = [...territorios, ...islas].find(item => item[0] === path.dataset.community)[1];
    const disponibles = buscar(path.dataset.community, anoSeleccionado).length;
    const deOtros = !disponibles && buscar(path.dataset.community).length;
    const etiqueta = `${region}: ${disponibles ? `${contar(disponibles)}${anoSeleccionado ? ` en ${anoSeleccionado}` : ""}` : deOtros ? `${contar(deOtros)} de otros años` : "pendiente de documentar"}`;
    path.classList.toggle("has-records", disponibles > 0);
    path.classList.toggle("has-others", deOtros > 0);
    const marcada = zonas.tiene(path.dataset.community);
    path.setAttribute("aria-pressed", String(marcada));
    mapa.querySelector(`[data-box="${path.dataset.community}"]`)?.classList.toggle("is-selected", marcada);
    path.setAttribute("aria-label", etiqueta);
    path.querySelector("title").textContent = etiqueta;
  });
  anos.querySelectorAll("button").forEach(button => {
    const ano = Number(button.dataset.year);
    const disponibles = elegidos(ano).length;
    button.classList.toggle("has-records", disponibles > 0);
    button.setAttribute("aria-pressed", String(ano === anoSeleccionado));
    button.setAttribute("aria-label", `${ano}: ${disponibles ? contar(disponibles) : "pendiente de documentar"}`);
  });

  // Con una comunidad y un año, la tarjeta ya lo dice todo: no se repite encima.
  titulo.textContent = sinElegir ? "Elige comunidades o un año" : territorio && anoSeleccionado ? `${ambito} ${anoSeleccionado}` : territorio ? ambito : `${anoSeleccionado}`;
  titulo.classList.toggle("only-readers", Boolean(unidades.length === 1 && anoSeleccionado && encontrados.length));
  documentos.replaceChildren();
  bajar.hidden = true;
  if (!encontrados.length) {
    const otrosAnos = [...new Set(elegidos().map(item => item.ano))].sort((a, b) => b - a);
    descripcion.textContent = `Todavía no lo tenemos.${territorio && otrosAnos.length ? ` Sí hay de: ${otrosAnos.join(", ")}.` : ""}`;
    descripcion.hidden = false;
    return;
  }
  descripcion.textContent = sinElegir ? `Hay ${contar(encontrados.length)} en el archivo.` : contar(encontrados.length);
  descripcion.hidden = Boolean(unidades.length === 1 && anoSeleccionado);
  bajar.hidden = sinElegir;
  bajar.textContent = `Ver ${contar(encontrados.length)} ↓`;
  if (sinElegir) return;
  if (territorio) {
    // Con varias comunidades, cada una va seguida y con sus años en orden. Lo común a varias islas sale una sola vez.
    const vistos = new Set();
    const pintar = (nombre, suyos) => {
      for (const ano of [...new Set(suyos.map(item => item.ano))].sort((a, b) => b - a)) {
        const propios = suyos.filter(item => item.ano === ano);
        propios.forEach(item => vistos.add(item));
        documentos.append(crearGrupo(`${nombre} ${ano}`, propios));
      }
    };
    const variasIslas = unidades.filter(({ codigo }) => codigo.startsWith("ES-IB-")).length > 1;
    for (const { codigo, nombre } of unidades) {
      const suyos = buscar(codigo, anoSeleccionado);
      const dejar = variasIslas && codigo.startsWith("ES-IB-") ? suyos.filter(item => zonasDe(item).length === 1) : suyos;
      pintar(nombre, dejar);
    }
    if (variasIslas) pintar("Illes Balears", encontrados.filter(item => item.ccaa === "ES-IB" && !vistos.has(item)));
    const vacias = unidades.filter(({ codigo }) => !buscar(codigo, anoSeleccionado).length).map(({ nombre }) => nombre);
    if (vacias.length) descripcion.textContent += `. Sin documentos${anoSeleccionado ? ` en ${anoSeleccionado}` : ""}: ${vacias.join(", ")}.`;
    return;
  }
  for (const [id, comunidad] of territorios) {
    const propios = encontrados.filter(item => item.ccaa === id);
    if (!propios.length) continue;
    documentos.append(crearGrupo(`${comunidad} ${anoSeleccionado}`, propios));
  }
}

document.querySelector("#limpiar").addEventListener("click", () => {
  anoSeleccionado = 0;
  zonas.poner([]);
  guardarSeleccion();
  actualizar();
});

async function cargarMapa() {
  try {
    const response = await fetch("assets/mapa-espana.svg");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = await response.text();
    const parsed = new DOMParser().parseFromString(text, "image/svg+xml");
    if (parsed.querySelector("parsererror") || parsed.documentElement.localName !== "svg") {
      throw new Error("SVG no válido");
    }
    const svg = document.importNode(parsed.documentElement, true);
    svg.setAttribute("aria-label", "Selecciona una o varias comunidades");
    svg.querySelectorAll("path[id]").forEach(path => {
      const region = [...territorios, ...islas].find(item => item[0] === path.id);
      if (!region) return;
      path.dataset.community = region[0];
      path.setAttribute("role", "button");
      path.setAttribute("tabindex", "0");
      path.prepend(document.createElementNS("http://www.w3.org/2000/svg", "title"));
      function elegir() {
        zonas.alternar(region[0]);
      }
      path.addEventListener("click", elegir);
      path.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          elegir();
        }
      });
      // Los recuadros de Canarias, Ceuta, Melilla y las islas Baleares se pueden pulsar enteros.
      svg.querySelector(`[data-box="${region[0]}"]`)?.addEventListener("click", elegir);
    });
    // Las islas en su sitio son el mismo botón que su recuadro.
    svg.querySelectorAll("path[data-isla]").forEach(path => {
      path.dataset.community = path.dataset.isla;
      path.setAttribute("aria-hidden", "true");
      path.append(document.createElementNS("http://www.w3.org/2000/svg", "title"));
      path.addEventListener("click", () => zonas.alternar(path.dataset.isla));
    });
    mapa.replaceChildren(svg);
    actualizar();
  } catch (error) {
    console.error("No se ha podido cargar el mapa:", error);
    mapa.textContent = "No se ha podido cargar el mapa. Puedes elegir en la lista.";
  } finally {
    mapa.setAttribute("aria-busy", "false");
  }
}

recuperarSeleccion();
actualizar();
cargarMapa();

// Qué hay en el archivo: las rúbricas se cuentan aparte porque no son exámenes.
const totales = document.querySelector("#totales");
const rubricas = examenes.filter(item => item.tipo === "Rúbricas").length;
for (const [signo, cifra, nombre] of [["", examenes.length, "documentos"], ["=", examenes.length - rubricas, "exámenes"], ["+", rubricas, "rúbricas"]]) {
  const dato = document.createElement("li");
  const numero = document.createElement("strong");
  numero.textContent = cifra;
  if (signo) {
    const operacion = document.createElement("i");
    operacion.textContent = signo;
    dato.append(operacion);
  }
  dato.append(numero, ` ${nombre}`);
  totales.append(dato);
}
totales.hidden = false;
