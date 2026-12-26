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
