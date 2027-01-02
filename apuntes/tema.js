// En cada tema: marcarlo como estudiado y ver la portada en alta resolución.
(() => {
  const numero = Number(location.pathname.match(/tema-(\d+)/)?.[1]);
  const portada = document.querySelector(".topic-cover");
  const descarga = document.querySelector(".topic-download");
  if (!numero) return;

  function crear(etiqueta, clase, texto) {
    const elemento = document.createElement(etiqueta);
    if (clase) elemento.className = clase;
    if (texto) elemento.textContent = texto;
    return elemento;
  }

  const pintarLibro = portada && crearLibro(portada, numero);
  if (descarga) {
    const caja = crear("div", "topic-progress");
    const enlace = crear("a", "", "Ver mi avance");
    enlace.href = "../empieza.html#temas";
    caja.append(crearMarcas({ id: `tema-${numero}`, tema: numero, nombre: `tema ${numero}`, alCambiar: () => pintarLibro?.(true) }), enlace);
    descarga.after(caja);
  }

  // Las imágenes comentadas se amplían al tocarlas; otro toque las acerca más.
  const figuras = [...document.querySelectorAll(".art-figure img")];
  const enlacesObra = [...document.querySelectorAll(".work-link")];
  if (figuras.length || enlacesObra.length) {
    const lupa = crear("dialog", "figure-viewer");
    const lienzo = crear("div"), ampliada = crear("img"), pie = crear("p"), salir = crear("button", "with-x", "Cerrar");
    salir.type = "button";
    lienzo.append(ampliada);
    lupa.append(lienzo, pie, salir);
    document.body.append(lupa);
    const acercar = (si, [x, y] = [.5, .5]) => {
      lupa.classList.toggle("is-zoomed", si);
      if (si) lienzo.scrollTo(ampliada.offsetWidth * x - lienzo.clientWidth / 2, ampliada.offsetHeight * y - lienzo.clientHeight / 2);
    };
    // Las obras nombradas en el texto abren su imagen aquí mismo; si son varias, se ven antes todas juntas, en mosaico.
    const mandos = crear("div", "work-nav"), todas = crear("button", "work-all", "Ver todas"), mosaico = crear("div", "work-mosaic"), anterior = crear("button", "", "Anterior"), cuenta = crear("span"), siguiente = crear("button", "", "Siguiente");
    todas.type = anterior.type = siguiente.type = "button";
    mandos.append(todas, anterior, cuenta, siguiente);
    mosaico.hidden = true;
    lupa.prepend(mosaico);
    mandos.hidden = true;
    lupa.append(mandos);
    let obras = null, lista = [], cual = 0;
    // Cuadrícula de casillas iguales, con las imágenes enteras y los pies alineados. Elige las columnas que dan más tamaño a las obras;
    // si aun así quedan pequeñas, las casillas crecen y se baja por la galería.
    const repartir = () => {
      if (!lupa.open || mosaico.hidden) return;
      const estilo = getComputedStyle(mosaico), hueco = parseFloat(estilo.columnGap), n = lista.length;
      const ancho = mosaico.clientWidth - parseFloat(estilo.paddingLeft) - parseFloat(estilo.paddingRight);
      const alto = lupa.clientHeight - parseFloat(estilo.paddingTop) - parseFloat(estilo.paddingBottom);
      const estrecho = ancho < 560, minimo = estrecho ? 150 : 200;
      const formas = lista.map(clave => obras[clave].ancho / obras[clave].alto);
      let mejor;
      for (let columnas = 1; columnas <= n && (columnas === 1 || (ancho - hueco * (columnas - 1)) / columnas >= minimo); columnas++) {
        const filas = Math.ceil(n / columnas), casilla = (ancho - hueco * (columnas - 1)) / columnas;
        const pie = casilla < 200 ? 118 : casilla < 340 ? 104 : 76;
        const foto = (alto - hueco * (filas - 1)) / filas - pie;
        const superficie = foto < 100 ? 0 : formas.reduce((suma, forma) => suma + Math.min(casilla, foto * forma) * Math.min(foto, casilla / forma), 0);
        if (!mejor || superficie > mejor.superficie) mejor = { columnas, casilla, foto, superficie };
      }
      if (!mejor.superficie) { // No caben: dos columnas en el móvil, tres o cuatro en pantallas grandes.
        const columnas = Math.min(n, estrecho ? 2 : ancho < 1000 ? 3 : 4), casilla = (ancho - hueco * (columnas - 1)) / columnas;
        mejor = { columnas, casilla, foto: casilla };
      }
      // Las casillas no son más anchas que la obra que más lo necesita.
      const justa = Math.max(minimo, ...formas.map(forma => Math.min(mejor.casilla, mejor.foto * forma)));
      mosaico.style.gridTemplateColumns = `repeat(${mejor.columnas}, ${Math.floor(Math.min(mejor.casilla, justa))}px)`;
      mosaico.style.setProperty("--foto", `${Math.floor(mejor.foto)}px`);
    };
    addEventListener("resize", repartir);
    const verTodas = () => {
      mosaico.replaceChildren(...lista.map((clave, i) => {
        const casilla = crear("div", "work-cell"), boton = crear("button"), foto = crear("img"), nombre = crear("span");
        const { caidas = [] } = obras[clave], rotulos = crear("div", "work-labels"), mas = crear("button", "work-more", "Ver más");
        boton.type = mas.type = "button";
        foto.src = `../${obras[clave].imagen}`;
        foto.alt = obras[clave].alt;
        nombre.innerHTML = obras[clave].pie;
        boton.append(foto, nombre);
        // «Cayó en…» lleva a la práctica; «Ver más», como la propia imagen, abre la obra en grande con su ficha.
        if (caidas.length) {
          const [[practica, ...donde]] = caidas;
          const enlace = crear("a", "rotulo");
          enlace.append(...rotulo(donde, caidas.length > 1 ? ` y ${caidas.length - 1} más` : ""));
          enlace.href = `../compartir/${practica}.html`;
          rotulos.append(enlace);
        }
        mas.setAttribute("aria-label", `Ver más: ${nombre.textContent}`);
        rotulos.append(mas);
        casilla.append(boton, rotulos);
        for (const cada of [boton, mas]) cada.addEventListener("click", () => { cual = i; verObra(); todas.focus(); });
        return casilla;
      }));
      lupa.classList.add("is-mosaic");
      mosaico.hidden = false;
      repartir();
    };
    todas.addEventListener("click", () => { verTodas(); mosaico.querySelectorAll(".work-cell > button")[cual]?.focus(); });
    // La comunidad (o la isla) va con su color, y el año, aparte.
    const rotulo = ([sitio, nombre, ano], detras = "") => {
      const lugar = crear("span");
      lugar.append(crear("i", "", "Cayó en "), nombre);
      lugar.dataset.sitio = sitio;
      return [lugar, " ", crear("span", "ano", `${ano}${detras}`)];
    };
    const verObra = () => {
      lupa.classList.remove("is-mosaic");
      mosaico.hidden = true;
      const { imagen, alt, pie: titulo, credito, caidas = [] } = obras[lista[cual]];
      ampliada.src = `../${imagen}`;
      ampliada.alt = alt;
      pie.innerHTML = `<strong>${titulo}</strong>`;
      for (const [practica, ...donde] of caidas) {
        // Los mismos dos rótulos de la tarjeta que se comparte por WhatsApp.
        const enlace = crear("a", "exam-chip rotulo");
        enlace.append(...rotulo(donde), crear("span", "ir", "Ver la práctica"));
        enlace.href = `../compartir/${practica}.html`;
        pie.append(enlace);
      }
      if (credito) pie.append(crear("small", "", credito));
      mandos.hidden = lista.length < 2;
      cuenta.textContent = `${cual + 1} de ${lista.length}`;
      acercar(false);
    };
    const pasar = salto => { cual = (cual + salto + lista.length) % lista.length; verObra(); };
    anterior.addEventListener("click", () => pasar(-1));
    siguiente.addEventListener("click", () => pasar(1));
    lupa.addEventListener("keydown", evento => {
      if (mandos.hidden || !mosaico.hidden) return;
      if (evento.key === "ArrowLeft") pasar(-1);
      if (evento.key === "ArrowRight") pasar(1);
    });
    for (const enlace of enlacesObra) enlace.addEventListener("click", async evento => {
      if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
      evento.preventDefault();
      try {
        obras ||= await (await fetch("../data/obras.json", { cache: "no-cache" })).json();
        lista = enlace.dataset.obras.split(" ").filter(clave => obras[clave]);
        cual = 0;
        if (lista.length < 2) verObra();
        lupa.showModal();
        if (lista.length > 1) { verTodas(); lupa.focus(); }
      } catch (error) { location.href = enlace.href; } // Sin los datos, se abre la imagen sola.
    });
    for (const imagen of figuras) {
      const ver = () => {
        mandos.hidden = mosaico.hidden = true;
        lupa.classList.remove("is-mosaic");
        ampliada.src = imagen.src;
        ampliada.alt = imagen.alt;
        pie.textContent = imagen.parentElement.querySelector("strong").textContent;
        acercar(false);
        lupa.showModal();
      };
      imagen.tabIndex = 0;
      imagen.setAttribute("role", "button");
      imagen.setAttribute("aria-label", `Ampliar: ${imagen.alt}`);
      imagen.addEventListener("click", ver);
      imagen.addEventListener("keydown", evento => { if (evento.key === "Enter" || evento.key === " ") { evento.preventDefault(); ver(); } });
    }
    // Tocar la imagen la acerca a ese punto o la aleja; tocar fuera cierra.
    ampliada.addEventListener("click", evento => {
      const punto = puntoEnImagen(evento);
      if (punto) acercar(!lupa.classList.contains("is-zoomed"), punto);
      else lupa.close();
    });
    salir.addEventListener("click", () => lupa.close());
    lupa.addEventListener("click", evento => { if ([lupa, lienzo, mosaico].includes(evento.target)) lupa.close(); });
  }

  if (!portada) return;
  const grande = `../assets/portadas/grande/tema-${numero}.webp`;
  const abrir = crear("button", "cover-open");
  abrir.type = "button";
  abrir.setAttribute("aria-label", `Ampliar la portada del tema ${numero}`);
  const libro = portada.parentElement;
  libro.before(abrir);
  abrir.append(libro, crear("span", "", "Ampliar"));

  const visor = crear("dialog", "cover-viewer");
  visor.setAttribute("aria-label", `Portada del tema ${numero}`);
  const barra = crear("div", "cover-bar");
  const zoom = crear("button", "", "Tamaño real");
  const descargar = crear("a", "", "Descargar");
  descargar.href = grande;
  descargar.download = `OPOgina-tema-${numero}.webp`;
  const cerrar = crear("button", "with-x", "Cerrar");
  zoom.type = cerrar.type = "button";
  barra.append(zoom, descargar, cerrar);
  const marco = crear("div", "cover-frame");
  const imagen = crear("img");
  imagen.alt = portada.alt;
  imagen.width = 1500;
  imagen.height = 2120;
  marco.append(imagen);
  visor.append(barra, marco);
  document.body.append(visor);

  function ampliar(si) {
    visor.classList.toggle("is-zoomed", si);
    zoom.textContent = si ? "Ajustar a la pantalla" : "Tamaño real";
    if (si) marco.scrollTo((marco.scrollWidth - marco.clientWidth) / 2, (marco.scrollHeight - marco.clientHeight) / 2);
  }
  abrir.addEventListener("click", () => {
    if (!imagen.src) imagen.src = grande;
    ampliar(false);
    visor.showModal();
  });
  zoom.addEventListener("click", () => ampliar(!visor.classList.contains("is-zoomed")));
  imagen.addEventListener("click", () => ampliar(!visor.classList.contains("is-zoomed")));
  cerrar.addEventListener("click", () => visor.close());
  visor.addEventListener("click", evento => { if (evento.target === visor || evento.target === marco) visor.close(); });

  // Índice completo: añade los subapartados de cada sección.
  for (const enlace of document.querySelectorAll('.topic-index a:not([href="#fuentes"])')) {
    const seccion = document.querySelector(enlace.getAttribute("href"));
    [...seccion?.querySelectorAll("h3") || []].reduce((anterior, titulo, i) => {
      titulo.id ||= `${seccion.id}-${i + 1}`;
      const sub = crear("a", "index-sub", titulo.textContent);
      sub.href = `#${titulo.id}`;
      anterior.after(sub);
      return sub;
    }, enlace);
  }

  // El índice destaca el apartado que se está leyendo: el del párrafo que suena o, sin audio, el que se ve en la pantalla.
  const indice = document.querySelector(".topic-index");
  const lugares = [...indice?.querySelectorAll('a[href^="#"]') || []].map(enlace => ({ enlace, titulo: document.getElementById(enlace.hash.slice(1)) })).filter(({ titulo }) => titulo);
  let actual, espera;
  function situar() {
    espera = undefined;
    const suena = document.body.classList.contains("audio-plays") && document.querySelector(".is-reading");
    const abajo = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const ya = ({ titulo }) => suena
      ? titulo === suena || titulo.contains(suena) || titulo.compareDocumentPosition(suena) & Node.DOCUMENT_POSITION_FOLLOWING
      : titulo.getBoundingClientRect().top <= (abajo ? innerHeight : Math.min(innerHeight * .35, 300));
    const nuevo = lugares.filter(ya).at(-1)?.enlace;
    if (nuevo === actual) return;
    for (const { enlace } of lugares) { enlace.removeAttribute("aria-current"); enlace.classList.remove("is-parent"); }
    actual = nuevo;
    if (!actual) return;
    actual.setAttribute("aria-current", "location");
    if (actual.classList.contains("index-sub")) {
      let padre = actual;
      while (padre?.classList.contains("index-sub")) padre = padre.previousElementSibling;
      padre?.classList.add("is-parent");
    }
    // Si el índice no cabe entero, se desplaza él solo, sin mover la página.
    if (indice.scrollHeight > indice.clientHeight) {
      const alto = actual.getBoundingClientRect(), marco = indice.getBoundingClientRect();
      if (alto.top < marco.top + 40 || alto.bottom > marco.bottom - 40) indice.scrollTop += alto.top - marco.top - marco.height / 2;
    }
  }
  const mirar = () => { espera ??= requestAnimationFrame(situar); };
  addEventListener("scroll", mirar, { passive: true });
  addEventListener("resize", mirar);
  addEventListener("opogina:parrafo", mirar);
  mirar();

  // «Para ampliar» sale desplegado en el PDF.
  const ampliaciones = [...document.querySelectorAll(".topic-extra")];
  let cerrados = [];
  addEventListener("beforeprint", () => { cerrados = ampliaciones.filter(caja => !caja.open); for (const caja of cerrados) caja.open = true; });
  addEventListener("afterprint", () => { for (const caja of cerrados) caja.open = false; });

  // El PDF usa la portada en alta: se carga antes de abrir la ventana de impresión.
  const pdf = descarga?.querySelector("button[onclick]");
  if (pdf) {
    pdf.removeAttribute("onclick");
    pdf.addEventListener("click", async () => {
      if (!portada.src.includes("/grande/")) {
        const anterior = portada.src;
        portada.src = grande;
        try { await portada.decode(); } catch (error) { console.warn("Se imprime la portada normal:", error); portada.src = anterior; }
      }
      // Las imágenes del tema se cargan según se baja por la página: para el PDF hacen falta todas.
      await Promise.all([...document.querySelectorAll(".topic-figure img")].map(imagen => { imagen.loading = "eager"; return imagen.decode().catch(() => {}); }));
      window.print();
    });
  }
})();
