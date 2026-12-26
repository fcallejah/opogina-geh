// Dado 3D y azar del simulacro de examen (simulacro.js).
const azar = limite => {
  // Descarta los valores sobrantes para que todas las opciones tengan la misma probabilidad.
  const maximo = Math.floor(2 ** 32 / limite) * limite;
  const numero = new Uint32Array(1);
  do crypto.getRandomValues(numero); while (numero[0] >= maximo);
  return numero[0] % limite;
};
const sinMovimiento = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Pone un dado dentro del botón y devuelve la función que lo hace rodar.
function ponerDado(boton) {
  // Giro que deja cada cara al frente. La inclinación de la vista va aparte y no cambia, así que siempre cae plano.
  const caras = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
  const puntos = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  const crear = clase => { const elemento = document.createElement("span"); elemento.className = clase; return elemento; };
  const cubo = crear("dice-cube");
  for (const [cara, lugares] of Object.entries(puntos)) {
    const lado = crear("dice-face");
    lado.dataset.cara = cara;
    for (let i = 1; i <= 9; i++) {
      const punto = document.createElement("i");
      if (lugares.includes(i)) punto.className = "on";
      lado.append(punto);
    }
    cubo.append(lado);
  }
  const salto = crear("dice-jump");
  salto.setAttribute("aria-hidden", "true");
  const vista = crear("dice-view");
  vista.append(cubo);
  salto.append(vista);
  boton.prepend(salto);

  let vueltas = 0;
  return async () => {
    if (sinMovimiento()) return;
    const [x, y] = caras[azar(6) + 1];
    vueltas += 2;
    cubo.style.transform = `rotateX(${vueltas * 360 + x}deg) rotateY(${(vueltas + 1) * 360 + y}deg)`;
    salto.classList.remove("is-rolling");
    void salto.offsetWidth;
    salto.classList.add("is-rolling");
    await new Promise(listo => setTimeout(listo, 1650));
    salto.classList.remove("is-rolling");
  };
}
