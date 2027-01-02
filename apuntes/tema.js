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
    // Reparte las imágenes en filas, sin recortarlas. Si caben todas con buen tamaño, no hay que desplazarse; si no, van de arriba abajo.
    const repartir = () => {
      if (!lupa.open || mosaico.hidden) return;
      const hueco = 12, rotulo = 42, estilo = getComputedStyle(mosaico);
      const ancho = mosaico.clientWidth - parseFloat(estilo.paddingLeft) - parseFloat(estilo.paddingRight);
      const alto = lupa.clientHeight - parseFloat(estilo.paddingTop) - parseFloat(estilo.paddingBottom);
      const formas = lista.map(clave => obras[clave].ancho / obras[clave].alto);
      const filas = cuantas => {
        const meta = formas.reduce((a, b) => a + b) / cuantas, salida = [[]];
        let suma = 0;
        formas.forEach((forma, i) => {
          const faltan = cuantas - salida.length;
          if (salida.at(-1).length && faltan && (suma + forma / 2 > meta * salida.length || formas.length - i <= faltan)) salida.push([]);
          salida.at(-1).push(i);
          suma += forma;
        });
        return salida.map(fila => ({ fila, alto: (ancho - hueco * (fila.length - 1)) / fila.reduce((a, i) => a + formas[i], 0) }));
      };
      const opciones = formas.map((_, i) => {
        const plan = filas(i + 1), total = plan.reduce((a, f) => a + f.alto, 0);
        const escala = Math.min(1, (alto - plan.length * (rotulo + hueco)) / total);
        return { plan, escala, menor: Math.min(...plan.map(f => f.alto)) * escala, superficie: escala > 0 ? escala * escala * total : 0 };
      });
      let mejor = opciones.reduce((a, b) => b.superficie > a.superficie ? b : a);
      const minimo = Math.min(190, innerHeight * .135);
      if (mejor.menor < minimo) mejor = { ...(opciones.find(o => Math.min(...o.plan.map(f => f.alto)) >= minimo * 1.3) || opciones.at(-1)), escala: 1 };
      const botones = mosaico.querySelectorAll("button");
      for (const { fila, alto: h } of mejor.plan) for (const i of fila) {
        const real = Math.min(h * mejor.escala, alto - rotulo), boton = botones[i];
        boton.style.width = `${Math.floor(formas[i] * real)}px`;
        boton.firstChild.style.height = `${Math.floor(real)}px`;
        boton.classList.toggle("is-last", i === fila.at(-1));
      }
      mosaico.querySelectorAll("i").forEach(corte => corte.remove());
      mosaico.querySelectorAll(".is-last").forEach(boton => boton.after(crear("i")));
    };
    addEventListener("resize", repartir);
    const verTodas = () => {
      mosaico.replaceChildren(...lista.map((clave, i) => {
        const boton = crear("button"), foto = crear("img"), nombre = crear("span");
        boton.type = "button";
        foto.src = `../${obras[clave].imagen}`;
        foto.alt = obras[clave].alt;
        nombre.innerHTML = obras[clave].pie;
        boton.append(foto, nombre);
        boton.addEventListener("click", () => { cual = i; verObra(); todas.focus(); });
        return boton;
      }));
      lupa.classList.add("is-mosaic");
      mosaico.hidden = false;
      // Las filas se cuentan sobre los botones, antes de añadir los saltos de línea.
      repartir();
    };
    todas.addEventListener("click", () => { verTodas(); mosaico.querySelectorAll("button")[cual]?.focus(); });
    const verObra = () => {
      lupa.classList.remove("is-mosaic");
      mosaico.hidden = true;
      const { imagen, alt, pie: titulo, credito, practica, donde } = obras[lista[cual]];
      ampliada.src = `../${imagen}`;
      ampliada.alt = alt;
      pie.innerHTML = `<strong>${titulo}</strong>`;
      if (practica) {
        // Los mismos dos rótulos de la tarjeta que se comparte por WhatsApp.
        const enlace = crear("a", "exam-chip");
        enlace.append(crear("span", "", `Cayó en ${donde.replace(",", "")}`), crear("span", "", "Ver la práctica"));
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
