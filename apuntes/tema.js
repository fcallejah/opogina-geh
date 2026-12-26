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

  if (descarga) {
    const caja = crear("div", "topic-progress");
    const boton = crear("button");
    boton.type = "button";
    const aviso = crear("span");
    aviso.setAttribute("role", "status");
    const enlace = crear("a", "", "Ver mi avance");
    enlace.href = "../empieza.html#temas";
    const pintar = () => {
      const hecho = progreso.leer()[numero] === "hecho";
      boton.setAttribute("aria-pressed", String(hecho));
      boton.textContent = hecho ? "✓ Tema estudiado" : "Marcar como estudiado";
    };
    boton.addEventListener("click", () => {
      const hecho = progreso.leer()[numero] === "hecho";
      aviso.textContent = progreso.poner(numero, hecho ? "plan" : "hecho") ? "" : "Tu navegador no permite guardar el avance.";
      pintar();
    });
    caja.append(boton, enlace, aviso);
    descarga.after(caja);
    pintar();
  }

  if (!portada) return;
  const grande = `../assets/portadas/grande/tema-${numero}.webp`;
  const abrir = crear("button", "cover-open");
  abrir.type = "button";
  abrir.setAttribute("aria-label", `Ampliar la portada del tema ${numero}`);
  portada.before(abrir);
  abrir.append(portada, crear("span", "", "Ampliar"));

  const visor = crear("dialog", "cover-viewer");
  visor.setAttribute("aria-label", `Portada del tema ${numero}`);
  const barra = crear("div", "cover-bar");
  const zoom = crear("button", "", "Tamaño real");
  const descargar = crear("a", "", "Descargar");
  descargar.href = grande;
  descargar.download = `OPOgina-tema-${numero}.webp`;
  const cerrar = crear("button", "", "Cerrar");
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
      window.print();
    });
  }
})();
