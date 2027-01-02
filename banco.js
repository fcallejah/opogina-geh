const formulario = document.querySelector("#filters");
const busqueda = document.querySelector("#query");
const selectorTipo = document.querySelector("#type");
const selectorTerritorio = document.querySelector("#territory");
const selectorAno = document.querySelector("#year");
const selectorMarca = document.querySelector("#mark");
const selectorRepetidas = document.querySelector("#repeated");
const botones = [...document.querySelectorAll("[data-disciplina]")];
const lista = document.querySelector("#practice-list");
const recuento = document.querySelector("#results-count");
let disciplina = "";

// «Una al azar» saca una práctica entre las que cumplen los filtros; al tocar un filtro vuelve el listado.
const botonAzar = document.querySelector("#random");
const otraAzar = document.querySelector("#random-again");
const salirAzar = document.querySelector("#random-exit");
const yaSalidas = new Set();
let alAzar = null;

function normalizar(valor) {
  return valor.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function crear(etiqueta, clase, contenido) {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (contenido) elemento.textContent = contenido;
  return elemento;
}

// Los títulos de obras van _entre guiones bajos_ en los datos y aquí se pintan en cursiva (norma de la RAE).
function conCursivas(texto) {
  return texto.split("_").map((parte, i) => i % 2 ? crear("em", "", parte) : parte);
}
function crearTexto(etiqueta, texto) {
  const elemento = crear(etiqueta);
  elemento.append(...conCursivas(texto));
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
  const suyas = islasDe(examen);
  const sitio = suyas.length === 1 ? `${lugar} (${islas.find(([codigo]) => codigo === suyas[0])[1]})` : lugar;
  const varios = practica.documentos.length > 1;
  const documentos = practica.documentos.map((item, posicion) => ({
    ...item, nombre: item.nombre || (varios ? `Documento ${posicion + 1}` : "Documento")
  }));
  // Incluye la identificación, aunque esté plegada, para poder buscar por autor u obra.
  const indice = normalizar([
    practica.titulo, practica.disciplina, practica.parte, sitio, examen.ano, examen.convocatoria,
    ...practica.apartados,
    ...documentos.flatMap(item => [item.tipo, item.texto, item.solucion?.replaceAll("_", ""), ...(item.lectura || []), ...(item.original || []), ...(item.comentario || [])])
  ].filter(Boolean).join(" "));
  return { ...practica, examen, lugar, sitio, documentos, indice };
}).sort((a, b) => b.examen.ano - a.examen.ano);

function rellenar(selector, valores) {
  for (const valor of [...new Set(valores)].sort((a, b) => a.localeCompare(b, "es"))) {
    selector.append(new Option(valor, valor));
  }
}

let visor;
function verGrande(item) {
  if (!visor) {
    visor = crear("dialog", "image-viewer");
    const cerrar = crear("button", "with-x", "Cerrar");
    cerrar.type = "button";
    const imagen = crear("img");
    const marco = crear("div");
    // Tocar la imagen la acerca a ese punto o la aleja; tocar fuera cierra.
    imagen.addEventListener("click", evento => {
      const punto = puntoEnImagen(evento);
      if (!punto) return visor.close();
      if (visor.classList.toggle("is-zoomed")) marco.scrollTo(imagen.offsetWidth * punto[0] - marco.clientWidth / 2, imagen.offsetHeight * punto[1] - marco.clientHeight / 2);
    });
    marco.append(imagen);
    visor.append(cerrar, marco);
    cerrar.addEventListener("click", () => visor.close());
    visor.addEventListener("click", evento => { if (evento.target === visor || evento.target === marco) visor.close(); });
    document.body.append(visor);
  }
  const imagen = visor.querySelector("img");
  Object.assign(imagen, { src: item.imagen, alt: item.alt, width: item.ancho, height: item.alto });
  visor.classList.remove("is-zoomed");
  visor.setAttribute("aria-label", item.alt);
  visor.showModal();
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
    ampliar.addEventListener("click", evento => {
      if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
      evento.preventDefault();
      const tarjeta = ampliar.closest(".practice-card");
      // En el listado la imagen hace lo mismo que «Ver más»; con la ficha abierta, se amplía sin salir de la página.
      if (tarjeta?.classList.contains("is-closed")) tarjeta.querySelector(".practice-toggle").click();
      else verGrande(item);
    });
    const figura = crear("figure");
    figura.append(ampliar, crear("figcaption", "", `${item.nombre} · ${item.tipo} ${item.pie ? `· ${item.pie}` : "(sin descripción)"}`));
    galeria.append(figura);
  }
  return galeria;
}

