# Site personnel — Hilarry Harris

Site personnel d’**Andrimamitiana Hilarry Harris** (Vite + React + TypeScript + Tailwind CSS).

## Site en ligne (GitHub Pages)

Après merge sur `main` et déploiement Actions :

| Page | URL |
| ---- | --- |
| Accueil | https://harris-hilarry.github.io/Presentation_PhD/ |
| Photos | https://harris-hilarry.github.io/Presentation_PhD/photos |
| CV | https://harris-hilarry.github.io/Presentation_PhD/cv |
| Travaux | https://harris-hilarry.github.io/Presentation_PhD/travaux |

Le déploiement part de `main` via le workflow [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) : build Vite, puis publication sur la branche **`web`** (source Pages actuelle du dépôt).

**Réglage Pages** : Settings → Pages → Deploy from a branch → branche **`web`** / dossier `/` (root).

## Démarrer en local

```bash
npm install
npm run dev
```

Puis ouvrir [http://127.0.0.1:5173](http://127.0.0.1:5173).

Build de production (base `/Presentation_PhD/`, comme Pages) :

```bash
npm run build
npm run preview
```

Aperçu : [http://127.0.0.1:4173/Presentation_PhD/](http://127.0.0.1:4173/Presentation_PhD/).

## Scripts

| Commande          | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Serveur de développement |
| `npm run build`   | Build de production      |
| `npm run preview` | Aperçu du build          |

## Structure

- `/` — page d’accueil
- `/cv` — curriculum vitae
- `/travaux` — travaux / portfolio
- `/photos` — photographies

Sur GitHub Pages, ces chemins sont préfixés par `/Presentation_PhD`.
