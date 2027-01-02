(() => {
  const clave = "opogina-geh:apariencia";
  const paletas = {
    petroleo: "Petróleo", bosque: "Bosque", azul: "Azul",
    morado: "Morado", tierra: "Tierra", original: "Original"
  };
  const inicial = { paleta: "petroleo", degradado: true, oscuro: null };
  const sistema = window.matchMedia("(prefers-color-scheme: dark)");
  const raiz = document.documentElement;


  // Para los visores de imágenes: dónde cae el toque dentro de la imagen, de 0 a 1, o null si cae en el margen oscuro que la rodea.
  window.puntoEnImagen = ({ clientX, clientY, currentTarget: imagen }) => {
    const caja = imagen.getBoundingClientRect();
    const escala = Math.min(caja.width / imagen.naturalWidth, caja.height / imagen.naturalHeight) || 1;
    const [ancho, alto] = [imagen.naturalWidth * escala, imagen.naturalHeight * escala];
    const x = (clientX - caja.left - (caja.width - ancho) / 2) / ancho, y = (clientY - caja.top - (caja.height - alto) / 2) / alto;
    return x >= 0 && x <= 1 && y >= 0 && y <= 1 ? [x, y] : null;
  };

  function leerPreferencias() {
    try {
      const valor = localStorage.getItem(clave);
      if (valor === null) return inicial;
      const datos = JSON.parse(valor);
      if (typeof datos?.paleta === "string" && Object.hasOwn(paletas, datos.paleta) &&
          typeof datos.degradado === "boolean" && (datos.oscuro === null || typeof datos.oscuro === "boolean")) {
        return datos;
      }
      console.warn("La configuración de apariencia guardada no es válida.");
    } catch (error) {
      console.warn("No se ha podido leer la apariencia guardada:", error);
    }
    return inicial;
  }

  // La guía de bienvenida se descarga solo cuando hace falta.
  const rutaTutorial = new URL("tutorial.js", document.currentScript.src).href;
  const claveTutorial = "opogina-geh:tutorial";
  // El buscador general, también.
  const rutaBuscador = new URL("buscar.js", document.currentScript.src).href;
  function alPedir(ruta, funcion) {
    if (window[funcion]) return window[funcion]();
    if (document.querySelector(`script[src="${ruta}"]`)) return;
    const guion = document.createElement("script");
    guion.src = ruta;
    guion.onload = () => window[funcion]();
    guion.onerror = () => { guion.remove(); console.warn(`No se ha podido cargar ${ruta}.`); };
    document.head.append(guion);
  }
  // Si venía sonando un audiolibro, continúa en una barra pequeña. En la página de ese tema lo retoma su propio reproductor, y en «Escuchar» hay otro.
  const rutaSigue = new URL("audio-sigue.js", document.currentScript.src).href;
  addEventListener("DOMContentLoaded", () => {
    try {
      const numero = JSON.parse(sessionStorage.getItem("opogina-geh:sonando"))?.numero;
      if (!numero || location.pathname.endsWith(`/tema-${numero}.html`) || location.pathname.endsWith("/escuchar.html")) return;
    } catch (error) { return; }
    const guion = document.createElement("script");
    guion.src = rutaSigue;
    document.head.append(guion);
  });
  const abrirTutorial = () => alPedir(rutaTutorial, "abrirTutorial");
  // Se abre sola en la primera visita, sea cual sea la página de entrada.
  function abrirPrimeraVez() {
    try {
      if (localStorage.getItem(claveTutorial)) return;
      localStorage.setItem(claveTutorial, "visto");
    } catch (error) { return; }
    abrirTutorial();
  }

  let preferencias = leerPreferencias();
  function aplicar() {
    const oscuro = preferencias.oscuro ?? sistema.matches;
    raiz.dataset.paleta = preferencias.paleta;
    raiz.toggleAttribute("data-sin-degradado", !preferencias.degradado);
    raiz.dataset.theme = oscuro ? "dark" : "light";
    const color = getComputedStyle(raiz).getPropertyValue(oscuro ? "--paper" : "--green");
    document.querySelector('meta[name="theme-color"]').content = color.trim();
  }

  // Se carga en la cabecera para aplicar la elección antes de mostrar la página.
  aplicar();
  document.addEventListener("DOMContentLoaded", () => {
    const controles = document.createElement("div");
    controles.className = "appearance";
    controles.innerHTML = `
      <button type="button" class="palette-toggle" title="Personalizar colores" aria-label="Personalizar colores" aria-expanded="false" aria-controls="palette-panel">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <path d="M12 2.5a9.5 9.5 0 1 0 0 19c1.9 0 2.7-1.8 1.9-3.2-1.1-2 .1-3.8 2.2-3.8h1.5c2.6 0 4-1.8 4-4.1 0-4.4-4.6-7.9-9.6-7.9Z" stroke="currentColor" stroke-width="1.7"/>
          <circle cx="6.5" cy="12" r="1.6" fill="#77a32c"/><circle cx="10" cy="7.4" r="1.6" fill="#ee863c"/>
          <circle cx="16" cy="8.5" r="1.6" fill="#9868d9"/>
        </svg>
      </button>
      <div class="palette-panel" id="palette-panel" hidden>
        <div class="palette-heading"><strong id="palette-title">Paleta de colores</strong>
          <button type="button" class="palette-reset">Restablecer</button>
        </div>
        <div class="palette-options" role="radiogroup" aria-labelledby="palette-title">
          ${Object.entries(paletas).map(([id, nombre]) => `
            <label><span data-paleta="${id}" aria-hidden="true"></span>${nombre}
              <input type="radio" name="paleta" value="${id}">
            </label>`).join("")}
        </div>
        <label class="gradient-option"><input type="checkbox"> Degradado</label>
      </div>
      <button type="button" class="search-toggle" title="Buscar en la web" aria-label="Buscar en la web" aria-haspopup="dialog">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>
      </button>
      <button type="button" class="help-toggle" title="Ver la guía" aria-label="Ver la guía de la web" aria-haspopup="dialog">?</button>
      <button type="button" class="theme-toggle" aria-label="Modo oscuro">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path class="moon" d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>
          <g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></g>
        </svg>
      </button>
      <p class="appearance-notice" role="status" hidden>El navegador no permite guardar la elección. Solo se aplicará en esta página.</p>`;
    document.querySelector(".topbar").append(controles);

    const boton = controles.querySelector(".palette-toggle");
    const panel = controles.querySelector(".palette-panel");
    const opciones = panel.querySelectorAll('[name="paleta"]');
    const degradado = panel.querySelector('[type="checkbox"]');
    const modo = controles.querySelector(".theme-toggle");
    const aviso = controles.querySelector(".appearance-notice");
    let temporizadorAviso;

    function sincronizar() {
      for (const opcion of opciones) opcion.checked = opcion.value === preferencias.paleta;
      degradado.disabled = preferencias.paleta === "original";
      degradado.checked = !degradado.disabled && preferencias.degradado;
      const oscuro = raiz.dataset.theme === "dark";
      modo.setAttribute("aria-pressed", String(oscuro));
      modo.title = oscuro ? "Activar modo claro" : "Activar modo oscuro";
    }

    function actualizar(cambios) {
      preferencias = { ...preferencias, ...cambios };
      aplicar();
      sincronizar();
      try {
        localStorage.setItem(clave, JSON.stringify(preferencias));
        aviso.hidden = true;
      } catch (error) {
        console.warn("No se ha podido guardar la apariencia:", error);
        aviso.hidden = false;
        clearTimeout(temporizadorAviso);
        temporizadorAviso = setTimeout(() => { aviso.hidden = true; }, 5000);
      }
    }

    function abrir(abierto) {
      panel.hidden = !abierto;
      boton.setAttribute("aria-expanded", String(abierto));
    }
    boton.addEventListener("click", (evento) => {
      abrir(panel.hidden);
      if (!panel.hidden && evento.detail === 0) panel.querySelector(":checked").focus();
    });
    for (const opcion of opciones) {
      opcion.addEventListener("change", () => actualizar({ paleta: opcion.value }));
    }
    degradado.addEventListener("change", () => actualizar({ degradado: degradado.checked }));
    panel.querySelector(".palette-reset").addEventListener("click", () => {
      actualizar({ paleta: inicial.paleta, degradado: inicial.degradado });
    });
    modo.addEventListener("click", () => actualizar({ oscuro: raiz.dataset.theme !== "dark" }));
    function cerrarFuera(evento) {
      if (!panel.hidden && !controles.contains(evento.target)) abrir(false);
    }
    document.addEventListener("click", cerrarFuera);
    document.addEventListener("focusin", cerrarFuera);
    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && !panel.hidden) {
        abrir(false);
        boton.focus();
      }
    });

    function refrescar() {
      preferencias = leerPreferencias();
      aplicar();
      sincronizar();
    }
    window.addEventListener("storage", (evento) => {
      if (evento.key === clave || evento.key === null) refrescar();
    });
    window.addEventListener("pageshow", (evento) => {
      if (evento.persisted) refrescar();
    });
    sistema.addEventListener("change", () => {
      if (preferencias.oscuro === null) {
        aplicar();
        sincronizar();
      }
    });
    controles.querySelector(".help-toggle").addEventListener("click", abrirTutorial);
    controles.querySelector(".search-toggle").addEventListener("click", () => alPedir(rutaBuscador, "abrirBuscador"));
    document.querySelector("#ver-guia")?.addEventListener("click", abrirTutorial); // En «Empieza aquí».
    sincronizar();
    abrirPrimeraVez();
  });
})();
