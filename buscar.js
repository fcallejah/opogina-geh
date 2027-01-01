// Buscador de toda la web: páginas, temas, exámenes y prácticas. Lo abre la lupa de la cabecera (ver apariencia.js), y solo entonces se descarga.
window.abrirBuscador = (() => {
  const raiz = new URL(".", document.currentScript.src);
  const ruta = direccion => new URL(direccion, raiz).href;
  const estilo = document.createElement("link");
  estilo.rel = "stylesheet";
  estilo.href = ruta("buscar.css");
  document.head.append(estilo);

  const dialogo = document.createElement("dialog");
  dialogo.className = "buscador";
  dialogo.setAttribute("aria-label", "Buscar en la web");
  dialogo.innerHTML = `
    <div class="buscador-caja"><input type="search" aria-label="Qué buscas" placeholder="Un nombre, un tema, Galicia 2024…" autocomplete="off" enterkeyhint="search">
      <button type="button" class="buscador-cerrar" aria-label="Cerrar el buscador">×</button></div>
    <p class="buscador-estado" role="status"></p>
    <div class="buscador-lista"></div>`;
  document.body.append(dialogo);
  const campo = dialogo.querySelector("input"), estado = dialogo.querySelector(".buscador-estado"), lista = dialogo.querySelector(".buscador-lista");

  const piezas = window.busquedaTexto ? Promise.resolve() : new Promise((listo, fallo) => {
    const guion = document.createElement("script");
    Object.assign(guion, { src: ruta("busqueda.js"), onload: listo, onerror: fallo });
    document.head.append(guion);
  });
  let general, temas;
  piezas.then(() => {
    const { leer, plano, abrirTemas } = busquedaTexto;
    leer(ruta("buscador.json")).then(datos => {
      const con = (fila, ...campos) => ({ fila, titulo: plano(campos[0]), todo: plano(campos.join(" · ")) });
      general = {
        paginas: datos.paginas.map(fila => con(fila, fila[2] ? `${fila[2]} ${fila[0]}` : fila[0], fila[3])),
        examenes: datos.examenes.map(fila => con(fila, fila[0], fila[2])),
        practicas: datos.practicas.map(fila => con(fila, fila[1], fila[2], fila[3]))
      };
      pintar();
    }).catch(() => { estado.textContent = "No se ha podido cargar el buscador. Prueba otra vez."; });
    leer(ruta("apuntes/indice.json")).then(datos => { temas = abrirTemas(datos); pintar(); }).catch(() => { temas = []; pintar(); });
  }).catch(() => { estado.textContent = "No se ha podido cargar el buscador. Prueba otra vez."; });

  function crearFila(direccion, titulo, detalle, resto) {
    const fila = document.createElement("a");
    fila.href = ruta(direccion);
    const nombre = document.createElement("strong");
    nombre.textContent = titulo;
    fila.append(nombre);
    if (detalle) {
      const pie = document.createElement("span");
      pie.textContent = detalle;
      fila.append(pie);
    }
    if (resto) fila.append(resto);
    fila.addEventListener("click", () => dialogo.close()); // El enlace puede llevar a otro punto de esta misma página.
    return fila;
  }
  function crearGrupo(titulo, filas, total, todos) {
    if (!filas.length) return "";
    const grupo = document.createElement("section");
    const nombre = document.createElement("h2");
    nombre.textContent = titulo;
    grupo.append(nombre, ...filas);
    if (total > filas.length) {
      const mas = document.createElement("a");
      mas.className = "buscador-todos";
      mas.href = ruta(todos);
      mas.textContent = `Ver los ${total} →`;
      grupo.append(mas);
    }
    return grupo;
  }

  function pintar() {
    const consulta = campo.value.trim();
    lista.replaceChildren();
    if (!consulta) { estado.textContent = "Busca en los temas, los exámenes, las prácticas y las guías."; return; }
    if (!general) { estado.textContent = "Cargando…"; return; }
    const numero = /^(?:tema\s*)?(\d{1,2})$/i.exec(consulta)?.[1];
    const buscado = numero ? null : busquedaTexto.preparar(consulta); // «tema 15» lleva al tema 15 y nada más.
    if (!buscado && !numero) { estado.textContent = "Escribe al menos tres letras."; return; }
    const tiene = (texto, patron) => { patron.lastIndex = 0; return patron.test(texto); };
    // Vale si están todas las palabras; antes van los títulos y la expresión completa.
    const nota = ({ titulo, todo }) => !buscado || !buscado.sueltas.every(una => tiene(todo, una)) ? 0
      : tiene(titulo, buscado.frase) ? 4 : buscado.sueltas.every(una => tiene(titulo, una)) ? 3 : tiene(todo, buscado.frase) ? 2 : 1;
    const ordenar = lugar => general[lugar].map(dato => [nota(dato), dato]).filter(([n]) => n).sort(([a], [b]) => b - a).map(([, dato]) => dato.fila);

    // De cada página, su mejor apartado, para que no se repita.
    const vistas = new Set();
    const paginas = ordenar("paginas").filter(([, direccion]) => { const una = direccion.split("#")[0]; return !vistas.has(una) && vistas.add(una); });
    const examenes = ordenar("examenes"), practicas = ordenar("practicas");
    const dentro = temas && buscado ? busquedaTexto.enTemas(temas, consulta) : [];
    const porTitulo = (temas || []).filter(tema => numero ? tema.numero === Number(numero) : buscado.sueltas.every(una => tiene(busquedaTexto.plano(tema.titulo), una)));
    const todos = [...porTitulo, ...dentro.filter(tema => !porTitulo.some(otro => otro.numero === tema.numero))];
    const veces = tema => dentro.find(otro => otro.numero === tema.numero)?.veces;
    const palabras = encodeURIComponent(consulta);
    lista.append(
      crearGrupo("Páginas", paginas.slice(0, 4).map(([titulo, direccion, apartado]) => crearFila(direccion, titulo, apartado)), 0),
      crearGrupo("Temas", todos.slice(0, 6).map(tema => {
        const cuantas = veces(tema), caso = dentro.find(otro => otro.numero === tema.numero)?.aciertos[0];
        let trozo;
        if (caso && !porTitulo.includes(tema)) {
          const [desde, hasta] = caso.marcas[0], { texto } = caso.parrafo;
          const inicio = desde > 50 ? texto.indexOf(" ", desde - 50) + 1 : 0, marca = document.createElement("mark");
          marca.textContent = texto.slice(desde, hasta);
          trozo = document.createElement("small");
          trozo.append(inicio ? "… " : "", texto.slice(inicio, desde), marca, `${texto.slice(hasta, hasta + 70).replace(/\s\S*$/, "")} …`);
        }
        return crearFila(`apuntes/tema-${tema.numero}.html${trozo ? `#${caso.parrafo.ancla}:~:text=${encodeURIComponent(caso.parrafo.texto.slice(...caso.marcas[0])).replace(/-/g, "%2D")}` : ""}`,
          `Tema ${tema.numero}. ${tema.titulo}`, cuantas ? `Aparece ${cuantas === 1 ? "1 vez" : `${cuantas} veces`}` : "", trozo);
      }), todos.length, `apuntes/?buscar=${palabras}`),
      crearGrupo("Exámenes", examenes.slice(0, 4).map(([titulo, direccion]) => crearFila(direccion, titulo)), 0),
      crearGrupo("Prácticas", practicas.slice(0, 5).map(([id, titulo, examen]) => crearFila(`compartir/${id}.html`, titulo, examen)), practicas.length, `banco.html?buscar=${palabras}`)
    );
    const cuantos = paginas.length + todos.length + examenes.length + practicas.length;
    estado.textContent = !temas ? "Buscando también dentro de los temas…" : cuantos ? `${cuantos} ${cuantos === 1 ? "resultado" : "resultados"}` : "No hay nada con esas palabras. Prueba con menos o con otras.";
  }

  let reloj;
  campo.addEventListener("input", () => { clearTimeout(reloj); reloj = setTimeout(pintar, 120); });
  campo.addEventListener("keydown", evento => {
    if (evento.key !== "Enter") return;
    clearTimeout(reloj);
    pintar();
    lista.querySelector("a")?.focus();
  });
  dialogo.querySelector(".buscador-cerrar").addEventListener("click", () => dialogo.close());
  dialogo.addEventListener("click", evento => { if (evento.target === dialogo) dialogo.close(); });
  pintar();
  return () => {
    if (dialogo.open) return;
    dialogo.showModal();
    campo.focus();
    campo.select();
  };
})();
