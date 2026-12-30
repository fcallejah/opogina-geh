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

// Dado, bombo y saquito son imágenes hechas en 3D (herramientas/3d): una lámina con todos los fotogramas, que se pinta en un lienzo.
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
  // Los primeros fotogramas se funden con la imagen que había, para que no dé un salto.
  const fundir = (imagen, n, previa, parte) => {
    pintar(imagen, n);
    if (parte >= 1) return;
    pincel.globalCompositeOperation = "destination-in";
    pincel.fillStyle = `rgb(0 0 0 / ${parte})`;
    pincel.fillRect(0, 0, ancho, alto);
    pincel.globalCompositeOperation = "lighter";
    pincel.globalAlpha = 1 - parte;
    pincel.drawImage(previa, 0, 0);
    pincel.globalAlpha = 1;
    pincel.globalCompositeOperation = "source-over";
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
    const previa = document.createElement("canvas");
    Object.assign(previa, { width: ancho, height: alto });
    previa.getContext("2d").drawImage(lienzo, 0, 0);
    await new Promise(listo => {
      let inicio, puesto = -1;
      requestAnimationFrame(function cuadro(ahora) {
        inicio ??= ahora;
        const n = Math.min(cuadros.length - 1, Math.floor((ahora - inicio) / 1000 * porSegundo));
        if (n !== puesto) fundir(...cuadros[puesto = n], previa, (ahora - inicio + 16) / 160);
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
  let cara = azar(6) + 1;
  cargar(lamina(cara));
  return async () => {
    await pasar([[lamina(cara), 0, 25]], 18);
    if (!sinMovimiento()) await esperar(250);
    cara = azar(6) + 1;
    cargar(lamina(cara));
  };
}

// Bombo: gira la jaula y cae en la copa una bola del color del bloque, con el número del primer tema.
function ponerBombo(hueco) {
  const clases = { "Geografía": "geografia", "Historia": "historia", "Historia del Arte": "arte", "Mundo actual": "actual" };
  const lamina = clase => `assets/sorteo/bombo-${clase}.webp`;
  const { cargar, pasar } = ponerPelicula(hueco, { ancho: 480, alto: 480, columnas: 8, reposo: "assets/sorteo/bombo.webp" });
  const cifra = document.createElement("span");
  cifra.className = "drum-number";
  hueco.append(cifra);
  cargar(lamina("giro"));
  return async numero => {
    cifra.textContent = "";
    const bloque = numero ? bloques.find(([, desde, hasta]) => numero >= desde && numero <= hasta)[0] : "Historia";
    const cae = await pasar([[lamina("giro"), 0, 65], [lamina(clases[bloque]), 0, 18]], 30);
    if (!cae) return;
    cifra.textContent = numero || "P"; // P: solo prácticas.
    if (!sinMovimiento()) await esperar(450);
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
