const menu = document.getElementById("menu-button");
const sidebar = document.getElementById("sidebar");
const workspace = document.getElementById("workspace");
const mobileLayout = window.matchMedia("(max-width: 1024px)");

function setMenu(open) {
  sidebar.hidden = !open;
  menu.setAttribute("aria-expanded", String(open));
  workspace.classList.toggle("sidebar-collapsed", !open);
}

setMenu(!mobileLayout.matches);
menu.hidden = false;
menu.addEventListener("click", () => setMenu(sidebar.hidden));
mobileLayout.addEventListener("change", ({ matches }) => setMenu(!matches));

const search = document.getElementById("search");
const clear = document.getElementById("clear-search");
const status = document.getElementById("search-status");
const entries = [...document.querySelectorAll("[data-page]")];

function filterPages() {
  const query = search.value.trim().toLocaleLowerCase("nl");
  for (const entry of entries) {
    entry.hidden = !entry.textContent.toLocaleLowerCase("nl").includes(query);
  }
  status.textContent = entries.every((entry) => entry.hidden) ? "Geen pagina’s gevonden." : "";
  status.hidden = !status.textContent;
}

document.getElementById("search-controls").hidden = false;
search.addEventListener("input", filterPages);
clear.addEventListener("click", () => {
  search.value = "";
  filterPages();
  search.focus();
});
