// Bienvenida en ventanas. La abren el botón «?» y el de «Empieza aquí» y, en la primera visita, cualquier página (ver apariencia.js).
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
  // La punta de la flecha queda fija al pulsar; el aro marca el clic.
  const mano = '<svg class="tuto-mano" viewBox="0 0 24 24"><circle cx="5" cy="2.5" r="10"/><path d="M5 2.5 19.5 14l-6.6.9 3.8 6.3-2.9 1.7-3.7-6.4L5 21Z" fill="#fff" stroke="#13201c" stroke-width="1.5" stroke-linejoin="round"/></svg>';


  // Portadas, obras y ejemplos salen al azar cada vez que se dibuja una ventana.
  const uno = lista => lista[Math.floor(Math.random() * lista.length)];
  const otro = (lista, este) => uno(lista.filter(x => x !== este));
  // Con varias portadas salen todos los bloques: Geografía, Historia, Arte y, desde cuatro, el mundo actual.
  const bloques = [[1, 19], [20, 54], [55, 65], [66, 72]];
  const mezclar = lista => lista.map(x => [Math.random(), x]).sort(([a], [b]) => a - b).map(([, x]) => x);
  const temas = cuantos => {
    const todos = mezclar(Array.from({ length: 72 }, (_, i) => i + 1));
    const fijos = cuantos < 3 ? [] : bloques.slice(0, cuantos).map(([desde, hasta]) => todos.find(n => n >= desde && n <= hasta));
    return mezclar([...fijos, ...todos.filter(n => !fijos.includes(n)).slice(0, cuantos - fijos.length)]);
  };
  const documento = nombre => `<img src="${ruta(`assets/practicas/${nombre}.jpg`)}" alt="">`;
  const fragmentos = [
    "La Nación española es la reunión de todos los españoles de ambos hemisferios. La Nación española es libre e independiente, y no es ni puede ser patrimonio de ninguna familia ni persona.",
    "Los hombres nacen y permanecen libres e iguales en derechos. Las distinciones sociales solo pueden fundarse en la utilidad común.",
    "España es una República democrática de trabajadores de toda clase, que se organiza en régimen de Libertad y de Justicia. Los poderes de todos sus órganos emanan del pueblo.",
    "Españoles: la ciudad de Cádiz, puesta en armas con toda su provincia, niega su obediencia al Gobierno que reside en Madrid, segura de que es leal intérprete de los ciudadanos.",
    "En el nombre de Dios Todopoderoso, Padre, Hijo y Espíritu Santo, autor y supremo legislador de la sociedad. Las Cortes generales y extraordinarias de la Nación española decretan."
  ];
  const climograma = '<svg viewBox="0 0 60 84"><rect width="60" height="84" fill="#fff"/><g fill="#5b9bd0">' + [30, 25, 21, 17, 12, 6, 4, 8, 18, 28, 32, 33].map((alto, i) => `<rect x="${7 + i * 4}" y="${70 - alto}" width="3" height="${alto}"/>`).join("") + '</g><path d="M8 54 20 46 30 30 36 26 42 32 53 52" fill="none" stroke="#d2452f" stroke-width="2.4"/><path d="M6 70h49" stroke="#17302a" stroke-width="1.5"/></svg>';
  const piramide = '<svg viewBox="0 0 60 84"><rect width="60" height="84" fill="#fff"/>' + [5, 10, 14, 17, 20, 23, 24, 21, 18, 15, 13, 12].map((ancho, i) => `<rect x="${29 - ancho}" y="${9 + i * 5.5}" width="${ancho}" height="4.5" fill="#2f7a9b"/><rect x="31" y="${9 + i * 5.5}" width="${ancho + (i < 4 ? 2 : -1)}" height="4.5" fill="#e08a3c"/>`).join("") + '</svg>';
  const mapa = () => uno([climograma, climograma, piramide, ...["cl-2024-t12-geografia-1", "cl-2026-t5-geografia-1", "an-2025-geografia-1", "cl-2026-fm-geografia-1", "cb-2026-b-geografia-1", "an-2023-a-geografia-1"].map(documento)]);
  const obra = () => `<img src="${ruta(`assets/practicas/${uno(["cl-2026-t12-arte-1", "cl-2026-t5-arte-3", "as-2025-arte-1", "cb-2021-a-arte-1", "cl-2021-covid-arte-5", "cb-2026-a-arte-2", "nc-2021-b-arte-1"])}.jpg`)}" alt="">`;
  const examenes = { Galicia: [2014, 2018, 2022, 2025, 2026], Madrid: [2006, 2014, 2018, 2023, 2025], Navarra: [2018, 2021, 2025], Andalucía: [2004, 2006, 2014, 2018, 2023], Murcia: [2006, 2015, 2018, 2025], Canarias: [2016, 2018, 2021, 2025], Aragón: [2014, 2018, 2025], Extremadura: [2006, 2015, 2021, 2023], Valencia: [2008, 2015, 2019, 2025] };
  const siglas = { Galicia: "GA", Madrid: "MD", Navarra: "NC", Andalucía: "AN", Murcia: "MC", Canarias: "CN", Aragón: "AR", Extremadura: "EX", Valencia: "VC" };
  const puntos = [[24, 24], [14, 34, 34, 14], [14, 34, 24, 24, 34, 14], [14, 14, 34, 14, 14, 34, 34, 34], [14, 14, 34, 14, 24, 24, 14, 34, 34, 34], [14, 13, 34, 13, 14, 24, 34, 24, 14, 35, 34, 35]];
  const dado = () => {
    const cara = uno(puntos);
    return `<svg class="tuto-die" viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="10" fill="#fff" stroke="#17302a" stroke-width="2.5"/><g fill="#17302a">${cara.map((x, i) => i % 2 ? "" : `<circle cx="${x}" cy="${cara[i + 1]}" r="4.2"/>`).join("")}</g></svg>`;
  };

  // Mueve la flecha hasta un elemento del dibujo, lo pulsa y hace el cambio. Devuelve la función que lo detiene.
  function pulsar(escena, pasos, pausa = 2400) {
    const cursor = escena.querySelector(".tuto-mano"), relojes = [];
    let paso = 0;
    const espera = (tiempo, hacer) => relojes.push(setTimeout(hacer, tiempo));
    const seguir = () => {
      const [selector, hacer, descanso = pausa] = pasos[paso++ % pasos.length];
      const caja = escena.getBoundingClientRect(), destino = escena.querySelector(selector).getBoundingClientRect();
      const zoom = caja.width / escena.offsetWidth || 1;
      const x = (destino.left - caja.left + destino.width * .62) / zoom - 7, y = (destino.top - caja.top + destino.height * .6) / zoom - 3;
      cursor.style.transform = `translate(${x}px, ${y}px)`;
      // Pulsa nada más llegar, se queda quieto un instante y se aparta hacia el centro del dibujo.
      espera(1000, () => cursor.classList.add("is-down"));
      espera(1150, () => { cursor.classList.remove("is-down"); hacer(escena); });
      espera(1600, () => { cursor.style.transform = `translate(${x + (x > escena.offsetWidth / 2 ? -46 : 46)}px, ${Math.min(y + 40, escena.offsetHeight - 34)}px)`; });
      espera(1150 + descanso, seguir);
    };
    espera(700, seguir);
    return () => relojes.forEach(clearTimeout);
  }
  // Fuerza de cada banda de sonido, de 0 a 9, cada décima de segundo, medida en los propios audiolibros: masculina y femenina.
  const voces = [
    "87534435148797003508335455976323445089976249 45896889874623003608994684347634458066568545 99766666659795003607674666967423456099877439 99786677788793002607884676857423348098778429 97675779858684004709863495938533459087679428 68494886319141002406970265617533457044946114 66294897418252000316880057725411115143955104 77174979307141000126790155913200004246934113 87172799216064100226623360913301005443935043 87294122509260200548904090826201008383668465 76460223409452100834814150526100009197546229 31131021756239900374409340423421007073563706 11243020744328820395308420343641005260794934",
    "01233536235311634343759901256433053322990000 03202436598610963848687603986523865332661000 07999967875899995855532504633888664221520000 06895527479543433439598602595424443322850000 07538945987977894835557403952988664210641000 05996615988968574947588504673985564210631000 04685424976869565736497602592789544210431000 02787724896768678847597702782688444210422000 00653744768847577844587703392577365321523000 00281345834838242445496505493678155120543000 00294656955839372355596407474857255332754000 00492797954839360463664107265957165332667100 00082699835818074664563207274646167566599200"
  ];
  // Las barras repiten esa medida: suben y bajan con las sílabas y se quedan quietas en las pausas. Los graves van al centro.
  function hablar(escena, cual, corte = 0) {
    const bandas = voces[cual].split(" "), barras = [...escena.querySelectorAll(".tuto-waves i")], centro = (barras.length - 1) / 2;
    const antes = barras.map(barra => getComputedStyle(barra).transform);
    barras.forEach((barra, i) => {
      barra.getAnimations().forEach(animacion => animacion.cancel());
      const lejos = Math.abs(i - centro), medida = bandas[Math.min(bandas.length - 1, Math.round(lejos * (bandas.length - 1) / centro))];
      const alturas = [...medida].map(cifra => `scaleY(${(.07 + cifra / 9 * (.93 - lejos / centro * .3)).toFixed(2)})`);
      barra.style.transform = alturas[2];
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const voz = { transform: [...alturas, alturas[0]] }, ritmo = { duration: medida.length * 100, iterations: Infinity };
      if (!corte) return barra.animate(voz, ritmo);
      // Al pulsar, la voz que sonaba se calla de golpe; un momento después entra la otra.
      barra.animate({ transform: [antes[i], "scaleY(.07)", "scaleY(.07)"], offset: [0, .3, 1] }, corte);
      barra.animate(voz, { ...ritmo, delay: corte });
    });
  }
  const repartir = escena => { const hojas = escena.querySelector(".tuto-sheets"); hojas.replaceWith(hojas.cloneNode(true)); };

  // El dibujo es decorativo: el título y la frase dicen lo mismo a los lectores de pantalla.
  // Cada ventana: título, frase, dibujo y, si hace falta, su movimiento.
  const bienvenida = ["¿Es tu primera vez?", "Si no conoces las oposiciones de Secundaria, te las explicamos en un minuto.",
    () => `<div class="tuto-covers">${temas(5).map(portada).join("")}</div>`];

  // Las tres prácticas de ejemplo: un texto histórico, una obra de arte y un documento de geografía.
  const practicas = () => `<div class="tuto-trio"><p class="tuto-texto">${uno(fragmentos)}</p>${obra()}${mapa()}</div>`;

  const oposicion = [
    ["¿Qué es la oposición?", "Aprobar no basta: la plaza es para las mejores notas.",
      () => `<div class="tuto-stairs"><span>Pruebas</span><span>Aprobar</span><span>Méritos</span><em></em><span class="goal">Aprobar con plaza</span></div>`],
    ["Primera prueba", "Escribes un tema y resuelves varias prácticas, casi siempre tres.",
      () => `<div class="tuto-pair tuto-first"><div>${portada(temas(1)[0])}<b>Tema</b></div><em>+</em><div>${practicas()}<b>Prácticas</b></div></div>`],
    ["Segunda prueba", "Defiendes tu programación y expones una unidad didáctica o situación de aprendizaje.",
      () => `<div class="tuto-pair"><div><ol class="tuto-sheet tuto-index"><b>Índice</b>${["Contexto", "Competencias", "Saberes", "Evaluación", "Unidades"].map(x => `<li>${x}</li>`).join("")}</ol><b>Programación</b></div>
        <em>+</em><div class="tuto-wide"><div class="tuto-board"><small>Unidad ${uno([3, 5, 7, 9])}</small><strong>${uno(["Carteles revolucionarios", "Cartas de guerra", "Liberales contra absolutistas", "Una ciudad en el plano", "Vivir en una dehesa", "Un museo en el aula", "Voces del exilio"])}</strong></div><b>Unidad didáctica</b></div></div>`],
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
        <div><div class="tuto-waves">${"<i></i>".repeat(25)}</div><div class="tuto-voices"><span class="on">Voz masculina</span><span>Voz femenina</span></div></div>
      </div>${mano}`,
      escena => {
        const elegir = cual => () => {
          escena.querySelectorAll(".tuto-voices span").forEach((voz, i) => voz.classList.toggle("on", i === cual));
          hablar(escena, cual, 380);
        };
        hablar(escena, 0);
        return pulsar(escena, [[".tuto-voices span:last-child", elegir(1)], [".tuto-voices span:first-child", elegir(0)]], 3200); // Cada voz suena una vez entera: así la pausa de la grabación nunca coincide con la llegada del cursor.
      }],
    ["Consulta exámenes", "Búscalos por comunidad y por año.",
      () => { const lugar = uno(Object.keys(examenes)); return `<div class="tuto-exams">
        <div class="tuto-chips"><span data-sitio="${siglas[lugar]}">${lugar}</span><span>${uno(examenes[lugar])}</span></div>
        <div class="tuto-sheets">${"<div><u></u><i></i><i></i><i></i><i></i></div>".repeat(3)}</div>
      </div>${mano}`; },
      escena => {
        const [lugar, ano] = escena.querySelectorAll(".tuto-chips span");
        return pulsar(escena, [
          [".tuto-chips span:first-child", () => {
            lugar.textContent = otro(Object.keys(examenes), lugar.textContent);
            lugar.dataset.sitio = siglas[lugar.textContent];
            const anos = examenes[lugar.textContent];
            if (!anos.includes(Number(ano.textContent))) ano.textContent = uno(anos);
            repartir(escena);
          }],
          [".tuto-chips span:last-child", () => { ano.textContent = otro(examenes[lugar.textContent], Number(ano.textContent)); repartir(escena); }]
        ]);
      }],
    ["Haz un simulacro", "El azar te da temas y tres prácticas, con pistas para resolverlas.",
      () => `<div class="tuto-card tuto-practice"><div class="tuto-draw"><div>${temas(9).map(portada).join("")}</div></div>${dado()}
        <div><span class="hint">Pista</span><i></i><span class="script">Guion</span><ol><li></li><li></li><li></li></ol></div>
      </div>`],
    ["Prepara la programación", "Elige tu comunidad y verás sus normas.",
      () => `<div class="tuto-card tuto-plan"><span class="select"><b>Tu comunidad</b> <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m6 9 6 6 6-6"/></svg></span>
        <ul></ul><div><span>N.º de páginas</span><span>N.º de unidades</span><span>Criterios de evaluación</span><span>Saberes básicos</span></div>
      </div>${mano}`,
      escena => {
        const ficha = escena.querySelector(".tuto-plan"), nombre = ficha.querySelector(".select b"), lista = ficha.querySelector("ul");
        const comunidades = ["Andalucía", "Aragón", "Asturias", "Canarias", "Cantabria", "Castilla y León", "Castilla-La Mancha", "Cataluña", "Extremadura", "Galicia", "Madrid", "Murcia", "Navarra", "País Vasco"];
        let puesta = uno(comunidades), nueva;
        const abrir = () => {
          const i = comunidades.indexOf(puesta), desde = Math.min(Math.max(0, i - uno([0, 1, 2])), comunidades.length - 3);
          const tres = comunidades.slice(desde, desde + 3);
          nueva = otro(tres, puesta);
          lista.innerHTML = tres.map(x => `<li class="${x === puesta ? "es" : x === nueva ? "va" : ""}">${x}</li>`).join("");
          ficha.classList.add("is-open");
          ficha.classList.remove("is-done");
        };
        let cierre;
        nombre.textContent = puesta;
        ficha.classList.add("is-done");
        const parar = pulsar(escena, [
          [".select", abrir, 700],
          [".va", () => {
            lista.querySelector(".es").classList.remove("es");
            lista.querySelector(".va").classList.add("es");
            puesta = nueva;
            cierre = setTimeout(() => { nombre.textContent = puesta; ficha.classList.remove("is-open"); ficha.classList.add("is-done"); }, 650);
          }, 3200]
        ]);
        return () => { parar(); clearTimeout(cierre); };
      }],
    ["Ponlo a tu gusto", "Cambia los colores o el modo oscuro. Con «?» vuelves a ver esta guía.",
      () => `<div class="tuto-tools"><div class="tuto-web" data-paleta="petroleo"><header><b></b><i></i><i></i></header><h4>Tema ${uno([5, 23, 44, 60])}</h4><p></p><p></p><p></p><span>Estudiar</span></div>
        <div class="tuto-side"><div class="tuto-colors"><span data-paleta="petroleo"></span><span data-paleta="azul"></span><span data-paleta="morado"></span><span data-paleta="tierra"></span></div>
        <div class="tuto-buttons"><span class="help">?</span><span class="moon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/></svg></span></div></div>
      </div>${mano}`,
      // Los cambios se ven solo en esta ventana; la página no se toca.
      escena => {
        const [r, g, b] = getComputedStyle(dialogo).backgroundColor.match(/\d+/g).map(Number);
        const oscuro = r + g + b < 380, pagina = escena.querySelector(".tuto-web");
        pagina.classList.toggle("is-dark", oscuro);
        const modo = () => { dialogo.classList.toggle(oscuro ? "tuto-claro" : "tuto-oscuro"); pagina.classList.toggle("is-dark"); };
        const color = nombre => [`.tuto-colors [data-paleta="${nombre}"]`, () => { pagina.dataset.paleta = nombre; }];
        const detener = pulsar(escena, [[".moon", modo], color("morado"), color("azul"), [".moon", modo], color("tierra"), color("petroleo")], 1900);
        return () => { detener(); dialogo.classList.remove("tuto-claro", "tuto-oscuro"); };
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
  let turnos = 0;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");

  function mostrar(numero) {
    if (numero < -1 || numero >= ventanas.length) return;
    actual = numero;
    const [titulo, texto, dibujo, mover] = ventanas[numero] || bienvenida;
    parar?.();
    const escena = $(".tuto-scene");
    escena.innerHTML = dibujo();
    // Las animaciones esperan a las portadas: si no, la primera aparecía de golpe, ya acabado su fundido.
    const turno = ++turnos;
    escena.classList.add("is-loading");
    Promise.race([Promise.allSettled([...escena.querySelectorAll("img")].map(imagen => imagen.decode())), new Promise(listo => setTimeout(listo, 1500))])
      .then(() => { if (turno === turnos) escena.classList.remove("is-loading"); });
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
