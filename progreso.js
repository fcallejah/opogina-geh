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

// Marcas de repaso y favoritos (temas y prácticas) y prácticas estudiadas: { repasar: ["tema-12", "ga-2025-b-geografia"], hechas: ["ga-2025-b-geografia"], favoritas: ["tema-72"] }.
// Los temas estudiados siguen en `progreso`.
const marcas = (() => {
  const clave = "opogina-geh:marcas";
  function leer() {
    let datos = {};
    try { datos = JSON.parse(localStorage.getItem(clave)) || {}; } catch (error) { console.warn("No se han podido leer las marcas:", error); }
    const lista = valor => Array.isArray(valor) ? valor.filter(id => typeof id === "string") : [];
    return { repasar: lista(datos.repasar), hechas: lista(datos.hechas), favoritas: lista(datos.favoritas) };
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
  favorita: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><path d="M12 2.6l2.9 6 6.500.9-4.700 4.600 1.100 6.500L12 17.500l-5.800 3.100 1.100-6.500L2.600 9.500l6.500-.9z"/></svg>',
  hecho: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.6 4.600L19.5 7"/></svg>'
};

// Tres botones independientes: la estrella de favoritos, «Para repasar» y «Estudiado» (o «Estudiada»).
function crearMarcas({ id, tema, nombre, alCambiar }) {
  const grupo = document.createElement("div");
  grupo.className = "marks";
  grupo.setAttribute("role", "group");
  grupo.setAttribute("aria-label", `Mis marcas: ${nombre}`);
  const aviso = document.createElement("span");
  aviso.className = "marks-status";
  aviso.setAttribute("role", "status");
  const opciones = {
    favorita: { texto: tema ? "Favorito" : "Favorita", leer: () => marcas.tiene("favoritas", id), poner: si => marcas.poner("favoritas", id, si) },
    repasar: { texto: "Para repasar", leer: () => marcas.tiene("repasar", id), poner: si => marcas.poner("repasar", id, si) },
    hecho: tema
      ? { texto: "Estudiado", leer: () => progreso.leer()[tema] === "hecho", poner: si => progreso.poner(tema, si ? "hecho" : "plan") }
      : { texto: "Estudiada", leer: () => marcas.tiene("hechas", id), poner: si => marcas.poner("hechas", id, si) }
  };
  for (const [tipo, opcion] of Object.entries(opciones)) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.dataset.marca = tipo;
    // La estrella se entiende sola: va sin texto, con su nombre para los lectores de pantalla.
    if (tipo === "favorita") { boton.innerHTML = iconosMarca[tipo]; boton.title = opcion.texto; boton.setAttribute("aria-label", opcion.texto); }
    else boton.innerHTML = `${iconosMarca[tipo]}<span>${opcion.texto}</span>`;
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
  // Las tapas son redondas por fuera y casi rectas junto al lomo.
  const plancha = (d, clase) => `<path class="${clase}" d="M${n(d + .8)} ${n(d)}h95a4.2 4.2 0 0 1 4.2 4.2v${n(alto - 8.4)}a4.2 4.2 0 0 1 -4.2 4.2h-95a.8 .8 0 0 1 -.8 -.8v${n(1.6 - alto)}a.8 .8 0 0 1 .8 -.8z"/>`;
  let hojas = "";
  for (let i = pliegos; i >= 0; i -= 1) {
    const t = i / pliegos, d = tapa + t * (fondo - 2 * tapa), hueco = 1.5 + 1.4 * 4 * t * (1 - t);
    const x = d + 3.4 - 1.5 * 4 * t * (1 - t), y = d + 1.5, derecha = 100 + d - hueco, pie = alto + d - 1.5;
    const luz = 62 + 30 * t - (i % 2 ? 11 : 0);
    hojas += `<path d="M${n(x)} ${n(y)}H${n(derecha - r)}a${r} ${r} 0 0 1 ${r} ${r}V${n(pie - r)}a${r} ${r} 0 0 1 -${r} ${r}H${n(x)}Z" fill="hsl(42 38% ${n(luz)}%)"/>`
      + `<rect class="${i % 2 ? "book-band" : "book-band-light"}" x="${n(x)}" y="${n(pie - 4)}" width="4.4" height="4"/>`;
  }
  return `<svg class="book-body" viewBox="0 0 107.53 148.78" aria-hidden="true">${plancha(fondo, "book-edge")}${plancha(fondo - tapa, "book-inside")}`
    + `<path class="book-hollow" d="M1 130V141.5L8 148Q11.6 147.9 12.6 146V130Z"/>${hojas}<path class="book-edge" d="M0 130V140.9L7.53 148.43L8.4 148.78H12V147.78H9.2Q4.3 145.6 2.2 141V130Z"/>${plancha(tapa, "book-edge")}</svg>`;
})();

// Convierte la portada de un tema en un libro: tapas, hojas, cinta («Para repasar»), sello («Estudiado») y estrella («Favorito»).
function crearLibro(portada, tema) {
  const libro = document.createElement("span");
  libro.className = "book";
  libro.dataset.bloque = tema < 20 ? "geografia" : tema < 55 ? "historia" : tema < 66 ? "arte" : "actualidad";
  portada.before(libro);
  libro.innerHTML = `${cuerpoLibro}<span class="book-ribbon"><span></span></span><span class="book-gloss"></span><span class="book-seal"></span><span class="book-star"></span>`;
  libro.querySelector(".book-gloss").before(portada);
  function pintar(animar) {
    const estado = { "con-cinta": marcas.tiene("repasar", `tema-${tema}`), "con-sello": progreso.leer()[tema] === "hecho", "con-estrella": marcas.tiene("favoritas", `tema-${tema}`) };
    for (const [clase, si] of Object.entries(estado)) {
      if (libro.classList.contains(clase) === si) continue;
      libro.classList.toggle(clase, si);
      libro.classList.toggle(clase.replace("con", "mueve"), Boolean(animar)); // Solo se mueve lo que cambia.
    }
  }
  pintar();
  return pintar;
}
