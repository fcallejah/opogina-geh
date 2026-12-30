// Titular de la portada: la luz choca con «opaco» y atraviesa «transparente».
document.addEventListener("DOMContentLoaded", () => {
  const titular = document.querySelector(".torch-title");
  const opaco = titular?.querySelector(".word-opaque");
  const claro = titular?.querySelector(".word-clear");
  const hueco = titular?.querySelector(".torch-place");
  if (!opaco || !claro || !hueco) return;

  const escena = document.createElement("div");
  escena.className = "torch-scene";
  titular.replaceWith(escena);
  const haz = document.createElement("div");
  haz.className = "torch-beam";
  haz.setAttribute("aria-hidden", "true");
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "torch";
  boton.title = "Mover la linterna";
  boton.setAttribute("aria-label", "Repetir la animación de la linterna");
  // La linterna se dibuja mirando a la derecha; el giro la orienta hacia cada palabra.
  boton.innerHTML = '<svg viewBox="0 0 64 28" aria-hidden="true"><path d="M3 8h33v12H3a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" fill="#2c3a37"/><path d="M3 10h33v3H2v-1a2 2 0 0 1 1-2Z" fill="#fff" opacity=".28"/><path d="M36 8 50 2h7v24h-7l-14-6Z" fill="#41524e"/><path d="M36 10 50 4.500h7v4L36 13Z" fill="#fff" opacity=".22"/><path d="M57 2h2.500a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H57Z" fill="#ffd95a"/><rect x="18" y="5" width="9" height="4" rx="1.500" fill="#d9ad39"/><path d="M7 8v12M11 8v12" stroke="#fff" stroke-opacity=".25" stroke-width="1.500"/></svg>';
  escena.append(haz, titular, boton);

  function colocar() {
    const base = escena.getBoundingClientRect();
    const centro = elemento => { const c = elemento.getBoundingClientRect(); return [c.left - base.left + c.width / 2, c.top - base.top + c.height / 2, c.width]; };
    const letra = parseFloat(getComputedStyle(titular).fontSize);
    const lugar = hueco.getBoundingClientRect();
    const [xo, yo, ao] = centro(opaco);
    const [xc, yc, ac] = centro(claro);
    // A la derecha de las dos palabras, para que alumbre hacia ellas sin tapar el texto.
    const x = Math.min(Math.max(lugar.left - base.left + letra * 1.1, xo + ao * .52), base.width - letra * .5);
    const y = lugar.top - base.top + lugar.height * .6;
    const angulo = (a, b) => (Math.atan2(b - y, a - x) * 180 / Math.PI + 360) % 360;
    const largo = Math.max(Math.hypot(xc - x, yc - y) + ac * .62, Math.hypot(xo - x, yo - y) + ao * .8);
    for (const [clave, valor] of Object.entries({ x: `${x}px`, y: `${y}px`, desde: `${angulo(xo, yo)}deg`, hasta: `${angulo(xc - ac * .08, yc)}deg`, largo: `${largo}px`, corto: `${Math.hypot(xo - x, yo - y)}px` })) escena.style.setProperty(`--torch-${clave}`, valor);
  }

  let fin;
  function animar() {
    if (document.querySelector("dialog[open]")) return;
    colocar();
    escena.classList.remove("is-playing");
    void escena.offsetWidth;
    escena.classList.add("is-playing");
    clearTimeout(fin);
    fin = setTimeout(() => escena.classList.remove("is-playing"), 4000);
  }

  colocar();
  document.fonts?.ready.then(colocar);
  new ResizeObserver(colocar).observe(escena);
  boton.addEventListener("click", animar);
  // Empieza al cargar o, si está abierta la bienvenida, al cerrarla.
  setTimeout(animar, 900);
  document.addEventListener("close", animar, true);
});
