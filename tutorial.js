// Bienvenida en ventanas. La abre el botón «?» y, en la primera visita, cualquier página (ver apariencia.js).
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

  const mano = flecha.replace('class="tuto-hand"', 'class="tuto-hand tuto-mano"');

  // Portadas, obras y ejemplos salen al azar cada vez que se dibuja una ventana.
  const uno = lista => lista[Math.floor(Math.random() * lista.length)];
  const otro = (lista, este) => uno(lista.filter(x => x !== este));
  const temas = cuantos => Array.from({ length: 72 }, (_, i) => i + 1).sort(() => Math.random() - .5).slice(0, cuantos);
  const obra = () => `<img src="${ruta(`assets/practicas/${uno(["cl-2026-t12-arte-1", "cl-2026-t5-arte-3", "as-2025-arte-1", "cb-2021-a-arte-1", "cl-2021-covid-arte-5", "cb-2026-a-arte-2", "nc-2021-b-arte-1"])}.jpg`)}" alt="">`;
  const examenes = { Galicia: [2014, 2018, 2022, 2025, 2026], Madrid: [2006, 2014, 2018, 2023, 2025], Navarra: [2018, 2021, 2025], Andalucía: [2004, 2006, 2014, 2018, 2023], Murcia: [2006, 2015, 2018, 2025], Canarias: [2016, 2018, 2021, 2025], Aragón: [2014, 2018, 2025], Extremadura: [2006, 2015, 2021, 2023], Valencia: [2008, 2015, 2019, 2025] };
  const puntos = [[24, 24], [14, 34, 34, 14], [14, 34, 24, 24, 34, 14], [14, 14, 34, 14, 14, 34, 34, 34], [14, 14, 34, 14, 24, 24, 14, 34, 34, 34], [14, 13, 34, 13, 14, 24, 34, 24, 14, 35, 34, 35]];
  const dado = () => {
    const cara = uno(puntos);
    return `<svg class="tuto-die" viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="10" fill="#fff" stroke="#17302a" stroke-width="2.5"/><g fill="#17302a">${cara.map((x, i) => i % 2 ? "" : `<circle cx="${x}" cy="${cara[i + 1]}" r="4.2"/>`).join("")}</g></svg>`;
  };

  // Mueve la flecha hasta un elemento del dibujo, lo pulsa y hace el cambio. Devuelve la función que lo detiene.
  function pulsar(escena, pasos, pausa = 1500) {
    const cursor = escena.querySelector(".tuto-mano"), relojes = [];
    let paso = 0;
    const espera = (tiempo, hacer) => relojes.push(setTimeout(hacer, tiempo));
    const seguir = () => {
      const [selector, hacer] = pasos[paso++ % pasos.length];
      const caja = escena.getBoundingClientRect(), destino = escena.querySelector(selector).getBoundingClientRect();
      const zoom = caja.width / escena.offsetWidth || 1;
      cursor.style.transform = `translate(${(destino.left - caja.left + destino.width * .62) / zoom}px, ${(destino.top - caja.top + destino.height * .55) / zoom}px)`;
      espera(700, () => cursor.classList.add("is-down"));
      espera(850, () => { cursor.classList.remove("is-down"); hacer(escena); });
      espera(850 + pausa, seguir);
    };
    espera(500, seguir);
    return () => relojes.forEach(clearTimeout);
  }
  const repartir = escena => { const hojas = escena.querySelector(".tuto-sheets"); hojas.replaceWith(hojas.cloneNode(true)); };

  // El dibujo es decorativo: el título y la frase dicen lo mismo a los lectores de pantalla.
  // Cada ventana: título, frase, dibujo y, si hace falta, su movimiento.
  const bienvenida = ["¿Es tu primera vez?", "Si no conoces las oposiciones de Secundaria, te las explicamos en un minuto.",
    () => `<div class="tuto-covers">${temas(5).map(portada).join("")}</div>`];

  // Las tres prácticas de ejemplo: un texto, un climograma y una obra de arte.
  const practicas = () => `<div class="tuto-trio"><div class="tuto-sheet"><u></u><i></i><i></i><i></i></div>
    ${obra()}
    <svg viewBox="0 0 60 84"><rect width="60" height="84" fill="#fff"/><g fill="#5b9bd0">${[30, 25, 21, 17, 12, 6, 4, 8, 18, 28, 32, 33].map((alto, i) => `<rect x="${7 + i * 4}" y="${70 - alto}" width="3" height="${alto}"/>`).join("")}</g><path d="M8 54 20 46 30 30 36 26 42 32 53 52" fill="none" stroke="#d2452f" stroke-width="2.4"/><path d="M6 70h49" stroke="#17302a" stroke-width="1.5"/></svg></div>`;

  const oposicion = [
    ["¿Qué es la oposición?", "Aprobar no basta: la plaza es para las mejores notas.",
      () => `<div class="tuto-stairs"><span>Pruebas</span><span>Aprobar</span><span>Méritos</span><em></em><span class="goal">Aprobar con plaza</span></div>`],
    ["Primera prueba", "Escribes un tema y resuelves varias prácticas, casi siempre tres.",
      () => `<div class="tuto-pair tuto-first"><div>${portada(temas(1)[0])}<b>Tema</b></div><em>+</em><div>${practicas()}<b>Prácticas</b></div></div>`],
    ["Segunda prueba", "Defiendes tu programación y expones una unidad didáctica o situación de aprendizaje.",
      () => `<div class="tuto-pair"><div><div class="tuto-sheet tuto-calendar">${"<i></i>".repeat(12)}</div><b>Programación</b></div>
        <em>+</em><div class="tuto-wide"><div class="tuto-board"><i></i><i></i><i></i></div><b>Unidad didáctica</b></div></div>`],
    ["Al final, se suma todo", "Las pruebas pesan dos tercios, y los méritos, un tercio. Confírmalo en tu convocatoria.",
      () => `<div class="tuto-sum"><p><span>Pruebas<b>67&nbsp;%</b></span><span>Méritos<b>33&nbsp;%</b></span></p><p><em>=</em><span>Nota final</span></p></div>`]
  ];

  const web = [
    ["Estudia los temas", "Son 72. Elige los tuyos y marca los que ya sabes.",
      () => { const [a, b, z] = temas(3).map(portada); return `<div class="tuto-card tuto-topics">
        <p>${a}<i></i><b class="on">${visto}</b></p><p>${b}<i></i><b class="on">${visto}</b></p><p>${z}<i></i><b class="last">${visto}</b></p>
        <div class="tuto-bar"><span></span></div>
      </div>`; }],
    ["Escucha los temas", "Hay audiolibros con voz masculina y femenina. Se añaden poco a poco.",
      () => `<div class="tuto-card tuto-audio">${portada(temas(1)[0])}
        <div><div class="tuto-waves">${"<i></i>".repeat(9)}</div><div class="tuto-voices"><span class="on">Voz masculina</span><span>Voz femenina</span></div></div>
      </div>${mano}`,
      escena => {
        const elegir = cual => () => escena.querySelectorAll(".tuto-voices span").forEach((voz, i) => voz.classList.toggle("on", i === cual));
        return pulsar(escena, [[".tuto-voices span:last-child", elegir(1)], [".tuto-voices span:first-child", elegir(0)]]);
      }],
    ["Consulta exámenes", "Búscalos por comunidad y por año.",
      () => { const lugar = uno(Object.keys(examenes)); return `<div class="tuto-exams">
        <div class="tuto-chips"><span>${lugar}</span><span>${uno(examenes[lugar])}</span></div>
        <div class="tuto-sheets">${"<div><u></u><i></i><i></i><i></i><i></i></div>".repeat(3)}</div>
      </div>${mano}`; },
      escena => {
        const [lugar, ano] = escena.querySelectorAll(".tuto-chips span");
        return pulsar(escena, [
          [".tuto-chips span:first-child", () => {
            lugar.textContent = otro(Object.keys(examenes), lugar.textContent);
            const anos = examenes[lugar.textContent];
            if (!anos.includes(Number(ano.textContent))) ano.textContent = uno(anos);
            repartir(escena);
          }],
          [".tuto-chips span:last-child", () => { ano.textContent = otro(examenes[lugar.textContent], Number(ano.textContent)); repartir(escena); }]
        ]);
      }],
    ["Haz un simulacro", "El azar te da temas y tres prácticas, con pistas para resolverlas.",
      () => `<div class="tuto-card tuto-practice"><div class="tuto-draw">${temas(4).map(portada).join("")}</div>${dado()}
        <div><span class="hint">Pista</span><i></i><span class="script">Guion</span><ol><li></li><li></li><li></li></ol></div>
      </div>`],
    ["Prepara la programación", "Elige tu comunidad y verás sus normas.",
      () => `<div class="tuto-card tuto-plan"><span class="select"><b>Castilla-La Mancha</b><b>Tu comunidad</b> <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m6 9 6 6 6-6"/></svg></span>
        <ul><li>Canarias</li><li>Cantabria</li><li>Castilla-La Mancha</li></ul>
        <div><span>N.º de páginas</span><span>N.º de unidades</span><span>Criterios de evaluación</span><span>Saberes básicos</span></div>${flecha}
      </div>`],
    ["Ponlo a tu gusto", "Cambia los colores o el modo oscuro. Con «?» vuelves a ver esta guía.",
      () => `<div class="tuto-tools"><div class="tuto-colors"><span data-paleta="petroleo"></span><span data-paleta="azul"></span><span data-paleta="morado"></span><span data-paleta="tierra"></span></div>
        <div class="tuto-buttons"><span><svg viewBox="0 0 24 24" fill="none"><path d="M12 2.5a9.5 9.5 0 1 0 0 19c1.9 0 2.7-1.8 1.9-3.2-1.1-2 .1-3.8 2.2-3.8h1.5c2.6 0 4-1.8 4-4.1 0-4.4-4.6-7.9-9.6-7.9Z" stroke="currentColor" stroke-width="1.7"/><circle cx="6.5" cy="12" r="1.6" fill="#77a32c"/><circle cx="10" cy="7.4" r="1.6" fill="#ee863c"/><circle cx="16" cy="8.5" r="1.6" fill="#9868d9"/></svg></span><span class="help">?</span><span class="moon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/></svg></span></div>
      </div>${mano}`,
      // El cambio de modo se ve solo en esta ventana; la página no se toca.
      escena => {
        const [r, g, b] = getComputedStyle(dialogo).backgroundColor.match(/\d+/g).map(Number);
        const contrario = r + g + b < 380 ? "tuto-claro" : "tuto-oscuro";
        const parar = pulsar(escena, [[".moon", () => dialogo.classList.toggle(contrario)]], 2300);
        return () => { parar(); dialogo.classList.remove(contrario); };
      }]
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
  let parar;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");

  function mostrar(numero) {
    if (numero < -1 || numero >= ventanas.length) return;
    actual = numero;
    const [titulo, texto, dibujo, mover] = ventanas[numero] || bienvenida;
    parar?.();
    $(".tuto-scene").innerHTML = dibujo();
    parar = mover && !quieto.matches ? mover($(".tuto-scene")) : undefined;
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
  dialogo.addEventListener("close", () => { parar?.(); parar = undefined; });
  $(".tuto-yes").addEventListener("click", () => elegir([...oposicion, ...web]));
  $(".tuto-no").addEventListener("click", () => elegir(web));
  $(".tuto-back").addEventListener("click", () => mostrar(actual - 1));
  $(".tuto-next").addEventListener("click", () => {
    if (actual < ventanas.length - 1) return mostrar(actual + 1);
    dialogo.close();
    // Solo desde la portada lleva a «Empieza aquí»: quien ha entrado por otra página sigue donde estaba.
    if ([raiz.pathname, `${raiz.pathname}index.html`].includes(location.pathname)) location.href = ruta("empieza.html");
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
