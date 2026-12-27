// Azar y animaciones del simulacro de examen (simulacro.js): dado, bombo y saquito.
// Cada función recibe el hueco donde se dibuja y devuelve la que pone en marcha la animación.
const azar = limite => {
  // Descarta los valores sobrantes para que todas las opciones tengan la misma probabilidad.
  const maximo = Math.floor(2 ** 32 / limite) * limite;
  const numero = new Uint32Array(1);
  do crypto.getRandomValues(numero); while (numero[0] >= maximo);
  return numero[0] % limite;
};
const sinMovimiento = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const esperar = ms => new Promise(listo => setTimeout(listo, ms));

// Dado y saquito son imágenes hechas en 3D (herramientas/3d): una lámina con todos los fotogramas, que se pinta en un lienzo.
function ponerPelicula(hueco, { ancho, alto, columnas, reposo }) {
  const lienzo = document.createElement("canvas");
  Object.assign(lienzo, { width: ancho, height: alto });
  hueco.append(lienzo);
  const pincel = lienzo.getContext("2d");
  const laminas = {};
  const cargar = direccion => laminas[direccion] ??= new Promise(listo => {
    const imagen = new Image();
    imagen.onload = () => listo(imagen);
    imagen.onerror = () => { delete laminas[direccion]; listo(null); }; // Sin imagen, el sorteo sigue igual.
    imagen.src = direccion;
  });
  const pintar = (imagen, n = 0) => {
    pincel.clearRect(0, 0, ancho, alto);
    pincel.drawImage(imagen, n % columnas * ancho, Math.floor(n / columnas) * alto, ancho, alto, 0, 0, ancho, alto);
  };
  let usado = false;
  cargar(reposo).then(imagen => { if (imagen && !usado) pintar(imagen); });
  // tramos: [lámina, primer fotograma, último]. La última posición se queda a la vista.
  async function pasar(tramos, porSegundo) {
    const lista = await Promise.all(tramos.map(async ([direccion, desde, hasta]) => [await Promise.race([cargar(direccion), esperar(6000)]), desde, hasta]));
    if (lista.some(([imagen]) => !imagen)) return false;
    usado = true;
    const cuadros = lista.flatMap(([imagen, desde, hasta]) => Array.from({ length: hasta - desde + 1 }, (_, i) => [imagen, desde + i]));
    if (sinMovimiento()) { pintar(...cuadros.at(-1)); return true; }
    await new Promise(listo => {
      let inicio, puesto = -1;
      requestAnimationFrame(function cuadro(ahora) {
        inicio ??= ahora;
        const n = Math.min(cuadros.length - 1, Math.floor((ahora - inicio) / 1000 * porSegundo));
        if (n !== puesto) pintar(...cuadros[puesto = n]);
        if (n < cuadros.length - 1) requestAnimationFrame(cuadro);
        else listo();
      });
    });
    return true;
  }
  return { cargar, pasar };
}

function ponerDado(hueco) {
  const lamina = cara => `assets/sorteo/dado-${cara}.webp`;
  const { cargar, pasar } = ponerPelicula(hueco, { ancho: 440, alto: 440, columnas: 6, reposo: "assets/sorteo/dado.webp" });
  // Prepara la tirada siguiente para que ruede en cuanto se pulse.
  const caras = [1, 2]; // Láminas que hay en assets/sorteo.
  const otraCara = () => caras[azar(caras.length)];
  let cara = otraCara();
  cargar(lamina(cara));
  return async () => {
    await pasar([[lamina(cara), 0, 25]], 18);
    if (!sinMovimiento()) await esperar(250);
    cara = otraCara();
    cargar(lamina(cara));
  };
}

const coloresBloque = { "Geografía": "#7ebf63", "Historia": "#e2b64e", "Historia del Arte": "#df7f97", "Mundo actual": "#5b9ad6" };
const bloqueDe = numero => bloques.find(([, desde, hasta]) => numero >= desde && numero <= hasta)[0];

