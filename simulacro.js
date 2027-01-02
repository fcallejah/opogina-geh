// Simulacro de examen: sortea temas (de una a cinco bolas), tres prácticas (una por disciplina) o las dos cosas.
(() => {
  const caja = document.querySelector("#simulacro");
  if (caja.hidden) return; // Página de una sola práctica.
  const $ = selector => caja.querySelector(selector);
  const boton = $(".dice");
  const resultado = $(".draw-result");
  const aviso = $(".dice-status");
  // Cada animación saca de una vez los temas y las prácticas.
  const ponerAparato = { bombo: ponerBombo, dado: ponerDado, saco: ponerSaco };
  const escenas = {};
  function mostrarAparato(nombre) {
    if (!escenas[nombre]) {
      const hueco = document.createElement("span");
      hueco.className = `draw-device is-${nombre}`;
      $(".draw-stage").append(hueco);
      escenas[nombre] = { hueco, mover: ponerAparato[nombre](hueco) };
    }
    for (const [otro, { hueco }] of Object.entries(escenas)) hueco.hidden = otro !== nombre;
    return escenas[nombre].mover;
  }
  const crear = (etiqueta, clase, texto) => {
    const elemento = document.createElement(etiqueta);
    if (clase) elemento.className = clase;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
  };
  const hoja = document.querySelector("#practica-sorteada");
  const clave = "opogina-geh:simulacro";
  let bolas = 5, opciones = 1, modo = "ambos", animacion = "bombo", recientes = [];
  try {
    const guardado = JSON.parse(localStorage.getItem(clave)) || {};
    if (guardado.bolas >= 1 && guardado.bolas <= 5) bolas = guardado.bolas;
    if (guardado.opciones === 2) opciones = 2;
    if (["tema", "ambos", "practica"].includes(guardado.modo)) modo = guardado.modo;
    if (ponerAparato[guardado.animacion]) animacion = guardado.animacion;
  } catch (error) { /* Se usan los valores iniciales. */ }
  const recordar = () => { try { localStorage.setItem(clave, JSON.stringify({ bolas, opciones, modo, animacion })); } catch (error) { /* Solo no se recuerda. */ } };

  let sacando = false;
  const pide = parte => modo === "ambos" || modo === parte;
  function pintar() {
    for (const opcion of caja.querySelectorAll("[data-bolas]")) opcion.setAttribute("aria-pressed", String(Number(opcion.dataset.bolas) === bolas));
    for (const opcion of caja.querySelectorAll("[data-opciones]")) opcion.setAttribute("aria-pressed", String(Number(opcion.dataset.opciones) === opciones));
    for (const opcion of caja.querySelectorAll("[data-modo]")) opcion.setAttribute("aria-pressed", String(opcion.dataset.modo === modo));
    for (const opcion of caja.querySelectorAll("[data-para]")) opcion.hidden = !pide(opcion.dataset.para);
    $("#animacion").value = animacion;
    caja.dataset.animacion = animacion;
    if (!sacando) {
      const nombre = { bombo: "Girar el bombo", dado: "Tirar el dado", saco: "Meter la mano" }[animacion];
      mostrarAparato(animacion);
      $(".dice-text").textContent = actual ? "Sortear otra vez" : nombre;
    }
  }
  for (const opcion of caja.querySelectorAll("[data-bolas]")) opcion.addEventListener("click", () => { bolas = Number(opcion.dataset.bolas); recordar(); pintar(); });
  for (const opcion of caja.querySelectorAll("[data-opciones]")) opcion.addEventListener("click", () => { opciones = Number(opcion.dataset.opciones); recordar(); pintar(); });
  for (const opcion of caja.querySelectorAll("[data-modo]")) opcion.addEventListener("click", () => { modo = opcion.dataset.modo; recordar(); pintar(); });
  $("#animacion").addEventListener("change", evento => { animacion = evento.target.value; recordar(); resultado.classList.add("is-restored"); pintar(); });

  function bomboTemas() {
    const todos = temas.map((_, i) => i + 1);
    const estados = progreso.leer();
    const { repasar, favoritas } = marcas.leer();
    return { todos, elegidos: todos.filter(n => estados[n]), repasar: todos.filter(n => repasar.includes(`tema-${n}`)), favoritas: todos.filter(n => favoritas.includes(`tema-${n}`)) }[$("#bombo").value];
  }

  const laminaBola = numero => `assets/sorteo/bola-${numero < 20 ? "geografia" : numero < 55 ? "historia" : numero < 66 ? "arte" : "actual"}.webp`;
  function crearBola(numero, orden) {
    const [nombre] = bloques.find(([, desde, hasta]) => numero >= desde && numero <= hasta);
    const linea = crear("li");
    linea.style.setProperty("--orden", orden);
    const enlace = crear("a", "draw-topic");
    enlace.href = `apuntes/tema-${numero}.html`;
    const bola = crear("span", "ball");
    bola.dataset.bloque = nombre;
    bola.append(crear("b", "", numero));
    const texto = crear("span", "draw-name");
    texto.append(crear("small", "", nombre), crear("strong", "", temas[numero - 1][0]));
    const estado = progreso.leer()[numero];
    const notas = [estado === "hecho" ? ["hecho", "Estudiado"] : estado ? ["", "Elegido"] : null, marcas.tiene("repasar", `tema-${numero}`) ? ["repasar", "Para repasar"] : null, marcas.tiene("favoritas", `tema-${numero}`) ? ["favorita", "Favorito"] : null].filter(Boolean);
    for (const [tipo, palabra] of notas) {
      const nota = crear("span", "draw-mark");
      if (tipo) { nota.dataset.marca = tipo; nota.innerHTML = iconosMarca[tipo]; }
      nota.append(palabra);
      texto.append(nota);
    }
    enlace.append(bola, texto);
    linea.append(enlace);
    return linea;
  }

  function bomboPracticas() {
    const { repasar, hechas, favoritas } = marcas.leer();
    const opcion = $("#bombo-practicas").value;
    if (opcion === "todas") return fichas;
    if (opcion === "nuevas") return fichas.filter(ficha => !hechas.includes(ficha.id));
    return fichas.filter(ficha => (opcion === "favoritas" ? favoritas : repasar).includes(ficha.id));
  }

  // Una práctica de cada disciplina, o dos para elegir. Evita repetir las últimas mientras queden otras.
  const disciplinas = ["Geografía", "Historia", "Historia del Arte"];
  function sacarPracticas(bombo, porDisciplina) {
    const salen = [];
    for (const disciplina of disciplinas) for (let vez = 0; vez < porDisciplina; vez += 1) {
      const posibles = bombo.filter(ficha => ficha.disciplina === disciplina && !salen.some(otra => otra === ficha || repetidas.some(([, ids]) => ids.includes(otra.id) && ids.includes(ficha.id))));
      if (!posibles.length) continue;
      const nuevas = posibles.filter(ficha => !recientes.includes(ficha.id));
      const distintas = posibles.filter(ficha => !recientes.slice(-3 * porDisciplina).includes(ficha.id));
      const opciones = nuevas.length ? nuevas : distintas.length ? distintas : posibles;
      salen.push(opciones[azar(opciones.length)]);
    }
    recientes = [...recientes, ...salen.map(ficha => ficha.id)].slice(-90);
    return salen;
  }

  // [disciplina, prácticas]: con dos, son la opción A y la opción B.
  const porDisciplinas = salen => disciplinas.map(disciplina => [disciplina, salen.filter(ficha => ficha.disciplina === disciplina)]).filter(([, suyas]) => suyas.length);
  const enumerar = salen => porDisciplinas(salen).map(([disciplina, suyas]) => suyas.length > 1 ? `${disciplina} (A o B)` : disciplina).join(", ");
  function mostrarHoja(salen) {
    const grupos = porDisciplinas(salen);
    const conOpciones = grupos.some(([, suyas]) => suyas.length > 1);
    hoja.replaceChildren(crear("h2", "draw-practice-title", grupos.length === 1 ? "Tu práctica" : `Tus ${grupos.length === 3 ? "tres" : "dos"} prácticas`));
    if (conOpciones) hoja.append(crear("p", "draw-practice-lead", "En cada disciplina, elige una de las dos opciones."));
    for (const [disciplina, suyas] of grupos) {
      const tarjetas = suyas.map((ficha, i) => {
        const tarjeta = crearFicha(ficha, false, true);
        tarjeta.removeAttribute("id"); // La misma práctica está también en el listado.
        tarjeta.dataset.practica = ficha.id;
        if (suyas.length > 1) tarjeta.prepend(crear("p", "draw-option", `Opción ${"AB"[i]}`));
        return tarjeta;
      });
      if (suyas.length === 1) { hoja.append(...tarjetas); continue; }
      const grupo = crear("section", "draw-pair");
      grupo.append(crear("h3", "draw-pair-title", disciplina), ...tarjetas);
      hoja.append(grupo);
    }
    hoja.hidden = false;
  }

  const frase = (texto, sabidos, total) => sabidos === null ? texto : `${texto} Has estudiado ${sabidos} de ${total}.`;
  const vacios = {
    "tema:elegidos": "Todavía no has elegido temas. Puedes hacerlo en «Empieza aquí».",
    "tema:repasar": "Todavía no has marcado temas para repasar.",
    "tema:favoritas": "Todavía no tienes temas favoritos: márcalos con la estrella.",
    "practica:favoritas": "Todavía no tienes prácticas favoritas: márcalas con la estrella.",
    "practica:repasar": "Todavía no has marcado prácticas para repasar.",
    "practica:nuevas": "Ya has estudiado todas las prácticas. Elige otro grupo."
  };

  async function sortear() {
    if (sacando) return;
    const temasPosibles = pide("tema") ? bomboTemas() : [];
    const practicasPosibles = pide("practica") ? bomboPracticas() : [];
    const falta = pide("tema") && !temasPosibles.length ? vacios[`tema:${$("#bombo").value}`] : pide("practica") && !practicasPosibles.length ? vacios[`practica:${$("#bombo-practicas").value}`] : "";
    if (falta) { aviso.textContent = falta; return; }
    if (actual && !await confirmar()) return;
    borrarSimulacro();
    resultado.replaceChildren();
    hoja.hidden = true;
    aviso.textContent = "";
    sacando = true;
    boton.setAttribute("aria-disabled", "true");
    const [conTemas, conPractica, cuantas, porDisciplina] = [pide("tema"), pide("practica"), bolas, opciones]; // Por si se cambia algo mientras rueda.
    const mover = mostrarAparato(animacion);
    const partes = [];
    let sorteados = [], practicasSorteadas = [];
    resultado.classList.remove("is-restored");
    if (conTemas) {
      const salen = [];
      const total = Math.min(cuantas, temasPosibles.length);
      while (salen.length < total) salen.push(...temasPosibles.splice(azar(temasPosibles.length), 1));
      if (animacion !== "saco") for (const n of salen) new Image().src = laminaBola(n); // Se cargan mientras gira el aparato.
      sorteados = salen;
      await mover(salen[0]);
      resultado.replaceChildren(...salen.map(crearBola));
      const estados = progreso.leer();
      const lleva = Object.values(estados).includes("hecho");
      partes.push(frase(`${total === 1 ? "Tema" : "Temas"}: ${salen.join(", ")}.`, lleva ? salen.filter(n => estados[n] === "hecho").length : null, total));
      if (total < cuantas) partes.push(`En ese grupo solo hay ${total}.`);
      aviso.textContent = partes.join(" ");
    }
    if (conPractica) {
      const salen = practicasSorteadas = sacarPracticas(practicasPosibles, porDisciplina);
      if (!conTemas) await mover();
      mostrarHoja(salen);
      partes.push(`${salen.length === 1 ? "Práctica" : "Prácticas"}: ${enumerar(salen)}.`);
      const faltan = disciplinas.filter(disciplina => !salen.some(ficha => ficha.disciplina === disciplina));
      if (faltan.length) partes.push(`En ese grupo no hay de ${faltan.join(" ni de ")}.`);
    }
    aviso.textContent = partes.join(" ");
    if (conPractica && !conTemas) hoja.scrollIntoView({ block: "start", behavior: sinMovimiento() ? "auto" : "smooth" });
    boton.removeAttribute("aria-disabled");
    sacando = false;
    $(".dice-text").textContent = "Sortear otra vez";
    guardarSimulacro(sorteados, practicasSorteadas, aviso.textContent);
  }
  boton.addEventListener("click", sortear);

  // El simulacro se guarda en este navegador hasta que se sortea otro.
  const claveActual = "opogina-geh:simulacros";
  let actual = null;
  try {
    const [guardado] = JSON.parse(localStorage.getItem(claveActual)) || [];
    if (Array.isArray(guardado?.temas) && Array.isArray(guardado.practicas)) actual = guardado;
  } catch (error) { /* Se empieza sin ninguno. */ }
  const botonPdf = crear("button", "draw-pdf");
  botonPdf.type = "button";
  botonPdf.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M14 2.5H5.5v19h13V7zM14 2.5V7h4.5"/><rect x="2" y="11" width="16" height="7" fill="#b3261e" stroke="none"/><text x="10" y="16.4" fill="#fff" stroke="none" font-family="Arial, sans-serif" font-size="5.6" font-weight="700" text-anchor="middle">PDF</text></svg><span>Guardar en PDF</span>';
  botonPdf.hidden = true;
  boton.after(botonPdf);

  // La pregunta sale justo debajo del botón, sin tapar la página.
  const pregunta = crear("div", "draw-ask");
  const cancelar = crear("button", "", "Cancelar"), eliminar = crear("button", "is-danger", "Sí, sortear");
  const textoPregunta = crear("p");
  const respuestas = crear("div");
  let responder = null;
  textoPregunta.append(crear("strong", "", "¿Seguro?"), " Esto borrará el simulacro actual.");
  textoPregunta.id = "pregunta-sorteo";
  pregunta.setAttribute("role", "group");
  pregunta.setAttribute("aria-labelledby", textoPregunta.id);
  cancelar.type = eliminar.type = "button";
  pregunta.hidden = true;
  respuestas.append(cancelar, eliminar);
  pregunta.append(textoPregunta, respuestas);
  boton.after(pregunta);
  const contestar = si => {
    pregunta.hidden = true;
    boton.focus({ preventScroll: true });
    responder?.(si);
    responder = null;
  };
  cancelar.addEventListener("click", () => contestar(false));
  eliminar.addEventListener("click", () => contestar(true));
  pregunta.addEventListener("keydown", evento => { if (evento.key === "Escape") contestar(false); });
  const confirmar = () => new Promise(resolver => {
    if (responder) { contestar(false); return resolver(false); } // Pulsar otra vez el botón cierra la pregunta.
    responder = resolver;
    pregunta.hidden = false;
    cancelar.focus({ preventScroll: true });
    pregunta.scrollIntoView({ block: "nearest" });
  });

  const fechaDe = ({ fecha }) => new Date(fecha).toLocaleString("es-ES", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
  function borrarSimulacro() {
    actual = null;
    botonPdf.hidden = true;
    document.body.classList.remove("is-exam"); // La hoja preparada era de este simulacro.
    try { localStorage.removeItem(claveActual); } catch (error) { /* No había nada guardado. */ }
  }
  function guardarSimulacro(temasSorteados, practicasElegidas, texto) {
    actual = { fecha: Date.now(), temas: temasSorteados, practicas: practicasElegidas.map(({ id }) => id), texto };
    botonPdf.hidden = false;
    try { localStorage.setItem(claveActual, JSON.stringify([actual])); } catch (error) { /* Solo no se recuerda. */ }
  }
  const practicasDe = simulacro => simulacro.practicas.map(id => fichas.find(ficha => ficha.id === id)).filter(Boolean);
  function verSimulacro(simulacro) {
    resultado.classList.add("is-restored"); // Sin volver a lanzar las bolas.
    resultado.replaceChildren(...simulacro.temas.filter(n => temas[n - 1]).map(crearBola));
    const salen = practicasDe(simulacro);
    if (salen.length) mostrarHoja(salen);
    aviso.textContent = `Simulacro del ${fechaDe(simulacro)}. ${simulacro.texto || ""}`;
    botonPdf.hidden = false;
  }

  const conRotulo = ({ examen, parte }) => {
    const linea = crear("p", "exam-where"), etiqueta = crear("span", "rotulo");
    etiqueta.append(...rotuloDe(sitioDe(examen), examen.ano, "Cayó en "));
    linea.append(etiqueta, ` ${parte}.`);
    return linea;
  };
  const repetidaImpresa = ficha => {
    const linea = crearRepetida(ficha);
    linea.querySelectorAll("a").forEach(enlace => { const etiqueta = crear("span", "rotulo"); etiqueta.append(...enlace.childNodes); enlace.replaceWith(etiqueta); });
    return linea;
  };
  // Hoja de examen para imprimir o guardar en PDF: sin pistas; las soluciones y los créditos, en la última página.
  const impreso = crear("section", "exam-sheet");
  impreso.setAttribute("aria-hidden", "true");
  document.body.append(impreso);
  function documentoImpreso(item, examen) {
    const bloque = crear("div", "exam-document");
    if (item.nombre) bloque.append(crear("h4", "", item.nombre));
    if (item.imagen) {
      const imagen = crear("img");
      Object.assign(imagen, { src: item.imagen, alt: item.alt || "", width: item.ancho, height: item.alto });
      bloque.append(imagen);
    }
    for (const parrafo of item.lectura || []) bloque.append(crearTexto("p", parrafo));
    if (item.texto && !item.lectura && !item.imagen) bloque.append(crearTexto("p", item.texto));
    if (item.pie) {
      const pie = crearTexto("p", item.pie);
      pie.className = "exam-caption";
      bloque.append(pie);
    }
    if (!item.imagen && !item.lectura && item.pagina) bloque.append(crear("p", "exam-caption", `El documento está en la página ${item.pagina} del examen: ${new URL(examen.pdf || examen.fuente.url, document.baseURI).href}`));
    return bloque;
  }
  function prepararHoja(simulacro) {
    const salen = practicasDe(simulacro);
    const partes = [crear("h1", "", "Simulacro de examen"), crear("p", "exam-subject", "Geografía e Historia · Cuerpo de Profesores de Enseñanza Secundaria")];
    const datos = crear("p", "exam-data");
    datos.append(crear("span", "", "Fecha:"), crear("span", "", "Hora de inicio:"), crear("span", "", "Hora de fin:"));
    partes.push(datos);
    if (simulacro.temas.length) {
      partes.push(crear("h2", "", "Ejercicio teórico"), crear("p", "", simulacro.temas.length === 1 ? "Desarrolla el siguiente tema:" : `Desarrolla uno de los siguientes ${["dos", "tres", "cuatro", "cinco"][simulacro.temas.length - 2]} temas, sacados al azar:`));
      const relacion = crear("ul", "exam-topics");
      for (const n of simulacro.temas) {
        const linea = crear("li");
        linea.append(crear("strong", "", `Tema ${n}. `), temas[n - 1][1]);
        relacion.append(linea);
      }
      partes.push(relacion);
    }
    if (salen.length) {
      partes.push(crear("h2", simulacro.temas.length ? "exam-practical" : "", "Ejercicio práctico"));
      const soluciones = crear("div", "exam-answers");
      soluciones.append(crear("h2", "", "Soluciones y créditos"), crear("p", "", "No mires esta página hasta haber terminado."));
      porDisciplinas(salen).forEach(([disciplina, suyas], i) => suyas.forEach((ficha, j) => {
        const practica = crear("article", j ? "exam-practice is-other" : "exam-practice");
        const opcion = suyas.length > 1 ? `Opción ${"AB"[j]}` : "";
        if (!j) practica.append(crear("h3", "", `${i + 1}. ${disciplina}${opcion ? ": elige una de las dos opciones" : ""}`));
        if (opcion) practica.append(crear("h3", "exam-option", opcion));
        practica.append(...ficha.apartados.map(texto => crearTexto("p", texto)));
        if (ficha.esOpcion) practica.append(crear("p", "exam-caption", avisoOpcion(ficha)));
        practica.append(...ficha.documentos.map(item => documentoImpreso(item, ficha.examen)));
        partes.push(practica);
        soluciones.append(crear("h3", "", `${i + 1}. ${disciplina}${opcion && `. ${opcion}`}`), conRotulo(ficha));
        if (seRepite(ficha.id)) soluciones.append(repetidaImpresa(ficha));
        for (const item of ficha.documentos) if (item.solucion || item.credito) {
          const linea = crear("p");
          if (item.nombre) linea.append(crear("strong", "", `${item.nombre}. `));
          linea.append(...conCursivas([item.solucion, item.credito].filter(Boolean).join(" ")));
          soluciones.append(linea);
        }
        soluciones.append(crear("p", "exam-caption", `Pistas y guion: ${new URL(`compartir/${ficha.id}.html`, document.baseURI).href}`));
      }));
      partes.push(soluciones);
    }
    impreso.replaceChildren(...partes);
  }
  const tituloPagina = document.title;
  addEventListener("afterprint", () => setTimeout(() => { document.title = tituloPagina; }, 5000)); // Con margen: en el iPad avisa antes de terminar.
  botonPdf.addEventListener("click", async () => {
    if (!actual) return;
    botonPdf.disabled = true;
    prepararHoja(actual);
    await Promise.allSettled([...impreso.querySelectorAll("img")].map(imagen => imagen.decode()));
    document.body.classList.add("is-exam");
    document.title = `Simulacro de examen ${new Date(actual.fecha).toLocaleDateString("sv-SE")}`; // Nombre con el que se guarda el PDF.
    botonPdf.disabled = false;
    print();
  });

  // La práctica sorteada y su ficha del listado comparten las marcas.
  hoja.addEventListener("click", evento => { if (evento.target.closest("[data-marca]")) mostrar(); });
  document.querySelector("#practice-list").addEventListener("click", evento => {
    const marca = evento.target.closest("button[data-marca]");
    if (!marca) return;
    const { id } = marca.closest(".practice-card");
    hoja.querySelector(`[data-practica="${id}"] button[data-marca="${marca.dataset.marca}"]`)?.setAttribute("aria-pressed", marca.getAttribute("aria-pressed"));
  });

  // Desde otras páginas: banco.html?sorteo=tema | ambos | practica tira el dado al entrar.
  const direccion = new URL(location.href);
  const pedido = direccion.searchParams.get("sorteo");
  if (["tema", "ambos", "practica"].includes(pedido)) {
    modo = pedido;
    direccion.searchParams.delete("sorteo");
    history.replaceState(null, "", direccion);
    setTimeout(sortear, 400);
  }
  pintar();
  if (actual) verSimulacro(actual);
})();
