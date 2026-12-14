# Portfolio — Camille Nicolas · Expert Cybersécurité (O'clock, RNCP 37680)

Site vitrine en **HTML / CSS / JavaScript purs** (aucune installation nécessaire).
Sections : Accueil, À propos, Compétences, Certifications, Projets, Parcours, Stage, Contact.

## Voir le site

Ouvrez simplement `index.html` dans un navigateur (double-clic).
Ou servez le dossier avec un petit serveur local, par exemple :

```powershell
python -m http.server 8000 --directory portfolio
```

puis ouvrez <http://localhost:8000>.

## Personnaliser le contenu

Le site est déjà personnalisé pour **Camille Nicolas** (Brest, O'clock, projets homelab/Proxmox/montage PC/sites web, liens GitHub et LinkedIn).

Pour ajuster ensuite, modifiez `index.html` :

- Le texte « À propos » et la timeline du parcours avec vos expériences précises
- Les descriptions des projets (catégories `systemes` / `reseaux` / `securite`, séparées par des espaces)
- Les barres de compétences, qui représentent le volume horaire des modules O'clock (`data-level` proportionnel à la durée du module)
- Vos liens de projets en dur (actuellement dirigés vers le profil GitHub)

Couleurs du thème : variables en haut de `style.css` (`--accent`, `--accent-2`…).

##Recevoir les messages du formulaire

Le formulaire est une démo (il n'envoie rien). Options simples et gratuites :

1. **Formspree** (formspree.io) : créez un formulaire, puis mettez l'URL fournie
   dans l'attribut `action` de la balise `<form>` et retirez le script de démo dans `script.js`.
2. **Netlify Forms** : si vous publiez sur Netlify, ajoutez `data-netlify="true"` à la balise `<form>`.
3. **Lien mailto** : remplacez le formulaire par un bouton
   `<a href="mailto:votre@email.fr">Écrivez-moi</a>`.

## Publier gratuitement (GitHub Pages)

1. Créez un dépôt GitHub, déposez-y le contenu de `portfolio/`.
2. Settings → Pages → Source : branche `main`, dossier `/ (root)`.
3. Votre site sera sur `https://CamIT-bzh.github.io/nom-du-depot/`.

Alternative tout aussi simple : **Netlify Drop** (app.netlify.com/drop) — glissez-déposez le dossier `portfolio/`.

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Contenu du site (textes à personnaliser) |
| `style.css` | Design sombre moderne, responsive |
| `script.js` | Menu mobile, terminal animé, filtres projets, formulaire démo |
