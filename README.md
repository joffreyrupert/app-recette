# Mes recettes pas à pas

App de cuisine guidée (6 recettes pour 4 personnes, minuteurs, placard).

**En ligne :** https://joffreyrupert.github.io/app-recette/

Sur le téléphone, ouvre le lien puis « Ajouter à l'écran d'accueil » : l'app s'ouvre en plein écran
et marche aussi hors ligne.

## Fichiers

- `index.html` : l'app
- `recettes.js` : les recettes et le menu de la semaine
- `placard.js` : les produits du placard
- `courses.js` : ce qu'il faut acheter pour chaque recette, par rayon (liste de courses)
- `sw.js`, `manifest.webmanifest`, `icon-*.png` : installation sur téléphone et mode hors ligne

Chaque semaine, seul `window.SEMAINE` (dans `recettes.js`) change : les anciennes recettes restent dans la bibliothèque, rangées par cuisine (champ `cu`), avec leur note sur 5.

Chaque push sur `main` republie le site (GitHub Pages, « Deploy from a branch » sur `main`).
La progression, les cases cochées et le placard sont gardés dans le navigateur (localStorage).
Après une modification, recharge la page deux fois pour voir la nouvelle version.
