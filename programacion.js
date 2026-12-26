// Requisitos, rúbricas y currículo de cada comunidad para la programación y la unidad didáctica.
(() => {
  const clave = "opogina-geh:comunidad";
  const $ = selector => document.querySelector(selector);
  const crear = (etiqueta, clase, texto) => {
    const elemento = document.createElement(etiqueta);
    if (clase) elemento.className = clase;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
  };
  const externo = ([texto, url]) => {
    const enlace = crear("a", "", texto);
    enlace.href = url;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    return enlace;
  };
  const numero = valor => valor.toLocaleString("es-ES", { maximumFractionDigits: 2 });
  const nombre = codigo => territorios.find(([id]) => id === codigo)?.[1];
  let codigo = "";

  const opciones = $("#comunidades");
  for (const [id, texto] of territorios) {
    const boton = crear("button", "", texto);
    boton.type = "button";
    boton.dataset.codigo = id;
    boton.addEventListener("click", () => {
      try { localStorage.setItem(clave, id); } catch (error) { console.warn("No se ha podido guardar la comunidad:", error); }
      mostrar(id);
    });
    opciones.append(boton);
  }

  function tablaRubrica({ titulo, filas }) {
    const total = filas.reduce((suma, fila) => suma + fila[1], 0);
    const tabla = crear("table", "topic-table rubric");
    tabla.append(crear("caption", "", titulo));
    const cabeza = tabla.createTHead().insertRow();
    for (const texto of ["Criterio", "Puntos", "Peso"]) { const celda = crear("th", "", texto); celda.scope = "col"; cabeza.append(celda); }
    const cuerpo = tabla.createTBody();
    for (const [criterio, puntos] of filas) {
      const fila = cuerpo.insertRow();
      fila.append(crear("td", "", criterio), crear("td", "", numero(puntos)));
      const celda = crear("td", "rubric-weight");
      celda.style.setProperty("--peso", `${puntos / total * 100}%`);
      celda.append(crear("span", "", `${numero(Math.round(puntos / total * 1000) / 10)} %`));
      fila.append(celda);
    }
    const pie = tabla.createTFoot().insertRow();
    pie.append(crear("th", "", "Total"), crear("td", "", numero(total)), crear("td", "", "100 %"));
    return tabla;
  }

  function mostrar(id) {
    codigo = id;
    const ficha = programacion[id];
    for (const boton of opciones.children) boton.setAttribute("aria-pressed", String(boton.dataset.codigo === id));
    $("#elige").hidden = Boolean(ficha);
    $("#contenido").hidden = !ficha;
    pintarCurriculo();
    pintarReparto();
    if (!ficha) return;
    $("#nombre-comunidad").textContent = nombre(id);
    $("#convocatoria").replaceChildren(crear("strong", "", ficha.convocatoria), crear("br"), ficha.estado);
    $("#aviso-ficha").hidden = !ficha.aviso;
    $("#aviso-ficha").textContent = ficha.aviso || "";
    const lista = $("#limites");
    lista.replaceChildren();
    for (const [termino, principal, detalle] of [
      ["Páginas", limite(ficha.paginas), ficha.cuenta], ["Unidades", limite(ficha.unidades), ficha.detalleUnidades], ["Formato", ficha.formato],
      ["Defensa de la programación", ficha.defensa], ["Unidad didáctica", ficha.exposicion], ["Cuánto pesa", ficha.peso], ["Penalizaciones", ficha.penalizacion]
    ]) {
      const linea = crear("div");
      const dato = crear("dd");
      if (detalle) dato.append(crear("strong", "", principal), crear("span", "", detalle)); else dato.append(principal);
      linea.append(crear("dt", "", termino), dato);
      lista.append(linea);
    }
    const rubricas = $("#rubricas");
    rubricas.replaceChildren();
    if (ficha.rubricas) rubricas.append(...ficha.rubricas.map(tablaRubrica));
    if (ficha.criterios) {
      const ul = crear("ul");
      ul.append(...ficha.criterios.lista.map(texto => crear("li", "", texto)));
      rubricas.append(crear("h4", "", ficha.criterios.titulo), ul);
    }
    if (ficha.notaRubrica) rubricas.append(crear("p", "program-note", ficha.notaRubrica));
    if (!ficha.rubricas && !ficha.criterios && !ficha.notaRubrica) rubricas.append(crear("p", "program-note", "No hemos encontrado una rúbrica con puntos para Geografía e Historia. Los criterios suelen publicarse pocos días o semanas antes del examen, en la web de la consejería."));
    const fuentes = $("#fuentes");
    fuentes.replaceChildren(...ficha.fuentes.map(fuente => { const li = crear("li"); li.append(externo(fuente)); return li; }));
  }

  // Currículo: texto estatal y enlace a la norma de la comunidad.
  const materia = $("#materia");
  for (const texto of Object.keys(curriculoEstatal)) materia.add(new Option(texto));
  const curso = $("#curso");
  let apartado = "competencias";
  function pintarCurriculo() {
    const datos = curriculoEstatal[materia.value];
    const etapa = materia.selectedIndex === 0 ? "eso" : "bach";
    const cursos = datos.cursos.filter(({ nombre }) => nombre);
    $("#campo-curso").hidden = !cursos.length || apartado === "competencias";
    if (curso.dataset.materia !== materia.value) {
      curso.replaceChildren(...cursos.map(({ nombre }) => new Option(nombre)));
      curso.dataset.materia = materia.value;
    }
    const elegido = datos.cursos[Math.max(0, curso.selectedIndex)] || datos.cursos[0];
    for (const boton of document.querySelectorAll("[data-apartado]")) boton.setAttribute("aria-pressed", String(boton.dataset.apartado === apartado));
    const caja = $("#curriculo-texto");
    caja.replaceChildren();
    if (apartado === "competencias") {
      const ol = crear("ol");
      ol.append(...datos.competencias.map(texto => crear("li", "", texto)));
      caja.append(ol);
    } else if (apartado === "criterios") {
      let grupo, anterior;
      for (const criterio of elegido.criterios) {
        const cual = criterio.split(".")[0];
        if (cual !== anterior) { grupo = crear("ul", "criteria"); caja.append(crear("h4", "", `Competencia específica ${cual}`), grupo); anterior = cual; }
        grupo.append(crear("li", "", criterio));
      }
    } else {
      elegido.saberes.forEach(([titulo, saberes], indice) => {
        const detalle = crear("details");
        detalle.open = indice === 0;
        const ul = crear("ul");
        ul.append(...saberes.map(texto => crear("li", "", texto)));
        detalle.append(crear("summary", "", `${"ABCDEFG"[indice]}. ${titulo}`), ul);
        caja.append(detalle);
      });
    }
    const norma = $("#norma");
    norma.replaceChildren();
    const propia = curriculos[codigo]?.[etapa];
    if (!propia) { norma.append("Elige arriba tu comunidad y aquí tendrás su decreto."); return; }
    norma.append(`En ${nombre(codigo)} rige: `, externo([propia.norma, propia.url]));
    if (propia.desarrollo) norma.append(", desarrollado por la ", externo([propia.desarrollo.norma, propia.desarrollo.url]));
    norma.append(". Cita siempre esa norma: puede ampliar o numerar de otra forma lo que lees aquí.");
    if (propia.modificada?.length) norma.append(` Modificada por: ${propia.modificada.join("; ")}.`);
  }
  materia.addEventListener("change", pintarCurriculo);
  curso.addEventListener("change", pintarCurriculo);
  for (const boton of document.querySelectorAll("[data-apartado]")) boton.addEventListener("click", () => { apartado = boton.dataset.apartado; pintarCurriculo(); });

  // Reparto de páginas: la mitad para el texto y la mitad para las tablas de las unidades.
  function pintarReparto() {
    const ficha = programacion[codigo];
    const maximo = ficha?.paginas[1] || 60;
    const unidades = ficha?.unidades[0] || 12;
    const mitad = maximo / 2;
    $("#reparto-titulo").textContent = `${ficha ? nombre(codigo) : "Ejemplo general"}: ${maximo} páginas y ${unidades} unidades`;
    $("#reparto-texto").textContent = `${numero(mitad)} páginas de texto`;
    $("#reparto-tablas").textContent = `${numero(mitad)} páginas de tablas: ${numero(Math.floor(mitad / unidades * 10) / 10)} por unidad`;
    for (const celda of document.querySelectorAll("[data-peso]")) celda.textContent = numero(Math.round(celda.dataset.peso / 30 * mitad * 2) / 2);
  }

  let inicial = "";
  try { inicial = localStorage.getItem(clave) || ""; } catch (error) { console.warn("No se ha podido leer la comunidad guardada:", error); }
  $("#revision").textContent = programacionRevisada;
  mostrar(Object.hasOwn(programacion, inicial) ? inicial : "");
})();
