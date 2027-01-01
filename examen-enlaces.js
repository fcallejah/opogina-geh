// Los dos enlaces de cada examen: la copia en PDF de esta web y el documento de Google Drive, por si uno falla.
function enlacesExamen({ pdf, drive, reconstruccion }) {
  const hoja = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M6 3h8l5 5v13H6zM14 3v5h5M9.500 13h6M9.500 17h6"/></svg>';
  const nube = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M7 19a4.500 4.500 0 0 1-.6-8.960A6 6 0 0 1 18 10.500a4.300 4.300 0 0 1-.5 8.500z"/></svg>';
  return [
    pdf && [pdf, "pdf-link", hoja, reconstruccion ? "Ver PDF (reconstrucción)" : "Ver PDF"],
    drive && [drive, "drive-link", nube, "Ver en Google Drive"]
  ].filter(Boolean).map(([href, clase, icono, texto]) => {
    const enlace = document.createElement("a");
    enlace.href = href;
    enlace.className = clase;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    enlace.innerHTML = `${icono}<span>${texto}</span>`;
    return enlace;
  });
}

// La fuente original, con aviso si lo que se descarga es un archivo comprimido.
const textoFuente = url => /\.zip(\/|\?|$)/i.test(url) ? "Ver fuente original (zip)" : "Ver fuente original";
