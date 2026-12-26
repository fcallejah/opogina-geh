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

function ponerDado(hueco) {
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
  const vista = crear("dice-view");
  vista.append(cubo);
  salto.append(vista);
  hueco.append(salto);

  let vueltas = 0;
  return async () => {
    if (sinMovimiento()) return;
    const [x, y] = caras[azar(6) + 1];
    vueltas += 2;
    cubo.style.transform = `rotateX(${vueltas * 360 + x}deg) rotateY(${(vueltas + 1) * 360 + y}deg)`;
    salto.classList.remove("is-rolling");
    void salto.offsetWidth;
    salto.classList.add("is-rolling");
    await esperar(1650);
    salto.classList.remove("is-rolling");
  };
}

// Tres dados, uno por disciplina: Geografía, Historia e Historia del Arte.
function ponerDados(hueco) {
  const rodar = ["Geografía", "Historia", "Historia del Arte"].map(disciplina => {
    const sitio = document.createElement("span");
    sitio.className = "dice-place";
    sitio.dataset.disciplina = disciplina;
    hueco.append(sitio);
    return ponerDado(sitio);
  });
  return () => Promise.all(rodar.map(async (tirar, i) => {
    if (!sinMovimiento()) await esperar(i * 140);
    return tirar();
  }));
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
    salida.innerHTML = `<g class="drum-ball">${bola(numero)}</g>`;
    salida.setAttribute("transform", `translate(${CX} 0)`);
    salida.setAttribute("visibility", "visible");
    await esperar(650);
  };
}

// Saquito de tela: una mano entra, rebusca y saca un papel doblado.
function ponerSaco(hueco) {
  hueco.innerHTML = `<svg class="bag" viewBox="0 0 176 172">
    <defs>
      <linearGradient id="tela" x2="1"><stop offset="0" stop-color="#8c6236"/><stop offset=".3" stop-color="#cda06a"/><stop offset=".55" stop-color="#ddb581"/><stop offset="1" stop-color="#835a30"/></linearGradient>
      <linearGradient id="piel" x2="1"><stop offset="0" stop-color="#c98f68"/><stop offset=".45" stop-color="#e9b68e"/><stop offset="1" stop-color="#bd8059"/></linearGradient>
      <linearGradient id="manga" x2="1"><stop offset="0" stop-color="#23466b"/><stop offset=".45" stop-color="#4c7eb0"/><stop offset="1" stop-color="#1c3a5a"/></linearGradient>
      <pattern id="trama" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0h5M0 0v5" stroke="#4d300f" stroke-opacity=".22" stroke-width="1"/></pattern>
    </defs>
    <ellipse cx="88" cy="163" rx="66" ry="7" fill="#0007"/>
    <g class="bag-body">
      <ellipse cx="88" cy="74" rx="43" ry="12" fill="#2f1c0b"/>
      <path d="M45 74c0-9 9-16 14-13s8-5 14-3 9-5 15-3 10-1 15 2 9-1 14 3 14 4 14 14c-9-9-26-12-43-12s-34 3-43 12Z" fill="#a97c48"/>
    </g>
    <g class="bag-hand"><g transform="translate(88 0)">
      <path d="M-17-190h34v116h-34Z" fill="url(#manga)"/><rect x="-20" y="-84" width="40" height="13" rx="4" fill="#f4f1e8"/>
      <path d="M-13-72h26l4 26h-34Z" fill="url(#piel)"/>
      <path d="M15-50c9 3 13 11 11 20l-4 14c-1 5-9 4-9-1l1-13Z" fill="url(#piel)" stroke="#a56b45" stroke-width=".8"/>
      <g class="bag-paper"><path d="M-21-13h42l3 40h-48Z" fill="#fffaf0"/><path d="M-22.5 7h45l1.5 20h-48Z" fill="#e9dfc9"/><path d="M-22.5 7h45" stroke="#c9b998"/><text y="23" text-anchor="middle" font-size="14" font-weight="700" fill="#a33b22">?</text></g>
      <path d="M-20-50q20-7 38 0l1 24q-20 9-39 0Z" fill="url(#piel)"/>
      <g fill="url(#piel)" stroke="#a56b45" stroke-width=".8"><rect x="-20" y="-32" width="10" height="26" rx="5"/><rect x="-10" y="-32" width="10" height="31" rx="5"/><rect x="0" y="-32" width="10" height="29" rx="5"/><rect x="10" y="-32" width="9" height="23" rx="4.5"/></g>
      <g fill="#f7d9c3"><rect x="-17.5" y="-12" width="5" height="4.5" rx="2"/><rect x="-7.5" y="-7" width="5" height="4.5" rx="2"/><rect x="2.5" y="-9" width="5" height="4.5" rx="2"/><rect x="12.3" y="-14.5" width="4.5" height="4" rx="2"/></g>
    </g></g>
    <g class="bag-body">
      <path id="saco-frente" d="M45 74c10 10 27 13 43 13s33-3 43-13c0 9-4 14-5 20 16 20 28 45 18 61-9 13-103 13-112 0-10-16 2-41 18-61-1-6-5-11-5-20Z" fill="url(#tela)"/>
      <path d="M45 74c10 10 27 13 43 13s33-3 43-13c0 9-4 14-5 20 16 20 28 45 18 61-9 13-103 13-112 0-10-16 2-41 18-61-1-6-5-11-5-20Z" fill="url(#trama)"/>
      <path d="M62 104c-5 18-9 32-8 50M88 106c1 18 0 32 0 52M114 104c5 18 9 32 8 50" fill="none" stroke="#6b451d" stroke-opacity=".4" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M49 94q39 15 78 0" fill="none" stroke="#f1e2bf" stroke-width="4.5" stroke-linecap="round"/><path d="M112 98c10 3 13 12 9 22M112 98c3 8 0 17-6 22" fill="none" stroke="#f1e2bf" stroke-width="3" stroke-linecap="round"/><circle cx="112" cy="99" r="4.5" fill="#f1e2bf"/>
    </g>
  </svg>`;
  const svg = hueco.firstElementChild;
  return async () => {
    if (sinMovimiento()) return;
    svg.classList.remove("is-picking");
    void svg.getBoundingClientRect();
    svg.classList.add("is-picking");
    await esperar(2500);
  };
}
