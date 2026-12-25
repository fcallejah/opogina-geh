// These fictional records demonstrate the shape of the catalog, not real exams.
const examples = [
  {
    community: "Andalucía",
    year: "2020",
    call: "Convocatoria de ejemplo",
    exercise: "Mapa topográfico",
    source: "Fuente de ejemplo, no verificada",
    block: "Geografía",
    topic: "Relación con un tema de geografía pendiente de revisión"
  },
  {
    community: "Comunidad de Madrid",
    year: "2018",
    call: "Convocatoria de ejemplo",
    exercise: "Comentario de texto",
    source: "Fuente de ejemplo, no verificada",
    block: "Historia",
    topic: "Relación con un tema de historia pendiente de revisión"
  },
  {
    community: "Galicia",
    year: "2022",
    call: "Convocatoria de ejemplo",
    exercise: "Comentario de obra",
    source: "Fuente de ejemplo, no verificada",
    block: "Arte",
    topic: "Relación con un tema de arte pendiente de revisión"
  }
];

const form = document.querySelector("#filters");
const query = document.querySelector("#query");
const community = document.querySelector("#community");
const block = document.querySelector("#block");
const list = document.querySelector("#resource-list");
const count = document.querySelector("#results-count");

for (const name of [...new Set(examples.map(item => item.community))].sort((a, b) => a.localeCompare(b, "es"))) {
  const option = document.createElement("option");
  option.value = name;
  option.textContent = name;
  community.append(option);
}

function normalize(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function addField(container, label, value) {
  const field = document.createElement("div");
  const title = document.createElement("dt");
  const text = document.createElement("dd");
  title.textContent = label;
  text.textContent = value;
  field.append(title, text);
  container.append(field);
}

function render() {
  const term = normalize(query.value.trim());
  const results = examples.filter(item =>
    (!community.value || item.community === community.value) &&
    (!block.value || item.block === block.value) &&
    normalize(Object.values(item).join(" ")).includes(term)
  );
  count.textContent = `${results.length} ${results.length === 1 ? "ejemplo" : "ejemplos"}`;
  list.replaceChildren();

  if (!results.length) {
    const empty = document.createElement("p");
    empty.className = "no-results";
    empty.textContent = "No hay ejemplos que coincidan. Prueba con otros filtros.";
    list.append(empty);
    return;
  }

  for (const item of results) {
    const article = document.createElement("article");
    article.className = "resource-card";
    const header = document.createElement("div");
    header.className = "resource-header";
    const title = document.createElement("h4");
    title.textContent = `${item.exercise} · ${item.community}`;
    const badge = document.createElement("span");
    badge.className = "demo-badge";
    badge.textContent = "EJEMPLO FICTICIO";
    header.append(title, badge);
    const details = document.createElement("dl");
    details.className = "resource-details";
    addField(details, "Comunidad", item.community);
    addField(details, "Año / convocatoria", `${item.year} · ${item.call}`);
    addField(details, "Tipo de ejercicio", item.exercise);
    addField(details, "Fuente", item.source);
    const mapping = document.createElement("p");
    mapping.className = "mapping";
    const label = document.createElement("strong");
    label.textContent = "Relación orientativa con el temario 1993/94: ";
    mapping.append(label, document.createTextNode(item.topic));
    article.append(header, details, mapping);
    list.append(article);
  }
}

form.addEventListener("input", render);
form.addEventListener("change", render);
form.addEventListener("submit", event => event.preventDefault());
form.addEventListener("reset", () => requestAnimationFrame(render));
render();
