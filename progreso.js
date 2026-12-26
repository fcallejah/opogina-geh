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
  repasar: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12a7.5 7.5 0 0 1 13-5.100L20 9.500M20 4.500v5h-5M19.5 12a7.5 7.5 0 0 1-13 5.100L4 14.500M4 19.500v-5h5"/></svg>',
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
