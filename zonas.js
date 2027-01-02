// Elegir comunidades, con cada isla balear por separado: en el banco, varias a la vez; en el almacén (unica), solo una.
function islasDe(examen) {
  if (examen.ccaa !== "ES-IB") return [];
  const propias = islas.filter(([, , nombre]) => nombre.test(examen.convocatoria || ""));
  return (propias.length ? propias : islas).map(([codigo]) => codigo);
}
const zonasDe = examen => examen.ccaa === "ES-IB" ? islasDe(examen) : [examen.ccaa];

// Las dos etiquetas de un examen: la comunidad (o la isla, si es de una sola), con su color, y el año.
function rotuloDe(codigo, ano, antes = "") {
  const [, nombre, corto] = [...territorios, ...islas].find(([id]) => id === codigo);
  const sitio = document.createElement("span");
  sitio.dataset.sitio = codigo.slice(3);
  sitio.textContent = `${antes}${typeof corto === "string" ? corto : nombre}`;
  const fecha = document.createElement("span");
  fecha.className = "ano";
  fecha.textContent = ano;
  return [sitio, " ", fecha];
}
const sitioDe = examen => { const zonas = zonasDe(examen); return zonas.length === 1 ? zonas[0] : examen.ccaa; };

function crearZonas({ selector, contar, alCambiar, unica = false }) {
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
      const validos = codigos.filter(conocido);
      for (const codigo of unica ? validos.slice(0, 1) : validos) for (const id of codigosDe(codigo)) elegidas.add(id);
      zonas.pintar();
    },
    alternar(codigo) {
      if (unica) { // Pulsar la elegida la quita; pulsar otra la cambia.
        zonas.poner(zonas.unidades()[0]?.codigo === codigo ? [] : [codigo]);
        alCambiar();
        return;
      }
      const quitar = zonas.tiene(codigo);
      for (const id of codigosDe(codigo)) elegidas[quitar ? "delete" : "add"](id);
      zonas.pintar();
      alCambiar();
    },
    pintar() {
      const opcion = (codigo, nombre, sangria = "") => {
        const total = contar(codigo);
        const nueva = new Option(`${sangria}${nombre}${total ? ` (${total})` : ""}`, codigo);
        nueva.disabled = !unica && zonas.tiene(codigo);
        return nueva;
      };
      selector.replaceChildren(new Option(elegidas.size && !unica ? "Añadir otra…" : "Todas", ""));
      for (const [codigo, nombre] of territorios) {
        selector.append(opcion(codigo, nombre));
        if (codigo === "ES-IB") selector.append(...islas.map(([id, isla]) => opcion(id, isla, "\u2003")));
      }
      if (unica) {
        selector.value = zonas.unidades()[0]?.codigo || "";
        return;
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
  selector.addEventListener("change", () => {
    if (!unica) return selector.value && zonas.alternar(selector.value);
    zonas.poner([selector.value]);
    alCambiar();
  });
  return zonas;
}
