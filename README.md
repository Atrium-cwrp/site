# Atrium

Site et wiki du serveur roleplay Atrium, sur s&box.

- `index.html` : les textes de la page d'accueil
- `style.css` : les couleurs et la mise en page
- `script.js` : la recherche dans les questions
- `commun.js` : l'en-tête qui suit la page, sur tout le site
- `wiki/` : les pages du wiki, une par fichier `.md`
- `_data/wiki.yml` : le menu du wiki
- `wiki.css`, `wiki.js`, `_layouts/`, `_includes/` : l'apparence et le fonctionnement du wiki
- `_includes/wiki-icone.html` : les icônes du menu, tirées de Lucide, sous licence ISC
- `404.html` : la page affichée quand une adresse n’existe pas
- `fonts/` : les polices Archivo et Inter (pour le « & »), sous licence SIL Open Font License
- `images/` : le relief dont le sommet est le logo et les courbes de niveau du fond, créés pour ce site

## Modifier le wiki

Ouvre le fichier de la page dans `wiki/`, clique sur le crayon, écris sous le deuxième `---`, puis valide. Pour ajouter une page, crée un fichier `.md` avec un `title`, puis ajoute-la dans `_data/wiki.yml` avec une icône. Tant qu’une page est vide, le site la signale comme « à écrire ».

## Publication

La page est publiée avec GitHub Pages depuis la branche `main`, dossier racine. Chaque modification poussée sur `main` met le site à jour.

Projet de fan, non officiel.
