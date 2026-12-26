// Simulacro de examen: sortea temas (de una a cinco bolas), tres prácticas (una por disciplina) o las dos cosas.
(() => {
  const caja = document.querySelector("#simulacro");
  if (caja.hidden) return; // Página de una sola práctica.
  const $ = selector => caja.querySelector(selector);
  const boton = $(".dice");
  const resultado = $(".draw-result");
  const aviso = $(".dice-status");
  // Qué aparato saca los temas y cuál la práctica en cada animación.
  const aparatos = { mixta: { tema: "bombo", practica: "dados" }, saco: { tema: "saco", practica: "saco" }, dado: { tema: "dado", practica: "dados" } };
  const ponerAparato = { bombo: ponerBombo, dado: ponerDado, dados: ponerDados, saco: ponerSaco };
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
  let bolas = 5, modo = "ambos", animacion = "mixta", recientes = [];
  try {
    const guardado = JSON.parse(localStorage.getItem(clave)) || {};
    if (guardado.bolas >= 1 && guardado.bolas <= 5) bolas = guardado.bolas;
    if (["tema", "ambos", "practica"].includes(guardado.modo)) modo = guardado.modo;
    if (aparatos[guardado.animacion]) animacion = guardado.animacion;
  } catch (error) { /* Se usan los valores iniciales. */ }
  const recordar = () => { try { localStorage.setItem(clave, JSON.stringify({ bolas, modo, animacion })); } catch (error) { /* Solo no se recuerda. */ } };

  let sacando = false;
  const pide = parte => modo === "ambos" || modo === parte;
  // Con «Solo dado», una única tirada de tres dados sirve para todo.
  const aparatoInicial = () => modo === "practica" || (modo === "ambos" && animacion === "dado") ? aparatos[animacion].practica : aparatos[animacion].tema;
  function pintar() {
    for (const opcion of caja.querySelectorAll("[data-bolas]")) opcion.setAttribute("aria-pressed", String(Number(opcion.dataset.bolas) === bolas));
    for (const opcion of caja.querySelectorAll("[data-modo]")) opcion.setAttribute("aria-pressed", String(opcion.dataset.modo === modo));
    for (const opcion of caja.querySelectorAll("[data-para]")) opcion.hidden = !pide(opcion.dataset.para);
    $("#animacion").value = animacion;
    caja.dataset.animacion = animacion;
    if (!sacando) {
      const nombre = { bombo: "Girar el bombo", dado: "Tirar el dado", dados: "Tirar los dados", saco: "Meter la mano" }[aparatoInicial()];
      mostrarAparato(aparatoInicial());
      $(".dice-text").textContent = nombre;
    }
  }
  for (const opcion of caja.querySelectorAll("[data-bolas]")) opcion.addEventListener("click", () => { bolas = Number(opcion.dataset.bolas); recordar(); pintar(); });
  for (const opcion of caja.querySelectorAll("[data-modo]")) opcion.addEventListener("click", () => { modo = opcion.dataset.modo; recordar(); pintar(); });
  $("#animacion").addEventListener("change", evento => { animacion = evento.target.value; recordar(); resultado.replaceChildren(); pintar(); });

  function bomboTemas() {
    const todos = temas.map((_, i) => i + 1);
    const estados = progreso.leer();
    const { repasar } = marcas.leer();
    return { todos, elegidos: todos.filter(n => estados[n]), repasar: todos.filter(n => repasar.includes(`tema-${n}`)) }[$("#bombo").value];
  }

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
    const notas = [estado === "hecho" ? ["hecho", "Estudiado"] : estado ? ["", "Elegido"] : null, marcas.tiene("repasar", `tema-${numero}`) ? ["repasar", "Para repasar"] : null].filter(Boolean);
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
    const { repasar, hechas } = marcas.leer();
    const opcion = $("#bombo-practicas").value;
    if (opcion === "todas") return fichas;
    if (opcion === "nuevas") return fichas.filter(ficha => !hechas.includes(ficha.id));
    return fichas.filter(ficha => repasar.includes(ficha.id));
  }

  // Una práctica de cada disciplina. Evita repetir las últimas mientras queden otras.
  const disciplinas = ["Geografía", "Historia", "Historia del Arte"];
  function sacarPracticas(bombo) {
    const salen = [];
    for (const disciplina of disciplinas) {
      const posibles = bombo.filter(ficha => ficha.disciplina === disciplina);
      if (!posibles.length) continue;
      const nuevas = posibles.filter(ficha => !recientes.includes(ficha.id));
      const distintas = posibles.filter(ficha => !recientes.slice(-3).includes(ficha.id));
      const opciones = nuevas.length ? nuevas : distintas.length ? distintas : posibles;
      salen.push(opciones[azar(opciones.length)]);
    }
    recientes = [...recientes, ...salen.map(ficha => ficha.id)].slice(-90);
    return salen;
  }

  function mostrarHoja(salen) {
    const pestanas = crear("div", "draw-tabs");
    pestanas.setAttribute("role", "group");
    pestanas.setAttribute("aria-label", "Qué práctica ver");
    const partes = salen.map(ficha => {
      const parte = crear("div", "draw-sheet");
      parte.dataset.practica = ficha.id;
      const tarjeta = crearFicha(ficha, true);
      tarjeta.removeAttribute("id"); // La misma práctica está también en el listado.
      const abrir = crear("a", "", "Abrir en su página");
      abrir.href = `banco.html?practica=${ficha.id}`;
      parte.append(crear("h2", "draw-practice-title", ficha.titulo), tarjeta, abrir);
      const pestana = crear("button");
      pestana.type = "button";
      pestana.dataset.disciplina = ficha.disciplina;
      pestana.append(crear("small", "", ficha.disciplina), crear("strong", "", ficha.titulo));
      pestana.addEventListener("click", () => ver(parte));
      pestanas.append(pestana);
      return parte;
    });
    function ver(elegida) {
      partes.forEach((parte, i) => {
        parte.hidden = parte !== elegida;
        pestanas.children[i].setAttribute("aria-pressed", String(parte === elegida));
      });
    }
    ver(partes[0]);
    hoja.replaceChildren(crear("p", "draw-practice-label", salen.length === 1 ? "Tu práctica" : `Tus ${salen.length === 3 ? "tres" : "dos"} prácticas`), pestanas, ...partes);
    hoja.hidden = false;
  }

  const frase = (texto, sabidos, total) => sabidos === null ? texto : `${texto} Has estudiado ${sabidos} de ${total}.`;
  const vacios = {
    "tema:elegidos": "Todavía no has elegido temas. Puedes hacerlo en «Empieza aquí».",
    "tema:repasar": "Todavía no has marcado temas para repasar.",
    "practica:repasar": "Todavía no has marcado prácticas para repasar.",
    "practica:nuevas": "Ya has estudiado todas las prácticas. Elige otro grupo."
  };

  async function sortear() {
    if (sacando) return;
    const temasPosibles = pide("tema") ? bomboTemas() : [];
    const practicasPosibles = pide("practica") ? bomboPracticas() : [];
    const falta = pide("tema") && !temasPosibles.length ? vacios[`tema:${$("#bombo").value}`] : pide("practica") && !practicasPosibles.length ? vacios[`practica:${$("#bombo-practicas").value}`] : "";
    resultado.replaceChildren();
    hoja.hidden = true;
    aviso.textContent = falta;
    if (falta) return;
    sacando = true;
    boton.setAttribute("aria-disabled", "true");
    const [conTemas, conPractica, cuantas] = [pide("tema"), pide("practica"), bolas]; // Por si se cambia algo mientras rueda.
    const { tema, practica } = aparatos[animacion];
    const partes = [];
    if (conTemas) {
      const salen = [];
      const total = Math.min(cuantas, temasPosibles.length);
      while (salen.length < total) salen.push(...temasPosibles.splice(azar(temasPosibles.length), 1));
      await mostrarAparato(conPractica && tema === "dado" ? practica : tema)(salen[0]);
      resultado.replaceChildren(...salen.map(crearBola));
      const estados = progreso.leer();
      const lleva = Object.values(estados).includes("hecho");
      partes.push(frase(`${total === 1 ? "Tema" : "Temas"}: ${salen.join(", ")}.`, lleva ? salen.filter(n => estados[n] === "hecho").length : null, total));
      if (total < cuantas) partes.push(`En ese grupo solo hay ${total}.`);
      aviso.textContent = partes.join(" ");
    }
    if (conPractica) {
      const salen = sacarPracticas(practicasPosibles);
      // Con los dados basta una tirada para las dos cosas; con el bombo y el saquito, primero salen los temas y luego las prácticas.
      if (!conTemas || tema !== "dado") {
        if (conTemas && !sinMovimiento()) await esperar(700 + cuantas * 170);
        await mostrarAparato(practica)();
      }
      mostrarHoja(salen);
      partes.push(`${salen.length === 1 ? "Práctica" : "Prácticas"}: ${salen.map(ficha => ficha.disciplina).join(", ")}.`);
      const faltan = disciplinas.filter(disciplina => !salen.some(ficha => ficha.disciplina === disciplina));
      if (faltan.length) partes.push(`En ese grupo no hay de ${faltan.join(" ni de ")}.`);
    }
    aviso.textContent = partes.join(" ");
    if (conPractica && !conTemas) hoja.scrollIntoView({ block: "start", behavior: sinMovimiento() ? "auto" : "smooth" });
    boton.removeAttribute("aria-disabled");
    sacando = false;
    $(".dice-text").textContent = "Sortear otra vez";
  }
  boton.addEventListener("click", sortear);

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
})();
