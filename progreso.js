// Avance en el temario. Se guarda solo en este navegador: { "12": "plan" | "hecho" }.
const progreso = (() => {
  const clave = "opogina-geh:progreso";
  function leer() {
    try {
      const datos = JSON.parse(localStorage.getItem(clave)) || {};
      return Object.fromEntries(Object.entries(datos).filter(([n, estado]) => n >= 1 && n <= 72 && ["plan", "hecho"].includes(estado)));
    } catch (error) { console.warn("No se ha podido leer el avance:", error); return {}; }
  }
  function guardar(datos) {
    try { localStorage.setItem(clave, JSON.stringify(datos)); return true; }
    catch (error) { console.warn("No se ha podido guardar el avance:", error); return false; }
  }
  return {
    leer, guardar,
    poner(numero, estado) {
      const datos = leer();
      if (estado) datos[numero] = estado; else delete datos[numero];
      return guardar(datos);
    }
  };
})();

// Marcas de repaso (temas y prácticas) y prácticas estudiadas: { repasar: ["tema-12", "ga-2025-b-geografia"], hechas: ["ga-2025-b-geografia"] }.
// Los temas estudiados siguen en `progreso`.
const marcas = (() => {
  const clave = "opogina-geh:marcas";
  function leer() {
    let datos = {};
    try { datos = JSON.parse(localStorage.getItem(clave)) || {}; } catch (error) { console.warn("No se han podido leer las marcas:", error); }
    const lista = valor => Array.isArray(valor) ? valor.filter(id => typeof id === "string") : [];
    return { repasar: lista(datos.repasar), hechas: lista(datos.hechas) };
  }
  function guardar(datos) {
    try { localStorage.setItem(clave, JSON.stringify(datos)); return true; }
    catch (error) { console.warn("No se han podido guardar las marcas:", error); return false; }
  }
  return {
    leer, guardar,
    tiene: (tipo, id) => leer()[tipo].includes(id),
    poner(tipo, id, si) {
      const datos = leer();
      datos[tipo] = datos[tipo].filter(otro => otro !== id);
      if (si) datos[tipo].push(id);
      return guardar(datos);
    }
  };
})();

const iconosMarca = {
  repasar: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6.5 3h11v18.5L12 16l-5.5 5.5z"/></svg>',
  hecho: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.6 4.600L19.5 7"/></svg>'
};

// Dos botones independientes: «Para repasar» y «Estudiado» o «Estudiada».
function crearMarcas({ id, tema, nombre, alCambiar }) {
  const grupo = document.createElement("div");
  grupo.className = "marks";
  grupo.setAttribute("role", "group");
  grupo.setAttribute("aria-label", `Mis marcas: ${nombre}`);
  const aviso = document.createElement("span");
  aviso.className = "marks-status";
  aviso.setAttribute("role", "status");
  const opciones = {
    repasar: { texto: "Para repasar", leer: () => marcas.tiene("repasar", id), poner: si => marcas.poner("repasar", id, si) },
    hecho: tema
      ? { texto: "Estudiado", leer: () => progreso.leer()[tema] === "hecho", poner: si => progreso.poner(tema, si ? "hecho" : "plan") }
      : { texto: "Estudiada", leer: () => marcas.tiene("hechas", id), poner: si => marcas.poner("hechas", id, si) }
  };
  for (const [tipo, opcion] of Object.entries(opciones)) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.dataset.marca = tipo;
    boton.innerHTML = `${iconosMarca[tipo]}<span>${opcion.texto}</span>`;
    boton.setAttribute("aria-pressed", String(opcion.leer()));
    boton.addEventListener("click", () => {
      aviso.textContent = opcion.poner(!opcion.leer()) ? "" : "Tu navegador no permite guardar las marcas.";
      boton.setAttribute("aria-pressed", String(opcion.leer()));
      alCambiar?.(tipo);
    });
    grupo.append(boton);
  }
  grupo.append(aviso);
  return grupo;
}


// Cuerpo del libro bajo la portada, en unidades de 1/100 de su ancho. Cada pliego es un rectángulo algo más
// al fondo que el anterior; se retranquean respecto a las tapas y forman el corte cóncavo («media caña»).
const cuerpoLibro = (() => {
  const alto = 141.25, fondo = 7.53, tapa = 1, pliegos = 11, r = 2.9; // r: la esquina de las hojas sigue la curva de las tapas
  const n = (x) => x.toFixed(2);
  const plancha = (d, clase) => `<rect class="${clase}" x="${n(d)}" y="${n(d)}" width="100" height="${alto}" rx="4.2"/>`;
  let hojas = "";
  for (let i = pliegos; i >= 0; i -= 1) {
    const t = i / pliegos, d = tapa + t * (fondo - 2 * tapa), hueco = 1.5 + 1.4 * 4 * t * (1 - t);
    const x = d + 5.4, y = d + 1.5, derecha = 100 + d - hueco, pie = alto + d - 1.5;
    const luz = 62 + 30 * t - (i % 2 ? 11 : 0);
    hojas += `<path d="M${n(x)} ${n(y)}H${n(derecha - r)}a${r} ${r} 0 0 1 ${r} ${r}V${n(pie - r)}a${r} ${r} 0 0 1 -${r} ${r}H${n(x)}Z" fill="hsl(42 38% ${n(luz)}%)"/>`
      + `<rect class="${i % 2 ? "book-band" : "book-band-light"}" x="${n(x)}" y="${n(pie - 4)}" width="4.4" height="4"/>`;
  }
  return `<svg class="book-body" viewBox="0 0 107.53 148.78" aria-hidden="true">${plancha(fondo, "book-edge")}${plancha(fondo - tapa, "book-inside")}`
    + `<path class="book-spine" d="M0 120V137.3C0 144.5 4.7 148.78 10.5 148.78H14V120Z"/>${hojas}${plancha(tapa, "book-edge")}</svg>`;
})();

// Convierte la portada de un tema en un libro: tapas, hojas, cinta («Para repasar») y sello («Estudiado»).
function crearLibro(portada, tema) {
  const libro = document.createElement("span");
  libro.className = "book";
  libro.dataset.bloque = tema < 20 ? "geografia" : tema < 55 ? "historia" : tema < 66 ? "arte" : "actualidad";
  portada.before(libro);
  libro.innerHTML = `${cuerpoLibro}<span class="book-ribbon"><span></span></span><span class="book-gloss"></span><span class="book-seal">${iconosMarca.hecho}</span>`;
  libro.querySelector(".book-gloss").before(portada);
  function pintar(animar) {
    const estado = { "con-cinta": marcas.tiene("repasar", `tema-${tema}`), "con-sello": progreso.leer()[tema] === "hecho" };
    for (const [clase, si] of Object.entries(estado)) {
      if (libro.classList.contains(clase) === si) continue;
      libro.classList.toggle(clase, si);
      libro.classList.toggle(clase.replace("con", "mueve"), Boolean(animar)); // Solo se mueve lo que cambia.
    }
  }
  pintar();
  return pintar;
}
