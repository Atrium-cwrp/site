// En-tête commun à tout le site : il suit la page et prend un fond dès qu'on descend.
document.documentElement.classList.add("js");
const barre = document.querySelector(".barre");
const suivreBarre = () => barre.classList.toggle("posee", scrollY > 24);
addEventListener("scroll", suivreBarre, { passive: true });
suivreBarre();
