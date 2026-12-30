// Fenêtre de questions : recherche et sélection au clavier.
// Sans JavaScript, toutes les réponses restent affichées.
document.documentElement.classList.add("js");

const champ = document.querySelector("#recherche");
const lignes = [...document.querySelectorAll(".resultats li")];
const vide = document.querySelector(".vide");
const simplifier = (texte) => texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u2019/g, "'").toLowerCase();

document.querySelector(".champ").hidden = false;
document.querySelector(".touches").hidden = false;

function choisir(ligne) {
  for (const l of lignes) {
    l.classList.toggle("choisi", l === ligne);
    l.querySelector("button").setAttribute("aria-expanded", l === ligne);
  }
}

function visibles() {
  return lignes.filter((l) => !l.hidden);
}

function filtrer() {
  const mots = simplifier(champ.value).split(/\s+/).filter(Boolean);
  for (const l of lignes) {
    const texte = simplifier(l.textContent);
    l.hidden = !mots.every((mot) => texte.includes(mot));
  }
  const restantes = visibles();
  vide.textContent = restantes.length ? "" : "Aucune question ne correspond. Essaie « ouverture » ou « univers ».";
  if (!restantes.some((l) => l.classList.contains("choisi"))) choisir(restantes[0]);
}

champ.addEventListener("input", filtrer);
for (const l of lignes) l.querySelector("button").addEventListener("click", () => choisir(l));

document.querySelector(".fenetre").addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    champ.value = "";
    filtrer();
    champ.focus();
  }
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  const liste = visibles();
  if (!liste.length) return;
  e.preventDefault();
  const pas = e.key === "ArrowDown" ? 1 : -1;
  const i = liste.findIndex((l) => l.classList.contains("choisi"));
  const suivante = liste[(i + pas + liste.length) % liste.length];
  choisir(suivante);
  if (e.target !== champ) suivante.querySelector("button").focus();
});

choisir(lignes[0]);

// Feuille de route : signale les étapes en cours selon la date du jour.
const jour = new Date();
const mois = jour.getFullYear() + "-" + String(jour.getMonth() + 1).padStart(2, "0");
for (const etape of document.querySelectorAll(".frise li")) {
  if (mois < etape.dataset.debut || mois > etape.dataset.fin) continue;
  const marque = document.createElement("span");
  marque.className = "en-cours";
  marque.textContent = "En cours";
  etape.querySelector("div").prepend(marque);
}
