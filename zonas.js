// Elegir varias comunidades a la vez, con cada isla balear por separado. Lo usan el almacén y el banco.
function islasDe(examen) {
  if (examen.ccaa !== "ES-IB") return [];
  const propias = islas.filter(([, , nombre]) => nombre.test(examen.convocatoria || ""));
  return (propias.length ? propias : islas).map(([codigo]) => codigo);
}
const zonasDe = examen => examen.ccaa === "ES-IB" ? islasDe(examen) : [examen.ccaa];

function crearZonas({ selector, contar, alCambiar }) {
  const elegidas = new Set();
  const nombreDe = codigo => [...territorios, ...islas].find(([id]) => id === codigo)[1];
  const codigosDe = codigo => codigo === "ES-IB" ? islas.map(([id]) => id) : [codigo]; // Baleares son sus islas.
  const conocido = codigo => [...territorios, ...islas].some(([id]) => id === codigo);

  const fichas = document.createElement("div");
  fichas.className = "zone-chips";
  fichas.setAttribute("role", "group");
  fichas.setAttribute("aria-label", "Comunidades elegidas");
  fichas.hidden = true;

  const zonas = {
    fichas,
    valores: () => [...elegidas],
    tiene: codigo => codigosDe(codigo).every(id => elegidas.has(id)),
    // Lo elegido, como se lee: con las tres islas marcadas, «Illes Balears».
    unidades() {
      const juntas = zonas.tiene("ES-IB");
      return territorios.flatMap(([codigo, nombre]) => codigo !== "ES-IB"
        ? elegidas.has(codigo) ? [{ codigo, nombre }] : []
        : juntas ? [{ codigo, nombre }] : islas.filter(([id]) => elegidas.has(id)).map(([id, isla]) => ({ codigo: id, nombre: isla })));
    },
    incluye: examen => !elegidas.size || zonasDe(examen).some(codigo => elegidas.has(codigo)),
    poner(codigos) {
      elegidas.clear();
      for (const codigo of codigos.filter(conocido)) for (const id of codigosDe(codigo)) elegidas.add(id);
      zonas.pintar();
    },
    alternar(codigo) {
      const quitar = zonas.tiene(codigo);
      for (const id of codigosDe(codigo)) elegidas[quitar ? "delete" : "add"](id);
      zonas.pintar();
      alCambiar();
    },
    pintar() {
      const opcion = (codigo, nombre, sangria = "") => {
        const total = contar(codigo);
        const nueva = new Option(`${sangria}${nombre}${total ? ` (${total})` : ""}`, codigo);
        nueva.disabled = zonas.tiene(codigo);
        return nueva;
      };
      selector.replaceChildren(new Option(elegidas.size ? "Añadir otra…" : "Todas", ""));
      for (const [codigo, nombre] of territorios) {
        selector.append(opcion(codigo, nombre));
        if (codigo === "ES-IB") selector.append(...islas.map(([id, isla]) => opcion(id, isla, "\u2003")));
      }
      fichas.replaceChildren(...zonas.unidades().map(({ codigo, nombre }) => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "zone-chip";
        boton.textContent = nombre;
        boton.setAttribute("aria-label", `Quitar ${nombre}`);
        boton.addEventListener("click", () => zonas.alternar(codigo));
        return boton;
      }));
      fichas.hidden = !elegidas.size;
    }
  };
  selector.addEventListener("change", () => { if (selector.value) zonas.alternar(selector.value); });
  return zonas;
}
