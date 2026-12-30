// Titular de la portada: «opaco» es un bloque que se abre; después, «transparente» se vuelve de cristal mientras un barrido diagonal borra las baldas a su paso.
document.addEventListener("DOMContentLoaded", () => {
  const portada = document.querySelector(".hero");
  const opaco = portada?.querySelector(".word-opaque");
  const claro = portada?.querySelector(".word-clear");
  const baldas = portada?.querySelector(".shelves");
  if (!opaco || !claro || !opaco.animate) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const TOTAL = 4600;
  let enMarcha = [];
  function animar() {
    if (document.querySelector("dialog[open]")) return;
    enMarcha.forEach(animacion => animacion.cancel());
    enMarcha = [];
    const mover = (elemento, pasos) => enMarcha.push(elemento.animate(pasos.map(([ms, estilo]) => ({ offset: ms / TOTAL, ...estilo })), { duration: TOTAL }));
    // 1. El bloque parpadea y deja leer «opaco».
    const tapa = v => ({ "--tapa": v });
    mover(opaco, [[0, tapa(1)], [420, tapa(1)], [470, tapa(.35)], [560, tapa(1)], [760, tapa(1)], [810, tapa(.2)], [900, tapa(1)], [1000, tapa(1)], [1350, tapa(0)], [TOTAL, tapa(0)]]);
    // 2. Tras una pausa, la palabra se vuelve de cristal y la barra cruza las baldas.
    const destello = (apagado, encendido) => [[2350, apagado], [2500, encendido], [3600, { ...encendido, easing: "ease-in-out" }]];
    const color = getComputedStyle(claro).color;
    const lleno = { color, "--filo": "transparent" }, cristal = { color: "transparent", "--filo": color };
    mover(claro, [[0, lleno], ...destello(lleno, cristal), [4300, lleno], [TOTAL, lleno]]);
    if (!baldas) return;
    baldas.classList.add("is-shining");
    const barrido = baldas.animate([{ "--barra": "-40%" }, { "--barra": "102%" }], { duration: 1500, delay: 2350, easing: "cubic-bezier(.45, .1, .6, 1)", fill: "both" });
    enMarcha.push(barrido);
    barrido.onfinish = () => { barrido.cancel(); baldas.classList.remove("is-shining"); };
  }

  claro.parentElement.addEventListener("click", animar);
  // Empieza al cargar o, si está abierta la bienvenida, al cerrarla.
  setTimeout(animar, 900);
  document.addEventListener("close", animar, true);
});
