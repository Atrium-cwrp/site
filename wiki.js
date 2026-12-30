// Wiki : recherche, plan de la page et menu sur mobile.
const base = document.currentScript?.dataset.index ?? document.querySelector("script[data-index]").dataset.index;
const simplifier = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u2019/g, "'").toLowerCase();

// Sur mobile, le menu est replié au départ.
if (matchMedia("(max-width: 800px)").matches) document.querySelector(".sommaire").open = false;
document.querySelector('.sommaire a[aria-current="page"]')?.scrollIntoView({ block: "nearest" });
window.scrollTo(0, location.hash ? window.scrollY : 0);

// Les tableaux larges défilent dans leur propre cadre.
for (const t of document.querySelectorAll(".article table")) {
  const cadre = document.createElement("div");
  cadre.className = "tableau";
  cadre.tabIndex = 0;
  t.replaceWith(cadre);
  cadre.append(t);
}

// Plan de la page
const titres = [...document.querySelectorAll(".article h2[id], .article h3[id]")];
if (titres.length > 1) {
  const plan = document.querySelector(".plan");
  for (const h of titres) {
    const li = document.createElement("li");
    li.className = h.tagName === "H3" ? "n3" : "n2";
    const a = document.createElement("a");
    a.href = "#" + h.id;
    a.textContent = h.textContent.replace(/ ([?!:;])/g, "\u00a0$1");
    li.append(a);
    plan.querySelector("ul").append(li);
  }
  plan.hidden = false;
  const liens = [...plan.querySelectorAll("a")];
  const suivre = () => {
    const i = Math.max(0, titres.findLastIndex((h) => h.getBoundingClientRect().top < 140));
    liens.forEach((a, j) => (j === i ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  };
  addEventListener("scroll", suivre, { passive: true });
  suivre();
}

// Recherche
const boite = document.querySelector(".recherche");
const champ = boite.querySelector("input");
const liste = boite.querySelector("ul");
const vide = boite.querySelector(".vide");
const bouton = document.querySelector(".ouvrir-recherche");
bouton.hidden = false;
let pages;
let choix = 0;

async function ouvrir() {
  if (boite.open) return;
  boite.showModal();
  champ.select();
  if (!pages) {
    try {
      const reponse = await fetch(base);
      if (!reponse.ok) throw new Error(reponse.status);
      pages = (await reponse.json()).map((p) => ({ ...p, t: simplifier(p.titre), x: simplifier(p.chemin + " " + p.resume + " " + p.texte) }));
    } catch {
      vide.textContent = "La recherche n’a pas pu charger les pages. Vérifie ta connexion, puis rouvre-la.";
      return;
    }
  }
  chercher();
}

function extrait(p, mot) {
  const texte = (p.resume + " " + p.texte).trim();
  const i = mot ? simplifier(texte).indexOf(mot) : 0;
  const debut = Math.max(0, i - 40);
  return (debut ? "…" : "") + texte.slice(debut, debut + 110) + (texte.length > debut + 110 ? "…" : "");
}

function chercher() {
  if (!pages) return;
  const mots = simplifier(champ.value).split(/\s+/).filter(Boolean);
  const trouvees = pages
    .filter((p) => mots.every((m) => p.t.includes(m) || p.x.includes(m)))
    .map((p, i) => ({ p, i, note: mots.filter((m) => p.t.includes(m)).length }))
    .sort((a, b) => b.note - a.note || a.i - b.i);
  liste.replaceChildren(...trouvees.map(({ p }, i) => {
    const li = document.createElement("li");
    li.role = "option";
    li.id = "trouvaille-" + i;
    const a = document.createElement("a");
    a.href = p.url;
    a.tabIndex = -1;
    const b = document.createElement("b");
    b.textContent = p.titre;
    a.append(b);
    if (p.chemin) a.append(p.chemin);
    const e = extrait(p, mots[0]);
    if (e) a.append(p.chemin ? " : " + e : e);
    li.append(a);
    return li;
  }));
  vide.textContent = trouvees.length ? "" : "Aucune page ne correspond. Essaie un autre mot.";
  choisir(0);
}

function choisir(i) {
  const n = liste.children.length;
  if (!n) return champ.removeAttribute("aria-activedescendant");
  choix = (i + n) % n;
  [...liste.children].forEach((li, j) => li.setAttribute("aria-selected", j === choix));
  champ.setAttribute("aria-activedescendant", "trouvaille-" + choix);
  liste.children[choix].scrollIntoView({ block: "nearest" });
}

bouton.addEventListener("click", ouvrir);
champ.addEventListener("input", chercher);
boite.addEventListener("click", (e) => { if (e.target === boite) boite.close(); });
addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); ouvrir(); }
});
champ.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") { e.preventDefault(); choisir(choix + 1); }
  if (e.key === "ArrowUp") { e.preventDefault(); choisir(choix - 1); }
  if (e.key === "Enter") liste.children[choix]?.querySelector("a").click();
});
