// Recorrido en tres pasos para quien empieza la oposición.
(() => {
  const $ = selector => document.querySelector(selector);
  const crear = (etiqueta, clase, texto) => {
    const elemento = document.createElement(etiqueta);
    if (clase) elemento.className = clase;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
  };
  const pasos = ["temas", "practica", "programacion"];
  const botonesPaso = [...document.querySelectorAll("[data-paso]")];

  function abrir(paso, mover) {
    if (!pasos.includes(paso)) paso = "temas";
    for (const boton of botonesPaso) {
      if (boton.dataset.paso === paso) boton.setAttribute("aria-current", "step"); else boton.removeAttribute("aria-current");
    }
    for (const nombre of pasos) $(`#paso-${nombre}`).hidden = nombre !== paso;
    if (mover) { $(`#paso-${paso} h2`).focus({ preventScroll: true }); $(".steps").scrollIntoView({ block: "start" }); }
  }
  addEventListener("hashchange", () => abrir(location.hash.slice(1), true));

  // Paso 1: temas.
  let vista = "todos";
  let datos = progreso.leer();
  const lista = $("#lista-temas");
  const cuenta = (estado, desde = 1, hasta = 72) => Object.entries(datos).filter(([n, valor]) => n >= desde && n <= hasta && (!estado || valor === estado)).length;

  for (const [nombre, desde, hasta] of bloques) {
    const grupo = crear("section", "topic-group");
    const cabecera = crear("div", "topic-group-head");
    const cifra = crear("span", "topic-count");
    cifra.dataset.desde = desde;
    cifra.dataset.hasta = hasta;
    const todo = crear("button", "", "Elegir el bloque");
    todo.type = "button";
    todo.setAttribute("aria-label", `Elegir todos los temas de ${nombre}`);
    todo.addEventListener("click", () => {
      for (let n = desde; n <= hasta; n++) datos[n] ||= "plan";
      guardar();
    });
    cabecera.append(crear("h3", "", nombre), cifra, todo);
    const filas = crear("ul", "topic-rows");
    for (let n = desde; n <= hasta; n++) {
      const fila = crear("li", "topic-row");
      fila.dataset.tema = n;
      const enlace = crear("a", "", temas[n - 1][0]);
      enlace.href = `apuntes/tema-${n}.html`;
      enlace.title = temas[n - 1][1];
      const acciones = crear("span", "topic-actions");
      for (const [estado, texto] of [["plan", "Elegido"], ["hecho", "Estudiado"]]) {
        const boton = crear("button", "", texto);
        boton.type = "button";
        boton.dataset.estado = estado;
        boton.setAttribute("aria-label", `${texto}: tema ${n}, ${temas[n - 1][0]}`);
        boton.addEventListener("click", () => {
          if (estado === "plan") { if (datos[n]) delete datos[n]; else datos[n] = "plan"; }
          else datos[n] = datos[n] === "hecho" ? "plan" : "hecho";
          guardar();
        });
        acciones.append(boton);
      }
      const repaso = crear("button");
      repaso.type = "button";
      repaso.dataset.marca = "repasar";
      repaso.title = "Para repasar";
      repaso.innerHTML = iconosMarca.repasar;
      repaso.setAttribute("aria-label", `Para repasar: tema ${n}, ${temas[n - 1][0]}`);
      repaso.addEventListener("click", () => {
        const si = !marcas.tiene("repasar", `tema-${n}`);
        $("#aviso-guardado").textContent = marcas.poner("repasar", `tema-${n}`, si) ? "" : "Tu navegador no permite guardar las marcas.";
        pintar();
      });
      acciones.append(repaso);
      fila.append(crear("span", "topic-row-number", n), enlace, acciones);
      filas.append(fila);
    }
    grupo.append(cabecera, filas);
    lista.append(grupo);
  }

  function guardar() {
    $("#aviso-guardado").textContent = progreso.guardar(datos) ? "" : "Tu navegador no permite guardar el avance: se perderá al cerrar la página.";
    pintar();
  }

  // Probabilidad de que salga al menos un tema elegido entre las bolas del sorteo.
  function probabilidad(sabidos, bolas) {
    let ninguno = 1;
    for (let i = 0; i < bolas; i++) ninguno *= Math.max(0, 72 - sabidos - i) / (72 - i);
    return 1 - ninguno;
  }

  function pintar() {
    const repasar = marcas.leer().repasar.filter(id => id.startsWith("tema-"));
    const elegidos = cuenta();
    const hechos = cuenta("hecho");
    $("#resumen").textContent = elegidos
      ? `Has elegido ${elegidos} ${elegidos === 1 ? "tema" : "temas"} y has estudiado ${hechos}.${repasar.length ? ` Tienes ${repasar.length} para repasar.` : ""}`
      : "Todavía no has elegido ningún tema.";
    const barra = $("#barra");
    barra.max = elegidos || 1;
    barra.value = hechos;
    const bolas = Number($("#bolas").value);
    const tanto = numero => `${(probabilidad(numero, bolas) * 100).toLocaleString("es-ES", { maximumFractionDigits: 1 })} %`;
    $("#probabilidad").textContent = elegidos
      ? `Con tus ${elegidos} elegidos: ${tanto(elegidos)}. Con los ${hechos} ya estudiados: ${tanto(hechos)}.`
      : "Elige temas para calcularlo.";
    for (const fila of lista.querySelectorAll(".topic-row")) {
      const estado = datos[fila.dataset.tema];
      fila.dataset.estado = estado || "";
      fila.querySelector('[data-estado="plan"]').setAttribute("aria-pressed", String(Boolean(estado)));
      fila.querySelector('[data-estado="hecho"]').setAttribute("aria-pressed", String(estado === "hecho"));
      fila.hidden = vista === "elegidos" ? !estado : vista === "pendientes" ? estado !== "plan" : vista === "repasar" ? !repasar.includes(`tema-${fila.dataset.tema}`) : false;
      fila.querySelector('[data-marca="repasar"]').setAttribute("aria-pressed", String(repasar.includes(`tema-${fila.dataset.tema}`)));
    }
    for (const cifra of lista.querySelectorAll(".topic-count")) {
      const { desde, hasta } = cifra.dataset;
      cifra.textContent = `${cuenta("hecho", desde, hasta)} de ${hasta - desde + 1} estudiados`;
    }
    for (const grupo of lista.children) grupo.hidden = !grupo.querySelector(".topic-row:not([hidden])");
    $("#sin-temas").hidden = [...lista.children].some(grupo => !grupo.hidden);
    for (const boton of document.querySelectorAll("[data-vista]")) boton.setAttribute("aria-pressed", String(boton.dataset.vista === vista));
    sugerir(hechos);
  }

  for (const boton of document.querySelectorAll("[data-vista]")) boton.addEventListener("click", () => { vista = boton.dataset.vista; pintar(); });
  $("#bolas").addEventListener("change", pintar);
  const borrar = $("#borrar");
  let confirmar = 0;
  borrar.addEventListener("click", () => {
    if (!confirmar) {
      borrar.textContent = "¿Seguro? Pulsa otra vez";
      confirmar = setTimeout(() => { confirmar = 0; borrar.textContent = "Borrar mi avance"; }, 4000);
      return;
    }
    clearTimeout(confirmar);
    confirmar = 0;
    borrar.textContent = "Borrar mi avance";
    datos = {};
    const guardadas = marcas.leer(); // Las marcas de las prácticas se conservan.
    marcas.guardar({ ...guardadas, repasar: guardadas.repasar.filter(id => !id.startsWith("tema-")) });
    guardar();
  });

  // Paso 2: prácticas según los bloques estudiados.
  function sugerir(hechos) {
    const partes = [["Historia", 20, 54], ["Historia del Arte", 55, 65], ["Geografía", 1, 19]];
    const sugerencia = $("#sugerencia");
    if (!hechos) {
      sugerencia.textContent = "Cuando marques temas como estudiados, aquí te diré por qué disciplina seguir. Mientras tanto, puedes leer los tres ejemplos.";
    } else {
      const [mejor] = partes.map(([nombre, desde, hasta]) => ({ nombre, parte: cuenta("hecho", desde, hasta) / (hasta - desde + 1) })).sort((a, b) => b.parte - a.parte);
      sugerencia.textContent = mejor.parte
        ? `Llevas ${hechos} ${hechos === 1 ? "tema estudiado" : "temas estudiados"}. Tu bloque más avanzado es ${mejor.nombre}: practica primero ahí.`
        : `Llevas ${hechos} ${hechos === 1 ? "tema estudiado" : "temas estudiados"} de Mundo actual. Empieza la práctica por Historia, que es lo más cercano.`;
    }
    for (const tarjeta of document.querySelectorAll("[data-bloque]")) {
      const [, desde, hasta] = partes.find(([nombre]) => nombre === tarjeta.dataset.bloque);
      tarjeta.textContent = `${cuenta("hecho", desde, hasta)} de ${hasta - desde + 1} temas estudiados`;
    }
  }

  // Paso 3: comunidad, compartida con los temas y con la página de programación.
  const selector = $("#comunidad");
  for (const [codigo, nombre] of territorios) selector.add(new Option(nombre, codigo));
  function resumir() {
    const ficha = programacion[selector.value];
    const caja = $("#limites");
    caja.replaceChildren();
    if (!ficha) { caja.append(crear("p", "", "Elige tu comunidad para ver sus límites.")); return; }
    const tabla = crear("dl", "limits");
    for (const [termino, valor] of [["Páginas", limite(ficha.paginas)], ["Unidades", limite(ficha.unidades)], ["Formato", ficha.formato], ["Convocatoria", ficha.convocatoria]]) {
      const linea = crear("div");
      linea.append(crear("dt", "", termino), crear("dd", "", valor));
      tabla.append(linea);
    }
    caja.append(tabla);
  }
  selector.addEventListener("change", () => {
    try { localStorage.setItem("opogina-geh:comunidad", selector.value); } catch (error) { console.warn("No se ha podido guardar la comunidad:", error); }
    resumir();
  });
  try { const guardada = localStorage.getItem("opogina-geh:comunidad"); if (guardada && programacion[guardada]) selector.value = guardada; } catch (error) { console.warn("No se ha podido leer la comunidad:", error); }
  resumir();
  pintar();
  abrir(location.hash.slice(1), false);
  addEventListener("pageshow", evento => { if (evento.persisted) { datos = progreso.leer(); pintar(); } });
})();
