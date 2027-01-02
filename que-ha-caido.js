// «Qué ha caído»: filtro por disciplina. La página completa viene ya escrita (herramientas/repetidas.py).
(() => {
  const caja = document.querySelector(".caido-filtro");
  const botones = [...caja.querySelectorAll("button")];
  const piezas = [...document.querySelectorAll("[data-disciplina]")];
  const elegir = cual => {
    for (const boton of botones) boton.setAttribute("aria-pressed", String(boton.dataset.filtro === cual));
    for (const pieza of piezas) pieza.hidden = Boolean(cual) && pieza.dataset.disciplina !== cual;
  };
  for (const boton of botones) boton.addEventListener("click", () => {
    elegir(boton.dataset.filtro);
    history.replaceState(null, "", boton.dataset.filtro ? `?disciplina=${boton.dataset.filtro}` : location.pathname);
  });
  caja.hidden = false;
  const pedida = new URLSearchParams(location.search).get("disciplina");
  if (botones.some(boton => boton.dataset.filtro === pedida)) elegir(pedida);
})();
