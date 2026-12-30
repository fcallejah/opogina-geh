// Titular de la portada: «opaco» es un bloque que se abre; después, «transparente» y las cuatro baldas parpadean a la vez hasta que la palabra queda de cristal y los apuntes, encendidos.
document.addEventListener("DOMContentLoaded", () => {
  const portada = document.querySelector(".hero");
  const opaco = portada?.querySelector(".word-opaque");
  const claro = portada?.querySelector(".word-clear");
  const baldas = portada?.querySelectorAll(".shelf");
  if (!opaco || !claro || !opaco.animate) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const TOTAL = 4600;
  let enMarcha = [];
  function animar() {
    if (document.querySelector("dialog[open]")) return;
    enMarcha.forEach(animacion => animacion.cancel());
    enMarcha = [];
    const mover = (elemento, pasos) => enMarcha.push(elemento.animate(pasos.map(([ms, estilo]) => ({ offset: ms / TOTAL, ...estilo })), { duration: TOTAL }));
    // 1. El bloque parpadea y deja leer «opaco», mientras las baldas quedan en penumbra.
    const tapa = v => ({ "--tapa": v });
    mover(opaco, [[0, tapa(1)], [420, tapa(1)], [470, tapa(.35)], [560, tapa(1)], [760, tapa(1)], [810, tapa(.2)], [900, tapa(1)], [1000, tapa(1)], [1350, tapa(0)], [TOTAL, tapa(0)]]);
    // 2. Los mismos destellos, a la vez, en la palabra y en las baldas. Menos de tres por segundo, para no molestar.
    const destellos = (apagado, encendido) => [
      [1500, apagado], [1570, encendido], [1760, encendido], [1830, apagado],
      [2020, apagado], [2090, encendido], [2280, encendido], [2350, apagado],
      [2540, apagado], [2640, encendido], [3500, { ...encendido, easing: "ease-in-out" }],
    ];
    const color = getComputedStyle(claro).color;
    const lleno = { color, "--filo": "transparent" }, cristal = { color: "transparent", "--filo": color };
    mover(claro, [[0, lleno], ...destellos(lleno, cristal), [4300, lleno], [TOTAL, lleno]]);
    const brillo = v => ({ filter: `brightness(${v})` });
    for (const balda of baldas) mover(balda, [[0, brillo(1)], [700, brillo(1)], ...destellos(brillo(.45), brillo(1.12)), [4300, brillo(1)], [TOTAL, brillo(1)]]);
  }

  claro.parentElement.addEventListener("click", animar);
  // Empieza al cargar o, si está abierta la bienvenida, al cerrarla.
  setTimeout(animar, 900);
  document.addEventListener("close", animar, true);
});
