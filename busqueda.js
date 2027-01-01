// Piezas comunes de los dos buscadores: el de apuntes (apuntes/biblioteca.js) y el general (buscar.js).
window.busquedaTexto = (() => {
  const llano = texto => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  // Igual que llano, pero sin cambiar de longitud: así cada letra está en el mismo sitio que en el original.
  const plano = texto => [...texto].map(letra => { const base = llano(letra); return base.length === letra.length ? base : letra; }).join("");
  // «Alfonso X» no debe dar con «Alfonso XII»: los números romanos y las palabras cortas se buscan enteros; las demás, por el comienzo.
  const pieza = palabra => `${palabra}${palabra.length < 4 || /^[ivxlcdm]+$/.test(palabra) ? "(?![\\p{L}\\p{N}])" : ""}`;
  const patron = cuerpo => new RegExp(`(?<![\\p{L}\\p{N}])${cuerpo}`, "gu");
  const casos = (texto, buscado) => [...texto.matchAll(buscado)].map(caso => [caso.index, caso.index + caso[0].length]);

  // Devuelve la expresión completa y las palabras sueltas, o null si es demasiado corta.
  function preparar(consulta) {
    const palabras = plano(consulta).match(/[\p{L}\p{N}]+/gu) || [];
    if (palabras.join("").length < 3) return null;
    return {
      frase: patron(palabras.map(pieza).join("[^\\p{L}\\p{N}]+")),
      sueltas: palabras.filter(palabra => palabra.length > 2 || palabras.length === 1).map(palabra => patron(pieza(palabra)))
    };
  }
  const leer = direccion => fetch(direccion, { cache: "no-cache" }).then(respuesta => { if (!respuesta.ok) throw new Error(respuesta.status); return respuesta.json(); });
  const abrirTemas = temas => temas.map(([numero, titulo, partes]) => ({
    numero, titulo,
    parrafos: partes.flatMap(([ancla, apartado, textos]) => textos.map(texto => ({ ancla, apartado, texto, plano: plano(texto) })))
  }));

  // Temas que hablan de algo, del que más al que menos. Primero, la expresión completa; si no está en ninguno, párrafos con todas las palabras.
  function enTemas(indice, consulta) {
    const buscado = preparar(consulta);
    if (!buscado) return [];
    const mirar = acierto => indice.map(tema => {
      const aciertos = tema.parrafos.map(parrafo => ({ parrafo, marcas: acierto(parrafo.plano) })).filter(({ marcas }) => marcas.length);
      return { ...tema, aciertos, veces: aciertos.reduce((suma, { marcas }) => suma + marcas.length, 0) };
    }).filter(({ aciertos }) => aciertos.length);
    let temas = mirar(texto => casos(texto, buscado.frase));
    if (!temas.length && buscado.sueltas.length > 1) temas = mirar(texto => {
      const todas = buscado.sueltas.map(una => casos(texto, una));
      return todas.every(lista => lista.length) ? todas.map(lista => lista[0]).sort(([a], [b]) => a - b) : [];
    });
    return temas.sort((a, b) => b.veces - a.veces || a.numero - b.numero);
  }
  return { llano, plano, preparar, casos, leer, abrirTemas, enTemas };
})();
