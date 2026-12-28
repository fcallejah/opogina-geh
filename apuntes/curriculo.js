// Selector de normativa: completa «Aplicación en el aula y normativa» con el currículo de cada comunidad.
(() => {
  const clave = "opogina-geh:comunidad";
  const lugares = {
    "ES-AS": "el Principado de Asturias", "ES-IB": "las Illes Balears", "ES-VC": "la Comunitat Valenciana",
    "ES-MD": "la Comunidad de Madrid", "ES-MC": "la Región de Murcia", "ES-NC": "Navarra", "ES-PV": "el País Vasco"
  };
  const etapas = [["eso", "ESO", "Real Decreto 217/2022"], ["bach", "Bachillerato", "Real Decreto 243/2022"]];
  const seccion = document.querySelector("#aplicacion");
  if (!seccion) return;

  function crear(etiqueta, clase, contenido) {
    const elemento = document.createElement(etiqueta);
    if (clase) elemento.className = clase;
    if (contenido) elemento.textContent = contenido;
    return elemento;
  }

  function enlazar(norma) {
    if (!norma.url) return document.createTextNode(norma.norma);
    const enlace = crear("a", "", norma.norma);
    enlace.href = norma.url;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    return enlace;
  }

  const breve = norma => /^Orden de /.test(norma) ? norma : norma.split(",")[0].replace("n.º ", "");
  const conArticulo = norma => `${/^Orden/.test(norma) ? "la" : "el"} ${breve(norma)}`;
  const nombre = codigo => territorios.find(([id]) => id === codigo)[1];
  const lugar = codigo => lugares[codigo] || nombre(codigo);

  // Reserva un hueco tras la primera mención de cada real decreto en el texto del tema.
  const huecos = [];
  for (const [etapa, , decreto] of etapas) {
    const recorrido = document.createTreeWalker(seccion, NodeFilter.SHOW_TEXT);
    while (recorrido.nextNode()) {
      const nodo = recorrido.currentNode;
      const posicion = nodo.data.indexOf(decreto);
      if (posicion < 0) continue;
      const resto = nodo.splitText(posicion + decreto.length);
      const hueco = crear("span", "law-inline");
      resto.before(hueco);
      huecos.push({ etapa, hueco, coma: /^\s+\S/.test(resto.data) });
      break;
    }
  }

  const caja = crear("div", "law-box");
  const titulo = crear("p", "law-title", "Adapta la normativa a tu comunidad");
  titulo.id = "law-title";
  const botones = crear("div", "law-options");
  botones.setAttribute("role", "group");
  botones.setAttribute("aria-labelledby", "law-title");
  const detalle = crear("div", "law-detail");
  detalle.setAttribute("aria-live", "polite");
  for (const [codigo, texto] of [["", "Solo estatal"], ...territorios]) {
    const boton = crear("button", "", texto);
    boton.type = "button";
    boton.dataset.codigo = codigo;
    boton.addEventListener("click", () => {
      mostrar(codigo);
      try { localStorage.setItem(clave, codigo); } catch (error) { console.warn("No se ha podido guardar la comunidad:", error); }
    });
    botones.append(boton);
  }
  caja.append(titulo, crear("p", "law-note", "Tu elección se recuerda en los 72 temas y cambia también el audiolibro."), botones, detalle);
  seccion.querySelector("h2").after(caja);

  function mostrar(codigo) {
    const datos = curriculos[codigo];
    for (const boton of botones.children) boton.setAttribute("aria-pressed", String(boton.dataset.codigo === codigo));
    for (const { etapa, hueco, coma } of huecos) {
      if (!datos) { hueco.textContent = ""; continue; }
      const { norma, desarrollo } = datos[etapa];
      hueco.textContent = `, concretado en ${lugar(codigo)} por ${conArticulo(norma)}${desarrollo ? ` y ${conArticulo(desarrollo.norma)}` : ""}${coma ? "," : ""}`;
    }
    detalle.replaceChildren();
    if (!datos) {
      detalle.append(crear("p", "", "Elige tu comunidad y el texto citará también su currículo."));
      return;
    }
    const lista = crear("ul"), ley = crear("li");
    ley.append(crear("strong", "", "Ley: "), "Ley Orgánica 2/2006, de Educación, modificada por la Ley Orgánica 3/2020 (LOMLOE)");
    lista.append(ley);
    for (const [etapa, texto, decreto] of etapas) {
      const { boletin, desarrollo, modificada, aviso, ...norma } = datos[etapa];
      const linea = crear("li");
      linea.append(crear("strong", "", `${texto}: `), `${decreto} y `, enlazar(norma), boletin ? ` (${boletin})` : "");
      if (desarrollo) linea.append(", desarrollado por la ", enlazar(desarrollo));
      if (modificada?.length) linea.append(crear("span", "law-changes", `. Modificado por: ${modificada.join("; ")}.`));
      if (aviso) linea.append(crear("span", "law-changes", ` ${aviso}`));
      lista.append(linea);
    }
    detalle.append(crear("p", "law-place", nombre(codigo)), lista,
      crear("p", "law-note", `Normativa consultada el ${curriculosRevisados}. Comprueba si ha cambiado antes del examen.`));
  }

  let inicial = "";
  try { inicial = localStorage.getItem(clave) || ""; } catch (error) { console.warn("No se ha podido leer la comunidad guardada:", error); }
  mostrar(Object.hasOwn(curriculos, inicial) ? inicial : "");
})();