// En el listado, los textos largos se ven recortados hasta pulsar «Leer más».
function crearLectura(item, entera) {
  const bloque = crear("div", "practice-text");
  const cuerpo = crear("blockquote");
  cuerpo.append(...item.lectura.map(parrafo => crearTexto("p", parrafo)));
  bloque.append(crear("p", "practice-text-name", item.nombre.startsWith(item.tipo) ? item.nombre : `${item.nombre} · ${item.tipo}`), cuerpo);
  if (!entera && item.lectura.join("").length > 650) {
    bloque.classList.add("is-cut");
    const boton = crear("button", "con-signo", "Leer más");
    boton.type = "button";
    boton.setAttribute("aria-expanded", "false");
    boton.addEventListener("click", () => {
      const cortado = bloque.classList.toggle("is-cut");
      boton.textContent = cortado ? "Leer más" : "Leer menos";
      boton.setAttribute("aria-expanded", String(!cortado));
    });
    bloque.append(boton);
  }
  // Los textos que cayeron en catalán o gallego se leen en español, con el original a un toque.
  if (item.original) {
    const ver = crear("button", "original-toggle", `Ver el original en ${item.idioma || "catalán"}`);
    const original = crear("blockquote", "practice-text-original");
    ver.type = "button";
    original.lang = item.idioma === "gallego" ? "gl" : "ca";
    original.hidden = true;
    original.append(...item.original.map(parrafo => crearTexto("p", parrafo)));
    ver.setAttribute("aria-expanded", "false");
    ver.addEventListener("click", () => {
      original.hidden = !original.hidden;
      ver.textContent = original.hidden ? `Ver el original en ${item.idioma || "catalán"}` : "Cerrar el original";
      ver.classList.toggle("with-x", !original.hidden);
      ver.setAttribute("aria-expanded", String(!original.hidden));
    });
    bloque.append(ver, original);
  }
  return bloque;
}

// Los textos de autores actuales no se copian: se resumen y se abre el examen original dentro de la ficha.
function crearOriginal(item, { drive, pdf }) {
  const boton = crear("button", "original-button", "Leer el texto original");
  const hueco = crear("div", "original-view");
  boton.type = "button";
  boton.setAttribute("aria-expanded", "false");
  hueco.hidden = true;
  boton.addEventListener("click", () => {
    if (!hueco.childElementCount) {
      const visor = crear("iframe");
      visor.src = drive.replace(/\/view.*$/, "/preview");
      visor.title = `Examen original: ${item.nombre}`;
      visor.allow = "fullscreen";
      const aviso = crear("p", "", `Está en la página ${item.pagina} del examen. `);
      aviso.append(crearEnlace("¿No se ve? Abre el PDF", pdf ? `${pdf}#page=${item.pagina}` : drive));
      hueco.append(aviso, visor);
    }
    hueco.hidden = !hueco.hidden;
    boton.textContent = hueco.hidden ? "Leer el texto original" : "Cerrar el texto original";
    boton.classList.toggle("with-x", !hueco.hidden);
    boton.setAttribute("aria-expanded", String(!hueco.hidden));
  });
  return [boton, hueco];
}

