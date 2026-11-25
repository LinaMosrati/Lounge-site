# Lella Habiba Lounge — site web

Site vitrine du café-lounge **Lella Habiba**, El Mourouj 6 (Tunis).
Technos : **HTML + JavaScript + Tailwind CSS** (via CDN, aucun build nécessaire).

## Fichiers
- `index.html` : toutes les sections du site
- `script.js` : animations 3D et contenu modifiable (menu, visite 360°, heure des soirées)
- `images/` : mettez vos photos ici
- `.nojekyll` : fichier vide utile pour GitHub Pages

## Modifier le contenu
| Élément | Où |
|---|---|
| Menu et prix | `script.js` → `MENU` (une ligne `["# Titre"]` crée un sous-titre) |
| Photos de la galerie (onglets) | `script.js` → `GALLERY` |
| Affiches des artistes du samedi | `script.js` → `ARTISTES` |
| Numéro WhatsApp et types de réservation | `script.js` → `WHATSAPP`, `RESA_TYPES` |
| Heure des soirées du samedi (21h) | `script.js` → `SOIREE_HEURE_DEBUT` |
| Vidéo des soirées | `images/soiree.mp4` |

## À confirmer
- Prix du petit-déjeuner « Bonjour » (affiché « Sur place »)
- Prix des cafés et de la cuisine italienne
- Heure de début des soirées du samedi (21h par défaut)

## Déployer sur GitHub Pages
1. Créer un dépôt sur GitHub (ex. `lella-habiba-lounge`) et y envoyer ces fichiers.
2. Dans le dépôt : **Settings → Pages → Source : Deploy from a branch → `main` / `(root)`**.
3. Le site sera en ligne à l'adresse `https://<votre-compte>.github.io/lella-habiba-lounge/`.

## Tester en local
Ouvrir `index.html` dans le navigateur (double-clic), ou lancer `python3 -m http.server` dans ce dossier.
