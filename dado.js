// Dado 3D del banco: elige una práctica al azar entre todas.
(() => {
  const caja = document.querySelector("#dado");
  if (!caja) return;
  const boton = caja.querySelector(".dice");
  const texto = caja.querySelector(".dice-text");
  const aviso = caja.querySelector(".dice-status");
  const saltar = caja.querySelector("#dado-nuevas");
  // Giro que deja cada cara mirando al frente.
  const caras = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
  const puntos = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  const cubo = document.createElement("span");
  cubo.className = "dice-cube";
  for (const [cara, lugares] of Object.entries(puntos)) {
    const lado = document.createElement("span");
    lado.className = "dice-face";
    lado.dataset.cara = cara;
    for (let i = 1; i <= 9; i++) {
      const punto = document.createElement("i");
      if (lugares.includes(i)) punto.className = "on";
      lado.append(punto);
    }
    cubo.append(lado);
  }
  const salto = document.createElement("span");
  salto.className = "dice-jump";
  salto.setAttribute("aria-hidden", "true");
  salto.append(cubo);
  boton.prepend(salto);

  const azar = limite => {
    // Descarta los valores sobrantes para que todas tengan la misma probabilidad.
    const maximo = Math.floor(2 ** 32 / limite) * limite;
    const numero = new Uint32Array(1);
    do crypto.getRandomValues(numero); while (numero[0] >= maximo);
    return numero[0] % limite;
  };
  const clave = "opogina-geh:dado";
  let recientes = [];
  try { recientes = JSON.parse(sessionStorage.getItem(clave)) || []; } catch (error) { /* Sin almacenamiento, solo puede repetirse alguna. */ }

  function elegir() {
    const { hechas } = marcas.leer();
    const posibles = fichas.filter(ficha => !saltar.checked || !hechas.includes(ficha.id));
    if (!posibles.length) return null;
    const actual = new URLSearchParams(location.search).get("practica");
    let nuevas = posibles.filter(ficha => !recientes.includes(ficha.id) && ficha.id !== actual);
    if (!nuevas.length) { recientes = []; nuevas = posibles.filter(ficha => ficha.id !== actual); }
    return nuevas.length ? nuevas[azar(nuevas.length)] : posibles[0];
  }

  let vueltas = 0, rodando = false;
  function girar() {
    const [x, y] = caras[azar(6) + 1];
    vueltas += 2;
    cubo.style.transform = `rotateX(${vueltas * 360 + x - 16}deg) rotateY(${(vueltas + 1) * 360 + y - 24}deg)`;
    salto.classList.remove("is-rolling");
    void salto.offsetWidth;
    salto.classList.add("is-rolling");
  }

  async function tirar() {
    if (rodando) return;
    const ficha = elegir();
    if (!ficha) { aviso.textContent = "Ya has estudiado todas las prácticas del banco. Quita la casilla para repetir."; return; }
    rodando = true;
    boton.setAttribute("aria-disabled", "true");
    aviso.textContent = "";
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      girar();
      await new Promise(listo => setTimeout(listo, 1650));
    }
    recientes = [...recientes, ficha.id].slice(-40);
    try { sessionStorage.setItem(clave, JSON.stringify(recientes)); } catch (error) { /* No es imprescindible. */ }
    history.pushState(null, "", `banco.html?practica=${ficha.id}`);
    mostrarPractica(ficha);
    enPractica();
    aviso.textContent = `Ha salido: ${ficha.titulo}. ${ficha.disciplina}, ${ficha.lugar} ${ficha.examen.ano}.`;
    document.querySelector("h1").scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    boton.removeAttribute("aria-disabled");
    rodando = false;
  }

  function enPractica() {
    caja.classList.add("is-small");
    texto.textContent = "Tirar otra vez";
  }

  boton.addEventListener("click", tirar);
  // Al volver atrás se carga de nuevo la página de esa dirección.
  addEventListener("popstate", () => location.reload());
  if (new URLSearchParams(location.search).has("practica")) enPractica();
  if (location.hash === "#dado") { history.replaceState(null, "", location.pathname + location.search); setTimeout(tirar, 400); }
})();
