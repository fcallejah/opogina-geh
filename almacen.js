const territorios = [
  ["ES-AN", "Andalucía"], ["ES-AR", "Aragón"], ["ES-AS", "Principado de Asturias"],
  ["ES-IB", "Illes Balears"], ["ES-CN", "Canarias"], ["ES-CB", "Cantabria"],
  ["ES-CL", "Castilla y León"], ["ES-CM", "Castilla-La Mancha"], ["ES-CT", "Cataluña"],
  ["ES-VC", "Comunitat Valenciana"], ["ES-EX", "Extremadura"], ["ES-GA", "Galicia"],
  ["ES-MD", "Comunidad de Madrid"], ["ES-MC", "Región de Murcia"],
  ["ES-NC", "Comunidad Foral de Navarra"], ["ES-PV", "País Vasco"], ["ES-RI", "La Rioja"],
  ["ES-CE", "Ceuta"], ["ES-ML", "Melilla"]
];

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
let anoSeleccionado = examenes.length ? Math.max(...examenes.map(item => item.ano)) : 2026;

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
    anoSeleccionado = ano;
    actualizar();
  });
  anos.append(button);
}

function buscar(codigo, ano) {
  return examenes.filter(item => (!codigo || item.ccaa === codigo) && (!ano || item.ano === ano));
}

function contar(total) {
  return `${total} ${total === 1 ? "documento" : "documentos"}`;
}

function crearFicha(item, nivel) {
  const article = document.createElement("article");
  article.className = "stored-document";
  const heading = document.createElement(nivel);
  heading.textContent = item.titulo;
  const details = document.createElement("p");
  details.textContent = [item.convocatoria, item.tribunal, item.tipo, item.fuente.tipo].filter(Boolean).join(" · ");
  const links = document.createElement("div");
  links.className = "document-links";
  if (item.drive) {
    const driveLink = document.createElement("a");
    driveLink.href = item.drive;
    driveLink.className = "drive-link";
    driveLink.textContent = "Ver en Google Drive";
    driveLink.target = "_blank";
    driveLink.rel = "noopener noreferrer";
    links.append(driveLink);
  }
  const sourceLink = document.createElement("a");
  sourceLink.href = item.fuente.url;
  sourceLink.textContent = "Ver fuente original";
  sourceLink.target = "_blank";
  sourceLink.rel = "noopener noreferrer";
  links.append(sourceLink);
  article.append(heading, details, links);
  if (item.temario) {
    const mapping = document.createElement("p");
    mapping.textContent = `Clasificación orientativa: ${item.temario}`;
    article.append(mapping);
  }
  return article;
}

function actualizar() {
  const codigo = selector.value;
  const territorio = territorios.find(item => item[0] === codigo);
  const ambito = territorio ? territorio[1] : "Todos los territorios";
  const encontrados = buscar(codigo, anoSeleccionado);

  nombre.textContent = ambito;
  anoMapa.textContent = anoSeleccionado;
  enlaceDocumentos.hidden = !encontrados.length;
  if (encontrados.length) {
    resumen.textContent = `${contar(encontrados.length)} en ${anoSeleccionado}.`;
  } else {
    const otrosAnos = [...new Set(buscar(codigo).map(item => item.ano))].sort((a, b) => b - a);
    resumen.textContent = `Pendiente de documentar en ${anoSeleccionado}.${otrosAnos.length ? ` Hay documentos en: ${otrosAnos.join(", ")}.` : ""}`;
  }

  mapa.querySelectorAll("path[data-community]").forEach(path => {
    const region = territorios.find(item => item[0] === path.dataset.community)[1];
    const disponibles = buscar(path.dataset.community, anoSeleccionado).length;
    const etiqueta = `${region}: ${disponibles ? contar(disponibles) : "pendiente de documentar"} en ${anoSeleccionado}`;
    path.classList.toggle("has-records", disponibles > 0);
    path.setAttribute("aria-pressed", String(path.dataset.community === codigo));
    path.setAttribute("aria-label", etiqueta);
    path.querySelector("title").textContent = etiqueta;
  });
  document.querySelectorAll("[data-city]").forEach(button => {
    button.classList.toggle("has-records", buscar(button.dataset.city, anoSeleccionado).length > 0);
    button.setAttribute("aria-pressed", String(button.dataset.city === codigo));
  });
  anos.querySelectorAll("button").forEach(button => {
    const ano = Number(button.dataset.year);
    const disponibles = buscar(codigo, ano).length;
    button.classList.toggle("has-records", disponibles > 0);
    button.setAttribute("aria-pressed", String(ano === anoSeleccionado));
    button.setAttribute("aria-label", `${ano}: ${disponibles ? contar(disponibles) : "pendiente de documentar"}`);
  });

  titulo.textContent = `${ambito} · ${anoSeleccionado}`;
  documentos.replaceChildren();
  if (!encontrados.length) {
    descripcion.textContent = "Pendiente de documentar. Todavía no hemos incorporado fuentes para este año; esto no indica si hubo convocatoria.";
    return;
  }
  descripcion.textContent = `${encontrados.length} ${encontrados.length === 1 ? "documento registrado" : "documentos registrados"}. Consulta la fuente y el contexto de cada prueba.`;
  if (territorio) {
    documentos.append(...encontrados.map(item => crearFicha(item, "h4")));
    return;
  }
  for (const [id, comunidad] of territorios) {
    const propios = encontrados.filter(item => item.ccaa === id);
    if (!propios.length) continue;
    const grupo = document.createElement("h4");
    grupo.className = "document-group";
    grupo.textContent = `${comunidad} · ${contar(propios.length)}`;
    documentos.append(grupo, ...propios.map(item => crearFicha(item, "h5")));
  }
}

selector.addEventListener("change", actualizar);
document.querySelectorAll("[data-city]").forEach(button => {
  button.addEventListener("click", () => {
    selector.value = button.dataset.city;
    actualizar();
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
        selector.value = region[0];
        actualizar();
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

actualizar();
cargarMapa();