// La página de compartir/ lleva la miniatura que enseñan WhatsApp y las redes.
function crearCompartir(ficha) {
  const boton = crear("button", "share-button");
  boton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V2.500M7.800 6.500L12 2.500l4.200 4M8 9.500H5.500v12h13v-12H16"/></svg><span>Compartir</span>';
  boton.type = "button";
  boton.setAttribute("aria-label", `Compartir: ${ficha.titulo}`);
  const aviso = crear("span", "share-status");
  aviso.setAttribute("role", "status");
  const url = new URL(`compartir/${ficha.id}.html`, document.baseURI).href;
  boton.addEventListener("click", async () => {
    aviso.textContent = "";
    try {
      if (navigator.share) {
        await navigator.share({ title: ficha.titulo, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      aviso.textContent = "Enlace copiado.";
    } catch (error) {
      if (error.name === "AbortError") return;
      console.warn("No se ha podido compartir:", error);
      aviso.textContent = `Copia este enlace: ${url}`;
    }
  });
  return [boton, aviso];
}

function crearSolucion(item) {
  const linea = crear("p");
  linea.append(crear("strong", "", `${item.nombre}. `), ...conCursivas(item.solucion), ...(item.credito ? [" ", ...(item.credito.split("_").length % 2 ? conCursivas(item.credito) : [item.credito])] : []));
  if (item.imagen || item.lectura) for (const [texto, url] of item.enlaces || []) linea.append(" ", crearEnlace(texto, url));
  return linea;
}

// Dos desplegables: la pista no desvela la respuesta; el guion, sí.
function crearPauta(pauta) {
  const pasos = crear("ol");
  pasos.append(...pauta.pasos.map(texto => crearTexto("li", texto)));
  const terminos = crear("ul");
  terminos.append(...pauta.terminos.map(([palabra, significado]) => {
    const linea = crear("li");
    const termino = crearTexto("strong", palabra);
    termino.append(": ");
    linea.append(termino, ...conCursivas(significado));
    return linea;
  }));
  const error = crear("p");
  error.append(crear("strong", "", "Error habitual. "), ...conCursivas(pauta.error));
  const nota = pauta.nota && crearTexto("p", Array.isArray(pauta.nota) ? "" : pauta.nota);
  if (Array.isArray(pauta.nota)) nota.append(crearEnlace(...pauta.nota));
  const guion = crearDesplegable("Guion para resolverla (desvela la respuesta)", [
    pasos, crear("p", "practice-guide-name", "Palabras que conviene usar"), terminos, error,
    ...(nota ? [nota] : []),
    crear("p", "practice-note", "Pauta orientativa de OPÓgina. No es la corrección oficial.")
  ]);
  const bloque = crear("div", "practice-guide");
  bloque.append(crearDesplegable("Pista para empezar", [crearTexto("p", pauta.pista)]), guion);
  return bloque;
}

// En los listados la ficha sale cerrada: título, imágenes y principio del texto. «Ver más» muestra lo demás.
// Cuando el enunciado habla de elegir, pero aquí solo está una de las opciones.
const avisoOpcion = ({ esOpcion, documentos }) => !esOpcion ? "" : `En el examen real se elegía entre varias opciones. Esta es una de ellas, completa${documentos.length > 1 ? `: sus ${["dos", "tres", "cuatro"][documentos.length - 2]} documentos se comentan juntos` : ""}.`;

// Las otras veces que ha caído el mismo documento: [qué se repite, fichas].
const otrasVeces = id => repetidas.filter(([, ids]) => ids.includes(id)).map(([que, ids]) => [que, ids.filter(otra => otra !== id).map(otra => fichas.find(ficha => ficha.id === otra))]);
const seRepite = id => repetidas.some(([, ids]) => ids.includes(id));
function crearRepetida(ficha) {
  const linea = crear("p", "practice-again");
  for (const [que, otras] of otrasVeces(ficha.id)) {
    linea.append(linea.childNodes.length ? " " : "", `${ficha.documentos.length > 1 ? "Parte de este ejercicio" : que} ha caído en más exámenes: `);
    otras.forEach((otra, i) => {
      const enlace = crear("a", "rotulo");
      enlace.append(...rotuloDe(sitioDe(otra.examen), otra.examen.ano));
      enlace.href = `compartir/${otra.id}.html`;
      linea.append(i ? " " : "", enlace);
    });
  }
  return linea;
}

// El autor va antes del título (_en cursiva_): así no cuenta quien solo se cita en él.
const obrasDe = artistas.map(([nombre, clave]) => [nombre, clave, fichas.filter(ficha => ficha.disciplina === "Historia del Arte" && ficha.documentos.some(({ solucion = "" }) => normalizar(solucion.startsWith("_") ? solucion : solucion.split("_")[0]).includes(clave) && !/según|círculo de/.test(solucion.split("_")[0])))]).filter(([, , suyas]) => suyas.length > 1).sort((a, b) => b[2].length - a[2].length);
function crearArtistas(ficha) {
  return obrasDe.filter(([, , suyas]) => suyas.includes(ficha)).map(([nombre, , suyas]) => {
    const linea = crear("p", "", `${nombre} ha caído en más exámenes: `);
    suyas.filter(otra => otra !== ficha).forEach((otra, i) => {
      const enlace = crear("a", "rotulo");
      enlace.append(...rotuloDe(sitioDe(otra.examen), otra.examen.ano));
      enlace.href = `compartir/${otra.id}.html`;
      linea.append(i ? " " : "", enlace);
    });
    return linea;
  });
}
const grupoArtistas = crear("optgroup");
grupoArtistas.label = "El mismo artista";
grupoArtistas.append(...obrasDe.map(([nombre, clave, suyas]) => new Option(`${nombre} (${suyas.length})`, clave)));
selectorRepetidas.append(grupoArtistas);
const cumpleRepetidas = ficha => !selectorRepetidas.value || (selectorRepetidas.value === "varias" ? seRepite(ficha.id) : obrasDe.find(([, clave]) => clave === selectorRepetidas.value)[2].includes(ficha));

const abiertas = new Set();
function crearFicha(ficha, individual = false, enSorteo = false) {
  const { examen, documentos } = ficha;
  const tarjeta = crear("article", "practice-card");
  tarjeta.id = ficha.id;
  tarjeta.dataset.tono = ficha.disciplina;

  const etiquetas = crear("ul", "practice-tags");
  // Cada etiqueta lleva al banco ya filtrado por ella. En el simulacro no enlazan, para no perder el sorteo.
  const etiqueta = (contenido, filtros, titulo, clase = "") => {
    const casilla = crear("li", clase), dentro = enSorteo ? crear("span") : crear("a");
    if (!enSorteo) {
      dentro.href = `banco.html?${new URLSearchParams(filtros)}#resultados`;
      dentro.title = titulo;
    }
    dentro.append(...[contenido].flat());
    casilla.append(dentro);
    return casilla;
  };
  const esteExamen = { comunidad: sitioDe(examen), ano: examen.ano };
  const rotulo = etiqueta(rotuloDe(esteExamen.comunidad, examen.ano), esteExamen, "Ver todo lo de esta comunidad y este año");
  rotulo.firstChild.className = "rotulo";
  etiquetas.append(
    etiqueta(ficha.disciplina, { disciplina: ficha.disciplina }, `Ver solo ${ficha.disciplina}`), rotulo,
    ...[...new Set(documentos.map(({ tipo }) => tipo))].map(tipo => etiqueta(tipo, { disciplina: ficha.disciplina, tipo }, `Ver más prácticas de ${ficha.disciplina} de este tipo`)),
    ...[ficha.parte, examen.convocatoria].filter(Boolean).map(texto => etiqueta(texto, { ...esteExamen, buscar: `"${texto.replaceAll('"', "")}"` }, "Ver las de este examen con esta misma etiqueta", "is-detail")));
  if (examen.reconstruccion) etiquetas.append(crear("li", "is-rebuilt", "Reconstrucción")); // Se ve también con la ficha cerrada.
  if (seRepite(ficha.id)) etiquetas.append(etiqueta("Repetida", { repetidas: "varias" }, "Ver todas las repetidas", "is-repeated"));
  tarjeta.append(etiquetas);
  if (!individual) {
    const enlace = crear("a", "", ficha.titulo);
    enlace.href = `compartir/${ficha.id}.html`;
    const titulo = crear("h3");
    titulo.append(enlace);
    tarjeta.append(titulo);
  }
  const botones = crearMarcas({ id: ficha.id, nombre: ficha.titulo });
  if (individual) tarjeta.append(botones);
  tarjeta.append(crear("p", documentos.length > 1 ? "practice-count is-many" : "practice-count", ficha.cuenta || (documentos.length > 1 ? `${documentos.length} documentos para comentar juntos` : "1 documento")));

  const conImagen = documentos.filter(item => item.imagen);
  const sinImagen = documentos.filter(item => !item.imagen && !item.lectura);
  tarjeta.append(...documentos.filter(item => item.lectura).map(item => crearLectura(item, individual)));
  if (conImagen.length) tarjeta.append(crearGaleria(conImagen));
  if (sinImagen.length) {
    const relacion = crear("ul", "practice-docs");
    for (const item of sinImagen) {
      const linea = crear("li");
      linea.append(crear("strong", "", `${item.nombre} · ${item.tipo}. `), item.texto);
      if (item.pagina && examen.drive) linea.append(...crearOriginal(item, examen));
      else for (const [texto, url] of item.enlaces || []) {
        const enlace = crearEnlace(texto, url);
        enlace.classList.add("original-button");
        linea.append(enlace);
      }
      relacion.append(linea);
    }
    tarjeta.append(relacion);
  }
  const tareas = crear("ul", "practice-tasks");
  tareas.append(...ficha.apartados.map(texto => crear("li", "", texto)));
  tarjeta.append(crear(individual ? "h2" : "h4", "practice-heading", "Qué se pide"), tareas);
  if (ficha.esOpcion) tarjeta.append(crear("p", "practice-choice", avisoOpcion(ficha)));

  if (seRepite(ficha.id)) tarjeta.append(crearRepetida(ficha));

  if (pautas[ficha.id]) tarjeta.append(crearPauta(pautas[ficha.id]));

  const identificados = documentos.filter(item => item.solucion);
  if (identificados.length) {
    tarjeta.append(crearDesplegable("Ver identificación y créditos", identificados.flatMap(item => [crearSolucion(item), ...(item.comentario || []).map(texto => crear("p", "", texto))]).concat(crearArtistas(ficha))));
  }

  const enlaces = crear("div", "practice-links");
  if (examen.pdf) enlaces.append(...enlacesExamen(examen));
  enlaces.append(crearEnlace(textoFuente(examen.fuente.url), examen.fuente.url), ...crearCompartir(ficha));
  const guia = crear("a", "", "Cómo se comenta");
  guia.href = `guias/comentario-${{ "Geografía": "geografia", "Historia": "historia", "Historia del Arte": "arte" }[ficha.disciplina]}.html`;
  enlaces.insertBefore(guia, enlaces.querySelector(".share-button"));
  tarjeta.append(enlaces);
  if (examen.nota) tarjeta.append(crear("p", "practice-note", examen.nota));
  if (individual) return tarjeta;

  const ver = crear("button", "practice-toggle con-signo");
  ver.type = "button";
  const poner = abierta => {
    tarjeta.classList.toggle("is-closed", !abierta);
    ver.textContent = abierta ? "Ver menos" : "Ver más";
    ver.setAttribute("aria-expanded", String(abierta));
    ver.setAttribute("aria-label", `${ver.textContent}: ${ficha.titulo}`);
    if (!enSorteo) abiertas[abierta ? "add" : "delete"](ficha.id); // Al marcar o filtrar, sigue abierta.
  };
  ver.addEventListener("click", () => {
    const cerrar = !tarjeta.classList.contains("is-closed");
    poner(!cerrar);
    if (cerrar && tarjeta.getBoundingClientRect().top < 0) tarjeta.scrollIntoView();
  });
  poner(!enSorteo && abiertas.has(ficha.id));
  const pie = crear("div", "practice-actions");
  pie.append(ver, botones);
  tarjeta.append(pie);
  return tarjeta;
}

let visiblesAhora = [];
function mostrar() {
  if (lista.hidden) return; // En el simulacro no se pinta el listado.
  const palabras = (normalizar(busqueda.value).match(/"[^"]+"|[^\s"]+/g) || []).map(trozo => trozo.replaceAll('"', "")); // Entre comillas, la frase entera.
  const guardadas = marcas.leer();
  const conMarca = { "": () => true, repasar: id => guardadas.repasar.includes(id), hechas: id => guardadas.hechas.includes(id), nuevas: id => !guardadas.hechas.includes(id), favoritas: id => guardadas.favoritas.includes(id) }[selectorMarca.value];
  const candidatas = fichas.filter(ficha =>
    (!selectorTipo.value || ficha.documentos.some(item => item.tipo === selectorTipo.value)) &&
    zonas.incluye(ficha.examen) &&
    (!selectorAno.value || String(ficha.examen.ano) === selectorAno.value) &&
    conMarca(ficha.id) &&
    cumpleRepetidas(ficha) &&
    palabras.every(palabra => ficha.indice.includes(palabra))
  );
  const deDisciplina = valor => candidatas.filter(ficha => !valor || ficha.disciplina === valor);
  for (const boton of botones) {
    const valor = boton.dataset.disciplina;
    boton.textContent = `${valor || "Todas"} (${deDisciplina(valor).length})`;
    boton.setAttribute("aria-pressed", String(valor === disciplina));
  }
  const visibles = visiblesAhora = deDisciplina(disciplina);
  if (botonAzar) {
    botonAzar.disabled = !visibles.length;
    botonAzar.querySelector("span").textContent = alAzar ? "Otra al azar" : "Una al azar";
    salirAzar.hidden = otraAzar.hidden = !alAzar;
  }
  if (alAzar) {
    recuento.textContent = `1 práctica al azar de ${visibles.length}`;
    lista.replaceChildren(crearFicha(alAzar));
    return;
  }
  recuento.textContent = `${visibles.length} ${visibles.length === 1 ? "práctica" : "prácticas"}`;
  lista.replaceChildren(...(visibles.length
    ? visibles.map(ficha => crearFicha(ficha))
    : [crear("p", "no-results", selectorMarca.value && selectorMarca.value !== "nuevas" ? "No hay prácticas con esa marca. Puedes marcarlas con los botones de cada una." : "No hay prácticas que coincidan. Prueba con otros filtros.")]));
}

function mostrarPractica(ficha) {
  const volver = crear("a", "back-link", "← Volver al banco");
  volver.href = "banco.html";
  const titulo = document.querySelector("h1");
  titulo.closest(".storage-hero").classList.remove("is-plain");
  titulo.before(volver);
  titulo.className = "practice-title";
  titulo.textContent = ficha ? ficha.titulo : "Práctica no encontrada";
  document.title = `${titulo.textContent}${ficha ? ` · ${ficha.lugar} ${ficha.examen.ano}` : ""} · OPÓgina GEH`;
  document.querySelector("#bank-controls").hidden = true;
  lista.replaceChildren(ficha
    ? crearFicha(ficha, true)
    : crear("p", "no-results", "Este enlace no corresponde a ninguna práctica del banco."));
}

// Los filtros van en la dirección para conservarlos al volver desde una práctica.
function guardarFiltros() {
  const url = new URL(location.href);
  const filtros = { disciplina, buscar: busqueda.value.trim(), tipo: selectorTipo.value, comunidad: zonas.unidades().map(({ codigo }) => codigo).join(","), ano: selectorAno.value, marca: selectorMarca.value, repetidas: selectorRepetidas.value };
  for (const [clave, valor] of Object.entries(filtros)) {
    if (valor) url.searchParams.set(clave, valor);
    else url.searchParams.delete(clave);
  }
  history.replaceState(null, "", url);
}

function elegirDisciplina(valor) {
  alAzar = null;
  disciplina = valor;
  guardarFiltros();
  mostrar();
}

// Lo reunido hasta hoy; las rúbricas no son exámenes. Se cuenta solo al añadir documentos.
const totales = document.querySelector("#totales");
if (totales) {
  const reunidos = examenes.filter(item => item.tipo !== "Rúbricas");
  const anos = reunidos.map(item => item.ano);
  const enlace = crear("a", "", "exámenes recopilados");
  enlace.href = "almacen.html";
  for (const [cifra, nombre] of [[fichas.length, "prácticas recopiladas"], [reunidos.length, enlace], [`${Math.min(...anos)}-${Math.max(...anos)}`, "años de convocatoria"]]) {
    const dato = crear("li");
    dato.append(crear("strong", "", String(cifra)), " ", nombre);
    totales.append(dato);
  }
  totales.hidden = false;
}

rellenar(selectorTipo, fichas.flatMap(ficha => ficha.documentos.map(item => item.tipo)));
const zonas = crearZonas({
  selector: selectorTerritorio,
  unica: !lista.hidden, // En el simulacro se pueden mezclar varias.
  contar: codigo => fichas.filter(({ examen }) => examen.ccaa === codigo || zonasDe(examen).includes(codigo)).length,
  alCambiar() { alAzar = null; guardarFiltros(); mostrar(); }
});
selectorTerritorio.closest("label").after(zonas.fichas);
zonas.pintar();
for (const ano of [...new Set(fichas.map(ficha => ficha.examen.ano))].sort((a, b) => b - a)) selectorAno.append(new Option(ano, ano));
for (const boton of botones) boton.addEventListener("click", () => elegirDisciplina(boton.dataset.disciplina));
formulario.addEventListener("input", () => { alAzar = null; mostrar(); });
formulario.addEventListener("change", guardarFiltros);
if (botonAzar) {
  const tirar = () => {
    // No repite ninguna hasta que han salido todas.
    let quedan = visiblesAhora.filter(({ id }) => !yaSalidas.has(id));
    if (!quedan.length) {
      for (const { id } of visiblesAhora) yaSalidas.delete(id);
      quedan = visiblesAhora.filter(ficha => ficha !== alAzar);
      if (!quedan.length) quedan = visiblesAhora;
    }
    alAzar = quedan[Math.floor(Math.random() * quedan.length)];
    yaSalidas.add(alAzar.id);
    abiertas.clear();
    abiertas.add(alAzar.id);
    mostrar();
    for (const boton of [botonAzar, otraAzar]) {
      boton.classList.remove("is-rolling");
      void boton.offsetWidth; // Reinicia el giro del dado.
      boton.classList.add("is-rolling");
    }
    // En el móvil, los filtros tapan el resultado: se baja hasta él.
    const cabecera = recuento.parentElement.getBoundingClientRect();
    if (cabecera.top > innerHeight * 0.6 || cabecera.top < 0) window.scrollBy({ top: cabecera.top - 90, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  botonAzar.addEventListener("click", tirar);
  otraAzar.addEventListener("click", tirar);
  otraAzar.setAttribute("aria-label", "Otra al azar");
  salirAzar.setAttribute("aria-label", "Volver al listado");
  salirAzar.addEventListener("click", () => {
    alAzar = null;
    abiertas.clear();
    mostrar();
    botonAzar.focus();
  });
}
formulario.addEventListener("submit", evento => evento.preventDefault());
formulario.addEventListener("reset", () => requestAnimationFrame(() => { zonas.poner([]); elegirDisciplina(""); }));

const parametros = new URLSearchParams(location.search);
if (parametros.has("sorteo") && !lista.hidden) location.replace(`simulacro.html?sorteo=${encodeURIComponent(parametros.get("sorteo"))}`); // Enlaces antiguos.
// La página de compartir/ carga este banco dentro de sí misma; ahí el identificador va en el nombre del archivo.
const practica = location.pathname.match(/\/compartir\/([^/]+?)(?:\.html)?$/)?.[1];
if (practica) {
  const canonica = crear("link");
  canonica.rel = "canonical";
  canonica.href = `compartir/${practica}.html`;
  document.head.append(canonica);
  mostrarPractica(fichas.find(({ id }) => id === practica));
} else if (parametros.has("practica")) {
  // Enlaces antiguos: se pasa a la dirección que lleva la miniatura.
  const ficha = fichas.find(({ id }) => id === parametros.get("practica"));
  if (ficha) location.replace(`compartir/${ficha.id}.html`);
  else mostrarPractica();
} else {
  const pedida = parametros.get("disciplina");
  if (botones.some(boton => boton.dataset.disciplina === pedida)) disciplina = pedida;
  for (const [campo, clave] of [[busqueda, "buscar"], [selectorTipo, "tipo"], [selectorAno, "ano"], [selectorMarca, "marca"], [selectorRepetidas, "repetidas"]]) {
    campo.value = parametros.get(clave) || "";
    if (campo.selectedIndex === -1) campo.value = "";
  }
  // Los enlaces antiguos llevan el nombre de la comunidad en vez de su código.
  zonas.poner((parametros.get("comunidad") || "").split(",").map(valor => territorios.find(([, nombre]) => nombre === valor)?.[0] || valor));
  mostrar();
}
