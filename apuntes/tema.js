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
    // Las obras nombradas en el texto abren su imagen aquí mismo; si son varias, se pasa de una a otra.
    const mandos = crear("div", "work-nav"), anterior = crear("button", "", "Anterior"), cuenta = crear("span"), siguiente = crear("button", "", "Siguiente");
    anterior.type = siguiente.type = "button";
    mandos.append(anterior, cuenta, siguiente);
    mandos.hidden = true;
    lupa.append(mandos);
    let obras = null, lista = [], cual = 0;
    const verObra = () => {
      const { imagen, alt, pie: titulo, credito, practica, donde } = obras[lista[cual]];
      ampliada.src = `../${imagen}`;
      ampliada.alt = alt;
      pie.innerHTML = `<strong>${titulo}</strong>`;
      if (practica) {
        const enlace = crear("a", "", donde);
        enlace.href = `../compartir/${practica}.html`;
        pie.append(" Cayó en ", enlace, ".");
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
      if (mandos.hidden) return;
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
        verObra();
        lupa.showModal();
      } catch (error) { location.href = enlace.href; } // Sin los datos, se abre la imagen sola.
    });
    for (const imagen of figuras) {
      const ver = () => {
        mandos.hidden = true;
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
    lupa.addEventListener("click", evento => { if (evento.target === lupa || evento.target === lienzo) lupa.close(); });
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
