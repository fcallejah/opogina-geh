// Titular de la portada: «opaco» es un bloque que se abre, «transparente» se vuelve de cristal y de su punto sale la luz que recorre las baldas.
document.addEventListener("DOMContentLoaded", () => {
  const portada = document.querySelector(".hero");
  const opaco = portada?.querySelector(".word-opaque");
  const claro = portada?.querySelector(".word-clear");
  const punto = portada?.querySelector(".word-dot");
  const baldas = [...portada?.querySelectorAll(".shelf") ?? []];
  if (!opaco || !claro || !punto || !baldas.length || !opaco.animate) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const luz = document.createElement("div");
  luz.className = "hero-light";
  luz.setAttribute("aria-hidden", "true");
  luz.append(document.createElement("i"));
  portada.append(luz);

  // Un haz es un polígono que va del punto a las esquinas de una o varias baldas.
  function haces() {
    const base = portada.getBoundingClientRect();
    const p = punto.getBoundingClientRect();
    const letra = parseFloat(getComputedStyle(claro).fontSize);
    const x = p.left - base.left + p.width * .4, y = p.bottom - base.top - letra * .3;
    const cajas = baldas.map(balda => balda.getBoundingClientRect());
    const izquierda = cajas[0].left - base.left, derecha = base.width;
    const debajo = izquierda < x; // En pantallas estrechas, las baldas quedan debajo del texto.
    const haz = (arriba, abajo) => {
      const [a, b] = [arriba - base.top, abajo - base.top];
      const esquinas = debajo ? [[derecha, a], [derecha, b], [0, b], [0, a]] : [[izquierda, a], [derecha, a], [derecha, b], [izquierda, b]];
      return `polygon(${[[x, y], ...esquinas].map(([u, v]) => `${u.toFixed(1)}px ${v.toFixed(1)}px`).join(", ")})`;
    };
    luz.style.setProperty("--x", `${x}px`);
    luz.style.setProperty("--y", `${y}px`);
    return {
      cerrado: `polygon(${Array(5).fill(`${x.toFixed(1)}px ${y.toFixed(1)}px`).join(", ")})`,
      cada: cajas.map(caja => haz(caja.top, caja.bottom)),
      todas: haz(cajas[0].top, cajas.at(-1).bottom),
    };
  }

  let enMarcha = [];
  const TOTAL = 5600;
  function animar() {
    if (document.querySelector("dialog[open]")) return;
    enMarcha.forEach(animacion => animacion.cancel());
    const { cerrado, cada, todas } = haces();
    const mover = (elemento, pasos, opciones = {}) => enMarcha.push(elemento.animate(pasos.map(([ms, estilo]) => ({ offset: ms / TOTAL, ...estilo })), { duration: TOTAL, easing: "linear", ...opciones }));
    const suave = "ease-in-out";
    enMarcha = [];
    // 1. El bloque parpadea y deja leer «opaco».
    const tapa = v => ({ "--tapa": v });
    mover(opaco, [[0, tapa(1)], [420, tapa(1)], [470, tapa(.35)], [560, tapa(1)], [760, tapa(1)], [810, tapa(.2)], [900, tapa(1)], [1000, tapa(1)], [1350, tapa(0)], [TOTAL, tapa(0)]]);
    // 2. «transparente» parpadea hasta quedarse en el contorno, como un cristal, mientras sale la luz.
    const color = getComputedStyle(claro).color;
    const lleno = { color, "--filo": "transparent" }, vidrio = { color: "transparent", "--filo": color };
    mover(claro, [[0, lleno], [1400, lleno], [1520, vidrio], [1680, vidrio], [1780, lleno], [1920, lleno], [2040, vidrio], [3700, { ...vidrio, easing: suave }], [4500, lleno], [TOTAL, lleno]]);
    // 3. Se enciende el punto y la luz baja balda a balda.
    const inicio = 1650, porBalda = 520, final = inicio + 450 + porBalda * cada.length;
    const p = (v, sombra) => ({ color: v, textShadow: sombra });
    const apagado = p(color, "0 0 0 #ffd23f00"), encendido = p("#ffc928", "0 0 .3em #ffc928");
    mover(punto, [[0, apagado], [1400, apagado], [inicio, encendido], [final + 500, encendido], [final + 1000, apagado], [TOTAL, apagado]]);
    mover(luz.firstChild, [
      [0, { clipPath: cerrado, opacity: 0 }], [inicio, { clipPath: cerrado, opacity: 1, easing: "ease-out" }],
      ...cada.flatMap((haz, i) => [[inicio + 450 + porBalda * i, { clipPath: haz, opacity: 1 }], [inicio + 450 + porBalda * (i + .45), { clipPath: haz, opacity: 1, easing: suave }]]),
      [final + 250, { clipPath: todas, opacity: 1 }], [final + 450, { clipPath: todas, opacity: 1, easing: suave }], [final + 1000, { clipPath: todas, opacity: 0 }], [TOTAL, { clipPath: todas, opacity: 0 }],
    ]);
    // Las baldas esperan en penumbra y cada una se enciende con un parpadeo, como un fluorescente, cuando le llega la luz.
    baldas.forEach((balda, i) => {
      const llega = inicio + 300 + porBalda * i;
      const brillo = v => ({ filter: `brightness(${v})` });
      mover(balda, [[0, brillo(1)], [900, brillo(1)], [1500, brillo(.62)], [llega, brillo(.62)], [llega + 70, brillo(1.2)], [llega + 170, brillo(.74)], [llega + 270, brillo(1.14)], [final + 450, brillo(1.14)], [final + 1000, brillo(1)], [TOTAL, brillo(1)]]);
    });
  }

  claro.parentElement.addEventListener("click", animar);
  // Empieza al cargar o, si está abierta la bienvenida, al cerrarla.
  setTimeout(animar, 900);
  document.addEventListener("close", animar, true);
});