// Bombo de cristal: las bolas chocan entre sí y contra la pared mientras gira.
function ponerBombo(hueco) {
  const CX = 84, CY = 70, R = 58, r = 9.5;
  const numeros = Array.from({ length: 14 }, (_, i) => 1 + (i * 5 + azar(4)) % 72);
  const bola = (numero, clase = "") => `<g class="${clase}"><circle r="${r}" fill="${coloresBloque[bloqueDe(numero)]}"/><circle r="${r}" fill="url(#brillo-bola)"/><circle r="5.6" fill="#fff"/><text y="2.7" text-anchor="middle" font-size="7.5" font-weight="700" fill="#15231f">${numero}</text></g>`;
  hueco.innerHTML = `<svg class="drum" viewBox="0 0 176 172">
    <defs>
      <radialGradient id="brillo-bola" cx=".32" cy=".26" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-opacity=".42"/></radialGradient>
      <radialGradient id="cristal" cx=".35" cy=".28" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".55" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#cfe8ff" stop-opacity=".3"/></radialGradient>
      <linearGradient id="laton" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".5" stop-color="#d9a93c"/><stop offset="1" stop-color="#8d641a"/></linearGradient>
    </defs>
    <ellipse cx="${CX}" cy="164" rx="64" ry="6" fill="#0007"/>
    <path d="M${CX - 62} ${CY}v64l-10 24h16l9-22V${CY}Z M${CX + 62} ${CY}v64l10 24h-16l-9-22V${CY}Z" fill="url(#laton)"/>
    <rect x="${CX - 60}" y="146" width="120" height="7" rx="3" fill="url(#laton)"/>
    <circle cx="${CX}" cy="${CY}" r="${R}" fill="#0b2420" fill-opacity=".45"/>
    <g class="drum-balls">${numeros.map(numero => bola(numero)).join("")}</g>
    <circle cx="${CX}" cy="${CY}" r="${R}" fill="url(#cristal)"/>
    <g fill="none" stroke="#f3dc9a" stroke-width="1.6" stroke-opacity=".85"><circle cx="${CX}" cy="${CY}" r="${R}" stroke-width="3.4" stroke="url(#laton)"/>${'<ellipse class="drum-rib" />'.repeat(4)}<path d="M${CX - R} ${CY}h${2 * R}" stroke-opacity=".35"/></g>
    <path d="M${CX - 12} ${CY + R - 2}h24l-4 11h-16Z" fill="url(#laton)"/>
    <g class="drum-crank"><path stroke="url(#laton)" stroke-width="5" stroke-linecap="round" fill="none"/><circle r="6" fill="#a33b22"/></g>
    <circle cx="${CX + R + 5}" cy="${CY}" r="6" fill="url(#laton)"/>
    <g class="drum-out" visibility="hidden"></g>
  </svg>`;
  const svg = hueco.firstElementChild;
  const nodos = [...svg.querySelectorAll(".drum-balls > g")];
  const costillas = [...svg.querySelectorAll(".drum-rib")];
  const manivela = svg.querySelector(".drum-crank");
  const salida = svg.querySelector(".drum-out");
  const bolas = nodos.map((_, i) => ({ x: (i % 5 - 2) * 18, y: 20 - Math.floor(i / 5) * 19, vx: 0, vy: 0, a: i * 40 }));
  let giro = .5;

  function paso(fuerza) {
    for (const b of bolas) {
      b.vy += .32;
      // El giro arrastra las bolas en círculo y las lanza hacia arriba.
      b.vx += (-b.y * .006 + (Math.random() - .5) * 1.5) * fuerza;
      b.vy += (b.x * .006 + (Math.random() - .62) * 1.5) * fuerza;
      const roce = Math.hypot(b.vx, b.vy) > 5 ? .93 : .985;
      b.vx *= roce; b.vy *= roce;
      b.x += b.vx; b.y += b.vy;
      b.a += b.vx * 5;
    }
    for (let vez = 0; vez < 3; vez++) {
      for (let i = 0; i < bolas.length; i++) for (let j = i + 1; j < bolas.length; j++) {
        const p = bolas[i], q = bolas[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || .01;
        if (d >= 2 * r) continue;
        const nx = dx / d, ny = dy / d, solape = (2 * r - d) / 2;
        p.x -= nx * solape; p.y -= ny * solape; q.x += nx * solape; q.y += ny * solape;
        const choque = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
        if (choque < 0) { p.vx += choque * nx * .85; p.vy += choque * ny * .85; q.vx -= choque * nx * .85; q.vy -= choque * ny * .85; }
      }
      for (const b of bolas) {
        const d = Math.hypot(b.x, b.y), tope = R - r - 2;
        if (d <= tope) continue;
        const nx = b.x / d, ny = b.y / d, v = b.vx * nx + b.vy * ny;
        b.x = nx * tope; b.y = ny * tope;
        if (v > 0) { b.vx -= 1.55 * v * nx; b.vy -= 1.55 * v * ny; }
      }
    }
  }
  function dibujar() {
    bolas.forEach((b, i) => nodos[i].setAttribute("transform", `translate(${(CX + b.x).toFixed(1)} ${(CY + b.y).toFixed(1)}) rotate(${b.a.toFixed(0)})`));
    costillas.forEach((costilla, i) => {
      for (const [clave, valor] of Object.entries({ cx: CX, cy: CY, rx: R, ry: Math.abs(R * Math.cos(giro + i * Math.PI / 4)).toFixed(1) })) costilla.setAttribute(clave, valor);
    });
    const my = CY + 24 * Math.sin(giro);
    const mx = CX + R + 14;
    manivela.firstChild.setAttribute("d", `M${CX + R + 5} ${CY}H${mx}V${my.toFixed(1)}h8`);
    manivela.lastChild.setAttribute("transform", `translate(${mx + 11} ${my.toFixed(1)})`);
  }
  for (let i = 0; i < 500; i++) paso(0);
  dibujar();

  return async numero => {
    salida.setAttribute("visibility", "hidden");
    if (sinMovimiento()) return;
    await new Promise(listo => {
      let inicio, anterior, resto = 0;
      requestAnimationFrame(function cuadro(ahora) {
        inicio ??= anterior = ahora;
        const t = (ahora - inicio) / 1000;
        const fuerza = t < .3 ? t / .3 : t < 1.7 ? 1 : Math.max(0, 1 - (t - 1.7) / .5);
        resto += Math.min(60, ahora - anterior);
        anterior = ahora;
        // Pasos fijos: va igual de rápido en pantallas de 60 y de 120 Hz.
        while (resto >= 16) { paso(fuerza); giro += .19 * fuerza; resto -= 16; }
        dibujar();
        if (t > 2.3) listo(); // La bola sale mientras las demás terminan de caer.
        if (t < 4) requestAnimationFrame(cuadro);
      });
    });
    salida.innerHTML = `<g class="drum-ball">${numero ? bola(numero) : bola(1).replace(">1<", ">P<")}</g>`; // P: solo prácticas.
    salida.setAttribute("transform", `translate(${CX} 0)`);
    salida.setAttribute("visibility", "visible");
    await esperar(650);
  };
}

// Saquito: la mano entra, rebusca y saca un papel, donde aparece el número del primer tema.
function ponerSaco(hueco) {
  const [una, otra] = ["assets/sorteo/saco-1.webp", "assets/sorteo/saco-2.webp"];
  const { cargar, pasar } = ponerPelicula(hueco, { ancho: 480, alto: 540, columnas: 6, reposo: "assets/sorteo/saco.webp" });
  const papel = document.createElement("span");
  papel.className = "bag-number";
  hueco.append(papel);
  cargar(una);
  cargar(otra);
  let conPapel = false;
  return async numero => {
    papel.textContent = "";
    // Si la mano sigue ahí con el papel anterior, primero se lo lleva.
    const vuelta = conPapel && !sinMovimiento() ? [[otra, 21, 26]] : [];
    conPapel = await pasar([...vuelta, [una, 1, 29], [otra, 0, 20]], 20);
    if (!conPapel) return;
    papel.textContent = numero || "3";
    papel.classList.toggle("is-many", !numero);
    if (!sinMovimiento()) await esperar(450);
  };
}
