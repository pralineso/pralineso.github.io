const defaultImage = "docs/default.png";
const gallery = document.querySelector("#projects");
const filters = document.querySelector("#categories");
const template = document.querySelector("#card");

const icons = {
  "Análise de Dados e BI": '<path d="M3 21V13H7V21ZM10 21V8H14V21ZM17 21V3H21V21Z"/>',
  "Desenvolvimento de Software": '<path d="M7 6L1 12L7 18M17 6L23 12L17 18M14 3L10 21"/>',
  "Engenharia de Dados": '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19C3 23 21 23 21 19V5M3 12C3 16 21 16 21 12"/>',
  "Qualidade de Dados": '<circle cx="12" cy="12" r="10"/><path d="M7 12L10 15L17 8"/>',
  "Automação": '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/><path stroke-width="3" d="M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6.5 6.5M17.5 17.5L19 19M5 19L6.5 17.5M17.5 6.5L19 5"/>',
  "Laboratório": '<path d="M8 3H16M9 3V10L3 20Q3 21 4 21H20Q21 21 21 20L15 10V3M7 14H17"/>',
  "Power BI": '<path fill="#e6a000" stroke="none" d="M2 22V13H8V22ZM9 22V8H15V22ZM16 22V2H22V22Z"/>',
  Canva: '<path stroke="#008b99" d="M4 16L17 3Q18 2 19 3L21 5Q22 6 21 7L8 20L2 22ZM14 6L18 10M4 16L8 20"/>',
  React: `<g stroke="#087ea4">
    <circle cx="12" cy="12" r="1.5" fill="#087ea4"/>
    <ellipse cx="12" cy="12" rx="11" ry="4.2"/>
    <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)"/>
    <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(120 12 12)"/>
  </g>`,
};

function setLabel(element, label) {
  element.textContent = label;
  if (!Object.hasOwn(icons, label)) return;

  element.insertAdjacentHTML("afterbegin", `
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" stroke-width="1.7"
      stroke-linecap="round" stroke-linejoin="round">${icons[label]}</svg>`.trim());
}

function createCard(project) {
  const card = template.content.firstElementChild.cloneNode(true);
  const image = card.querySelector("img");
  image.addEventListener("error", () => {
    image.src = defaultImage;
  }, { once: true });
  image.src = project.image || defaultImage;
  card.querySelector("h3").textContent = project.title;
  card.querySelector("p").textContent = project.description;
  setLabel(card.querySelector(".tool"), project.tool || "");
  const link = card.querySelector("a");
  link.href = project.url;
  link.setAttribute("aria-label", `Ver projeto ${project.title} em nova aba`);
  return card;
}

function showCategory(category) {
  for (const button of filters.children) {
    button.setAttribute("aria-pressed", button.value === category);
  }
  const selected = projects.filter(project => project.category === category);
  gallery.replaceChildren(...selected.map(createCard));
}

const categories = [...new Set(projects.map(project => project.category))];
for (const category of categories) {
  const button = document.createElement("button");
  button.value = category;
  setLabel(button, category);
  button.addEventListener("click", () => showCategory(category));
  filters.append(button);
}
showCategory(categories[0]);
