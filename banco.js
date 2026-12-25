const formulario = document.querySelector("#filters");
const busqueda = document.querySelector("#query");
const selectorTipo = document.querySelector("#type");
const selectorTerritorio = document.querySelector("#territory");
const botones = [...document.querySelectorAll("[data-disciplina]")];
const lista = document.querySelector("#practice-list");
const recuento = document.querySelector("#results-count");
let disciplina = "";

function normalizar(valor) {
  return valor.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function crear(etiqueta, clase, contenido) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (contenido) elemento.textContent = contenido;
  return elemento;
}

function crearEnlace(contenido, url, clase) {
  const enlace = crear("a", clase, contenido);
  enlace.href = url;
  enlace.target = "_blank";
  enlace.rel = "noopener noreferrer";
  return enlace;
}

function crearDesplegable(titulo, contenido, clase) {
  const desplegable = crear("details", clase);
  desplegable.append(crear("summary", "", titulo), ...contenido);
  return desplegable;
}

const fichas = practicas.map(practica => {
  const examen = examenes.find(item => item.id === practica.examen);
  const lugar = territorios.find(([codigo]) => codigo === examen.ccaa)[1];
  const varios = practica.documentos.length > 1;
  const documentos = practica.documentos.map((item, posicion) => ({
    ...item, nombre: item.nombre || (varios ? `Documento ${posicion + 1}` : "Documento")
  }));
  // Incluye la identificación, aunque esté plegada, para poder buscar por autor u obra.
  const indice = normalizar([
    practica.titulo, practica.disciplina, practica.parte, lugar, examen.ano, examen.convocatoria,
    ...practica.apartados, ...(practica.lectura || []),
    ...documentos.flatMap(item => [item.tipo, item.texto, item.solucion])
  ].filter(Boolean).join(" "));
  return { ...practica, examen, lugar, documentos, indice };
});

function rellenar(selector, valores) {
  for (const valor of [...new Set(valores)].sort((a, b) => a.localeCompare(b, "es"))) {
    selector.append(new Option(valor, valor));
  }
}

function crearGaleria(documentos) {
  const galeria = crear("div", "practice-images");
  for (const item of documentos) {
    const imagen = crear("img");
    imagen.src = item.imagen;
    imagen.alt = item.alt;
    imagen.width = item.ancho;
    imagen.height = item.alto;
    imagen.loading = "lazy";
    const ampliar = crearEnlace("", item.imagen);
    ampliar.append(imagen);
    const figura = crear("figure");
    figura.append(ampliar, crear("figcaption", "", `${item.nombre} · ${item.tipo}`));
    galeria.append(figura);
  }
  return galeria;
}

function crearSolucion(item) {
  const linea = crear("p");
  linea.append(crear("strong", "", `${item.nombre}. `), [item.solucion, item.credito].filter(Boolean).join(" "));
  for (const [texto, url] of item.enlaces || []) linea.append(" ", crearEnlace(texto, url));
  return linea;
}

function crearFicha(ficha) {
  const { examen, documentos } = ficha;
  const tarjeta = crear("article", "practice-card");
  tarjeta.id = ficha.id;
  tarjeta.dataset.tono = ficha.disciplina;

  const etiquetas = crear("ul", "practice-tags");
  etiquetas.append(...[ficha.disciplina, `${ficha.lugar} · ${examen.ano}`, ficha.parte, examen.convocatoria].map(texto => crear("li", "", texto)));
  tarjeta.append(
    etiquetas,
    crear("h3", "", ficha.titulo),
    crear("p", "practice-count", documentos.length > 1 ? `${documentos.length} documentos para comentar juntos` : "1 documento")
  );

  const conImagen = documentos.filter(item => item.imagen);
  const sinImagen = documentos.filter(item => !item.imagen);
  if (conImagen.length) tarjeta.append(crearGaleria(conImagen));
  if (sinImagen.length) {
    const relacion = crear("ul", "practice-docs");
    for (const item of sinImagen) {
      const linea = crear("li");
      linea.append(crear("strong", "", `${item.nombre} · ${item.tipo}. `), item.texto);
      relacion.append(linea);
    }
    tarjeta.append(relacion);
  }
  if (ficha.lectura) {
    tarjeta.append(crearDesplegable("Leer el texto", ficha.lectura.map(parrafo => crear("p", "", parrafo)), "practice-text"));
  }

  const tareas = crear("ul", "practice-tasks");
  tareas.append(...ficha.apartados.map(texto => crear("li", "", texto)));
  tarjeta.append(crear("h4", "", "Qué se pide"), tareas);

  const identificados = documentos.filter(item => item.solucion);
  if (identificados.length) {
    tarjeta.append(crearDesplegable("Ver identificación y créditos", identificados.map(crearSolucion)));
  }

  const enlaces = crear("div", "practice-links");
  if (examen.drive) enlaces.append(crearEnlace("Ver en Google Drive", examen.drive, "drive-link"));
  if (examen.reconstruccion) enlaces.append(crearEnlace("Ver reconstrucción en PDF", examen.reconstruccion, "drive-link"));
  enlaces.append(crearEnlace("Ver fuente original", examen.fuente.url));
  tarjeta.append(enlaces);
  if (examen.nota) tarjeta.append(crear("p", "practice-note", examen.nota));
  return tarjeta;
}

function mostrar() {
  const palabras = normalizar(busqueda.value).split(/\s+/).filter(Boolean);
  const candidatas = fichas.filter(ficha =>
    (!selectorTipo.value || ficha.documentos.some(item => item.tipo === selectorTipo.value)) &&
    (!selectorTerritorio.value || ficha.lugar === selectorTerritorio.value) &&
    palabras.every(palabra => ficha.indice.includes(palabra))
  );
  const deDisciplina = valor => candidatas.filter(ficha => !valor || ficha.disciplina === valor);
  for (const boton of botones) {
    const valor = boton.dataset.disciplina;
    boton.textContent = `${valor || "Todas"} (${deDisciplina(valor).length})`;
    boton.setAttribute("aria-pressed", String(valor === disciplina));
  }
  const visibles = deDisciplina(disciplina);
  recuento.textContent = `${visibles.length} ${visibles.length === 1 ? "práctica" : "prácticas"}`;
  lista.replaceChildren(...(visibles.length
    ? visibles.map(crearFicha)
    : [crear("p", "no-results", "No hay prácticas que coincidan. Prueba con otros filtros.")]));
}

function elegirDisciplina(valor) {
  disciplina = valor;
  const url = new URL(location.href);
  if (valor) url.searchParams.set("disciplina", valor);
  else url.searchParams.delete("disciplina");
  history.replaceState(null, "", url);
  mostrar();
}

rellenar(selectorTipo, fichas.flatMap(ficha => ficha.documentos.map(item => item.tipo)));
rellenar(selectorTerritorio, fichas.map(ficha => ficha.lugar));
for (const boton of botones) boton.addEventListener("click", () => elegirDisciplina(boton.dataset.disciplina));
formulario.addEventListener("input", mostrar);
formulario.addEventListener("submit", evento => evento.preventDefault());
formulario.addEventListener("reset", () => requestAnimationFrame(() => elegirDisciplina("")));

const pedida = new URLSearchParams(location.search).get("disciplina");
if (botones.some(boton => boton.dataset.disciplina === pedida)) disciplina = pedida;
mostrar();
