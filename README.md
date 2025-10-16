# AMUBlitz — site web (GitHub Pages)

Ce dépôt contient un site statique prêt à publier pour votre tournoi **AMUBlitz**.

## Publier sur GitHub Pages (méthode simple)

1. Créez un dépôt public sur GitHub, par ex. `amublitz` (ou `amublitz-2025`).
2. Uploadez **tous les fichiers** de ce dossier à la racine du dépôt (`index.html`, `style.css`, `script.js`, `favicon.svg`, `amublitz.ics`, etc.).
3. Dans **Settings → Pages**, sous *Build and deployment*, choisissez **Deploy from a branch**, branche **main**, dossier **/** (root). Cliquez **Save**.
4. L’URL sera `https://USERNAME.github.io/amublitz/` (remplacez `USERNAME`). Cela peut prendre 1‑2 minutes pour être en ligne.
5. (Optionnel) Ajoutez un fichier vide nommé `.nojekyll` à la racine pour désactiver Jekyll si vous utilisez des dossiers commençant par `_`.

## Mettre à jour le contenu

- Modifiez la date/heure dans `script.js` (`EVENT_ISO`) et les textes `index.html` (date, lieu, adresse, liens d’inscription).
- Remplacez les exemples *Résultats* (section **Résultats en direct**) par vos URLs (VegaResult, Chess‑Results, etc.).
- Déposez votre `reglement.pdf` à la racine pour activer le bouton de téléchargement.
- Remplacez l’iframe de la carte par l’emplacement exact (OpenStreetMap ou Google Maps).

## Alternatives de déploiement

- **Organisation/Utilisateur** : si vous créez un dépôt nommé `USERNAME.github.io`, la page sera servie à la racine. Dans ce cas gardez `index.html` à la racine et accédez à `https://USERNAME.github.io/`.
- **Workflow GitHub Actions** : pour des sites plus avancés, utilisez un workflow Pages. Voir la doc officielle GitHub Pages.

## Licence

Contenu sous licence MIT, modifiez selon vos besoins.
