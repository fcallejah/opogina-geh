// Bienvenida en ventanas. La abre el botón «?» y, la primera vez, la portada o «Empieza aquí» (ver apariencia.js).
window.abrirTutorial = (() => {
  const raiz = new URL(".", document.currentScript.src);
  const ruta = archivo => new URL(archivo, raiz).href;
  const estilo = document.createElement("link");
  estilo.rel = "stylesheet";
  estilo.href = ruta("tutorial.css");
  const estiloListo = new Promise(listo => { estilo.onload = estilo.onerror = listo; });
  document.head.append(estilo);

  const portada = numero => `<img src="${ruta(`assets/portadas/tema-${numero}.webp`)}" alt="">`;
  const visto = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><path d="m5 12.5 4.6 4.6L19.5 7"/></svg>';
  const flecha = '<svg class="tuto-hand" viewBox="0 0 24 24"><path d="M5 2.5 19.5 14l-6.6.9 3.8 6.3-2.9 1.7-3.7-6.4L5 21Z" fill="#fff" stroke="#13201c" stroke-width="1.5" stroke-linejoin="round"/></svg>';

  // El dibujo es decorativo: el título y la frase dicen lo mismo a los lectores de pantalla.
  const bienvenida = ["¿Es tu primera vez?", "Si no conoces las oposiciones de Secundaria, te las explicamos en un minuto.",
    `<div class="tuto-covers">${[5, 25, 59, 23, 67].map(portada).join("")}</div>`];

  const oposicion = [
    ["¿Qué es la oposición?", "El camino para ser docente con plaza en un centro público.",
      `<div class="tuto-stairs"><span>Pruebas</span><span>Méritos</span><span>Prácticas</span><span class="goal">Plaza</span></div>`],
    ["Primera prueba", "Escribes un tema y resuelves una práctica.",
      `<div class="tuto-pair"><div><div class="tuto-sheet"><u></u><i></i><i></i><i></i><i></i><i></i></div><b>Tema</b></div>
        <em>+</em><div>${portada(60)}<b>Práctica</b></div></div>`],
    ["Segunda prueba", "Defiendes tu programación y expones una unidad.",
      `<div class="tuto-pair"><div><div class="tuto-sheet tuto-calendar">${"<i></i>".repeat(12)}</div><b>Programación</b></div>
        <em>+</em><div><div class="tuto-board"><i></i><i></i><i></i></div><b>Unidad</b></div></div>`],
    ["Al final, se suma todo", "Cuentan las pruebas y los méritos. Cada convocatoria fija los detalles.",
      `<div class="tuto-sum"><div><b>Pruebas</b><span></span></div><div><b>Méritos</b><span></span></div></div>`]
  ];

  const web = [
    ["Estudia los temas", "Son 72. Elige los tuyos y marca los que ya sabes.",
      `<div class="tuto-card tuto-topics">
        <p>${portada(1)}<i></i><b class="on">${visto}</b></p><p>${portada(22)}<i></i><b class="on">${visto}</b></p><p>${portada(57)}<i></i><b class="last">${visto}</b></p>
        <div class="tuto-bar"><span></span></div>
      </div>`],
    ["Consulta exámenes", "Búscalos por comunidad y por año.",
      `<div class="tuto-exams">
        <div class="tuto-chips"><span class="on">Galicia</span><span>Madrid</span><span>2025</span></div>
        <div class="tuto-sheets">${"<div><u></u><i></i><i></i><i></i><i></i></div>".repeat(3)}</div>${flecha}
      </div>`],
    ["Haz un simulacro", "Tira el dado: te toca un tema, una práctica o las dos cosas, con pistas para resolverla.",
      `<div class="tuto-card tuto-practice"><img src="${ruta("assets/portadas/tema-60.webp")}" alt="">
        <div><span class="hint">Pista</span><i></i><span class="script">Guion</span><ol><li></li><li></li><li></li></ol></div>
      </div>`],
    ["Prepara la programación", "Elige tu comunidad y verás sus normas.",
      `<div class="tuto-card tuto-plan"><span class="select">Tu comunidad <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m6 9 6 6 6-6"/></svg></span>
        <div><span>Páginas</span><span>Unidades</span><span>Criterios</span><span>Saberes</span></div>${flecha}
      </div>`],
    ["Ponlo a tu gusto", "Cambia los colores o el modo oscuro. Con «?» vuelves a ver esta guía.",
      `<div class="tuto-tools"><div class="tuto-colors"><span data-paleta="petroleo"></span><span data-paleta="azul"></span><span data-paleta="morado"></span><span data-paleta="tierra"></span></div>
        <div class="tuto-buttons"><span><svg viewBox="0 0 24 24" fill="none"><path d="M12 2.5a9.5 9.5 0 1 0 0 19c1.9 0 2.7-1.8 1.9-3.2-1.1-2 .1-3.8 2.2-3.8h1.5c2.6 0 4-1.8 4-4.1 0-4.4-4.6-7.9-9.6-7.9Z" stroke="currentColor" stroke-width="1.7"/><circle cx="6.5" cy="12" r="1.6" fill="#77a32c"/><circle cx="10" cy="7.4" r="1.6" fill="#ee863c"/><circle cx="16" cy="8.5" r="1.6" fill="#9868d9"/></svg></span><span class="help">?</span><span class="moon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/></svg></span></div>
      </div>`]
  ];

  const dialogo = document.createElement("dialog");
  dialogo.className = "tuto";
  dialogo.setAttribute("aria-labelledby", "tuto-title");
  dialogo.setAttribute("aria-describedby", "tuto-text");
  dialogo.innerHTML = `
    <div class="tuto-scene" aria-hidden="true"></div>
    <button type="button" class="tuto-close" aria-label="Cerrar la guía">×</button>
    <div class="tuto-body">
      <div aria-live="polite"><h2 id="tuto-title" tabindex="-1"></h2><p id="tuto-text"></p></div>
      <div class="tuto-choices"><button type="button" class="tuto-yes">Sí, es mi primera vez</button><button type="button" class="tuto-no">Ya conozco las oposiciones de Secundaria</button></div>
      <div class="tuto-dots"></div>
      <div class="tuto-actions"><button type="button" class="tuto-back">Atrás</button><button type="button" class="tuto-next"></button></div>
    </div>`;
  document.body.append(dialogo);
  const $ = selector => dialogo.querySelector(selector);
  let ventanas = [];
  let actual = -1; // -1 es la pregunta inicial.

  function mostrar(numero) {
    if (numero < -1 || numero >= ventanas.length) return;
    actual = numero;
    const [titulo, texto, dibujo] = ventanas[numero] || bienvenida;
    $(".tuto-scene").innerHTML = dibujo;
    $("#tuto-title").textContent = titulo;
    $("#tuto-text").textContent = texto;
    $(".tuto-choices").hidden = numero >= 0;
    $(".tuto-dots").hidden = $(".tuto-actions").hidden = numero < 0;
    $(".tuto-next").textContent = numero === ventanas.length - 1 ? "Empezar" : "Siguiente";
    [...$(".tuto-dots").children].forEach((punto, i) => { if (i === numero) punto.setAttribute("aria-current", "step"); else punto.removeAttribute("aria-current"); });
    // El botón pulsado puede haberse ocultado: el foco no debe salir de la ventana.
    if (!dialogo.contains(document.activeElement) || !document.activeElement.offsetParent) $("#tuto-title").focus({ preventScroll: true });
    dialogo.scrollTop = 0;
  }

  function elegir(recorrido) {
    ventanas = recorrido;
    $(".tuto-dots").replaceChildren(...ventanas.map(([titulo], i) => {
      const punto = document.createElement("button");
      punto.type = "button";
      punto.setAttribute("aria-label", `${i + 1} de ${ventanas.length}: ${titulo}`);
      punto.addEventListener("click", () => mostrar(i));
      return punto;
    }));
    mostrar(0);
  }

  $(".tuto-close").addEventListener("click", () => dialogo.close());
  $(".tuto-yes").addEventListener("click", () => elegir([...oposicion, ...web]));
  $(".tuto-no").addEventListener("click", () => elegir(web));
  $(".tuto-back").addEventListener("click", () => mostrar(actual - 1));
  $(".tuto-next").addEventListener("click", () => {
    if (actual < ventanas.length - 1) return mostrar(actual + 1);
    dialogo.close();
    if (location.pathname !== new URL("empieza.html", raiz).pathname) location.href = ruta("empieza.html");
  });
  dialogo.addEventListener("keydown", evento => {
    if (evento.key === "ArrowRight") mostrar(actual + 1);
    if (evento.key === "ArrowLeft") mostrar(actual - 1);
  });
  // Pulsar fuera cierra; deslizar el dedo cambia de ventana.
  dialogo.addEventListener("click", evento => { if (evento.target === dialogo) dialogo.close(); });
  let inicio = null;
  dialogo.addEventListener("touchstart", evento => { inicio = evento.touches.length === 1 ? evento.touches[0] : null; }, { passive: true });
  dialogo.addEventListener("touchend", evento => {
    if (!inicio) return;
    const x = evento.changedTouches[0].clientX - inicio.clientX;
    const y = evento.changedTouches[0].clientY - inicio.clientY;
    if (Math.abs(x) > 50 && Math.abs(x) > 2 * Math.abs(y)) mostrar(actual + (x < 0 ? 1 : -1));
    inicio = null;
  }, { passive: true });

  return async () => {
    await estiloListo;
    if (dialogo.open) return;
    ventanas = [];
    dialogo.showModal();
    mostrar(-1);
    $("#tuto-title").focus({ preventScroll: true });
  };
})();
