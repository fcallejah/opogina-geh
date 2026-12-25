for (const hueco of document.querySelectorAll("[data-disciplina]")) {
  const total = practicas.filter(item => item.disciplina === hueco.dataset.disciplina).length;
  hueco.textContent = `${total} ${total === 1 ? "práctica" : "prácticas"}`;
}
