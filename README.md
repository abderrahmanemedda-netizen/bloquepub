# Rempart — site vitrine d'un bloqueur de publicités libre

Site vitrine en **React + Vite + TypeScript + Tailwind CSS 4**, réalisé comme travail individuel du module
*Logiciel libre* : une marque de démonstration, « Rempart », présentée comme un bloqueur de publicités et de
traqueurs open source.

Le contenu éditorial (chiffres, versions, adresse e-mail) est **pédagogique**. Le seul binaire distribué est
l'application de démonstration — ce site emballé dans Electron. Aucun service de facturation et aucun serveur réel
ne sont associés à ce site.

## Prérequis

- **Node.js 20.19+** ou **22.12+** (Vite 7). Testé avec Node 26.
- **npm 10+**

## Démarrage

```bash
npm install
cp .env.example .env        # facultatif, voir « Variables d'environnement »
npm run dev                 # http://localhost:5173
```

**Sans terminal (Windows)** : installez [Node.js LTS](https://nodejs.org/fr), puis double-cliquez sur
`lancer-site.bat` à la racine du projet : il installe les dépendances si besoin, démarre le serveur et
ouvre `http://localhost:5173` dans votre navigateur. Gardez la fenêtre ouverte pendant la consultation.

Le dossier du projet est autonome : vous pouvez le déplacer hors de `Documents\Qoder` (Bureau, clé
USB…) et le lanceur continuera de fonctionner.

Autres commandes :

```bash
npm run typecheck           # vérification TypeScript stricte
npm run build               # typecheck + build de production dans dist/
npm run preview             # sert dist/ localement
npm run build:app           # site compilé pour l'application de bureau, dans app-site/
npm run app:build           # build:app + assemblage de release/Rempart/Rempart.exe
npm run app:zip             # archive release/Rempart-windows-x64.zip, à publier dans une Release GitHub
```

## Variables d'environnement

Toutes les variables sont **optionnelles** : sans fichier `.env`, le site fonctionne en mode
démonstration. Copiez [.env.example](.env.example) vers `.env` puis adaptez :

| Variable | Rôle | Valeur de test sûre |
| --- | --- | --- |
| `VITE_SITE_URL` | URL publique sans slash final, utilisée pour `canonical`, `og:url` et les partages sociaux | `http://localhost:5173` en local |
| `VITE_CONTACT_ENDPOINT` | URL recevant le formulaire de contact en `POST` JSON (`{ name, email, subject, message }`) | vide = mode démo ; sinon n'importe quel endpoint que **vous** contrôlez (API locale, inspecteur de requêtes jetable) |

En production, définissez `VITE_SITE_URL` avec votre vrai domaine (ex. `https://rempart.example.org`).
Vite n'expose que les variables préfixées `VITE_` au navigateur : **n'y mettez jamais de secret**.

## Structure du projet

```
src/
├── components/        # Button, Header, Footer, Accordion, Reveal, Icon, Logo, Layout…
├── data/              # Contenu éditorial : fonctionnalités, plateformes, application desktop, offres, FAQ, listes de filtres, projet
├── lib/               # Thème clair/sombre, métadonnées SEO, mise en forme, détection d'OS
├── pages/             # Home, Features, Download, Pricing, Project, Faq, Contact, NotFound
├── App.tsx            # Routes (React Router 7)
├── index.css          # Tokens de design Tailwind 4 (@theme), utilitaires, animations
└── main.tsx
electron/main.cjs      # Fenêtre de l'application de bureau + serveur local du site compilé
scripts/build-app.mjs  # Assemblage de release/Rempart à partir du runtime Electron
scripts/zip-app.mjs    # Archive release/Rempart-windows-x64.zip pour une Release GitHub
app-site/              # Sortie de npm run build:app (généré)
release/Rempart/       # Application Windows générée : Rempart.exe (généré)
```

## Pages et fonctionnalités

| Route | Contenu et interactions |
| --- | --- |
| `/` | Hero avec rapport de protection animé (compteurs + flux simulé), plateformes, 3 piliers, guide d'installation, chiffres clés, FAQ, appel à l'action |
| `/fonctionnalites` | Six piliers, onglets ARIA (navigation clavier), **explorateur de listes de filtres** (recherche, catégories, interrupteurs, réinitialisation), extrait de configuration |
| `/telechargement` | Onglets par plateforme avec **détection d'OS** : chaque système recommande un vrai projet libre (AdGuard Home, AdAway, AdGuard pour iOS, uBlock Origin) avec licence, configuration requise, liens officiels (site + code source) et **téléchargement direct** depuis la source officielle |
| `/tarifs` | Trois offres, bascule **mensuel / annuel**, tableau comparatif, FAQ tarifaire |
| `/projet` | Objectif pédagogique, quatre libertés du logiciel libre, pile technique, feuille de route, responsabilités de l'auteur, guide de contribution |
| `/faq` | Recherche plein texte, filtres par thème, accordéons accessibles, question non listée |
| `/contact` | Formulaire validé (nom, e-mail, sujet, message), envoi via `fetch` si `VITE_CONTACT_ENDPOINT` est défini, sinon simulation avec écran de confirmation |
| `*` | Page 404 avec liens de retour |

Transversal : thème clair/sombre persistant (`localStorage`, sans flash au chargement), navigation
mobile accessible (Échap, verrouillage du scroll), titres et descriptions SEO par page, images et
polices auto-hébergées.

## Téléchargements : projets libres recommandés

La marque « Rempart » est une marque de démonstration : le seul binaire « Rempart » publié est la vitrine hors ligne
(`Rempart-windows-x64.zip`, voir la section suivante). La page `/telechargement` lance sinon un téléchargement direct
depuis la source officielle de vrais projets libres, avec leur code source :

| Plateforme | Projet recommandé | Licence | Téléchargement direct |
| --- | --- | --- | --- |
| Windows | [AdGuard Home](https://adguard.com/en/adguard-home/overview.html) | GPL-3.0 | [.zip (GitHub)](https://github.com/AdguardTeam/AdGuardHome/releases/latest/download/AdGuardHome_windows_amd64.zip) |
| macOS | AdGuard Home | GPL-3.0 | [.zip (GitHub)](https://github.com/AdguardTeam/AdGuardHome/releases/latest/download/AdGuardHome_darwin_amd64.zip) |
| GNU/Linux | AdGuard Home | GPL-3.0 | [.tar.gz (GitHub)](https://github.com/AdguardTeam/AdGuardHome/releases/latest/download/AdGuardHome_linux_amd64.tar.gz) |
| Android | [AdAway](https://adaway.org/) (via F-Droid) | GPL-3.0 | [.apk (F-Droid)](https://f-droid.org/repo/org.adaway_60104.apk) |
| iOS | [AdGuard pour iOS](https://adguard.com/) | GPL-3.0 | [App Store](https://apps.apple.com/fr/app/id1047223162) |
| Navigateurs | [uBlock Origin](https://github.com/gorhill/uBlock) | GPL-3.0 | [.xpi Mozilla](https://addons.mozilla.org/firefox/downloads/latest/ublock-origin/latest.xpi) |

Toutes les URLs sont centralisées dans [src/data/platforms.ts](src/data/platforms.ts) (et
[src/data/desktopApp.ts](src/data/desktopApp.ts) pour l'archive Windows) : vérifiez-les
avant publication, elles pointent vers des projets tiers dont les marques appartiennent à leurs
éditeurs respectifs.

## Application de bureau Windows (`Rempart.exe`)

Le même site peut être livré comme application Windows, avec Electron :

```bash
npm run app:build
```

Cela produit `release/Rempart/Rempart.exe`, à double-cliquer. Au démarrage, l'application ouvre un serveur
local sur `127.0.0.1` (port libre), y sert le site compilé dans `app-site/`, puis ferme ce serveur à la
fermeture de la fenêtre : le site fonctionne donc hors ligne, sans `lancer-site.bat`.

### Publier l'archive pour que le bouton « Télécharger » fonctionne

```bash
npm run app:zip             # produit release/Rempart-windows-x64.zip (≈ 151 Mo)
```

Sur `https://github.com/<compte>/rempart/releases/new` : créez un tag (ex. `app-v1.0.0`), glissez
`Rempart-windows-x64.zip` dans « Package assets », puis publiez. Le bouton de la page `/telechargement`
vise `.../releases/latest/download/Rempart-windows-x64.zip` : le nom de l'asset doit donc être exactement
celui-là, et le lien renvoie une 404 GitHub tant que la Release n'existe pas.

- L'archive fait environ 151 Mo (dossier extrait ≈ 360 Mo) : GitHub n'accepte pas un fichier de plus de
  100 Mo dans le dépôt, c'est pourquoi l'asset passe par une Release et non par une branche.
- `Rempart.exe` seul ne fonctionne pas : il faut extraire le dossier entier (runtime Electron).
- Le binaire n'est pas signé : SmartScreen affiche un avertissement au premier lancement, ce qui est
  normal pour un rendu pédagogique.

- Les liens vers les sites officiels des projets libres s'ouvrent dans le navigateur système.
- Le runtime `node_modules/electron/dist` doit être présent. S'il manque, lancez
  `node node_modules/electron/install.js` ; si le téléchargement automatique est bloqué par le réseau,
  extrayez manuellement `electron-v<version>-win32-x64.zip` dans ce dossier.
- `electron-packager` est écarté volontairement : sa dépendance `extract-zip` est un binaire natif refusé
  par la stratégie Application Control de ce poste. `scripts/build-app.mjs` fait la même chose en copiant
  le runtime déjà extrait et en renommant `electron.exe` en `Rempart.exe`.

## Accessibilité

- Lien d'évitement « aller au contenu », repères sémantiques (`header`, `nav`, `main`, `footer`).
- Onglets `role="tablist"` avec flèches ←/→, `Home`/`End`.
- Interrupteurs `role="switch"`, accordéons `aria-expanded`/`aria-controls`/`hidden`.
- Formulaires : labels explicites, `aria-invalid`, messages d'erreur liés par `aria-describedby`.
- Animations désactivées sous `prefers-reduced-motion`.

## Déploiement (SPA)

Le routage est côté client : configurez une réécriture vers `index.html` sur l'hébergeur.

**Le plus rapide sans compte technique** : `npm run build` puis glissez le dossier `dist/` sur
[Netlify Drop](https://app.netlify.com/drop) (compte gratuit). Le fichier `public/_redirects`
est déjà inclus dans `dist/` : les routes comme `/tarifs` fonctionnent sans configuration.

- **Netlify** — `public/_redirects` (déjà fourni) : `/* /index.html 200`
- **Vercel** — `vercel.json` : `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
- **GitHub Pages** — nécessite `base: '/nom-du-depot/'` dans `vite.config.ts` et une copie de
  `index.html` en `404.html`
- **Nginx** — `try_files $uri $uri/ /index.html;`

## Avant une mise en production

1. Remplacer la marque de démonstration « Rempart » (nom, logo `src/components/Logo.tsx`, favicon, textes).
2. Remplacer les données de démonstration : prix (`src/data/plans.ts`), feuille de route et responsabilités
   (`src/data/project.ts`), adresse `contact@rempart.example` (pages Contact et Footer).
3. Définir `VITE_SITE_URL` et, si besoin, `VITE_CONTACT_ENDPOINT` côté hébergeur.
4. Fournir une vraie image sociale (`public/og-image.png`, 1200×630) et mettre à jour les balises
   dans `index.html` et `src/lib/seo.ts`.
5. Revérifier les liens de téléchargement externes (`src/data/platforms.ts`) : ils pointent vers des
   projets tiers, dont les marques et licences doivent être respectées. Le site ne doit jamais
   héberger ni faire croire à la distribution d'une application « Rempart ».
6. Vérifier la licence des contenus ajoutés et conserver la mention « projet pédagogique » retirée
   uniquement si le projet présente un vrai produit.

## Note Windows : alias `@rollup/wasm-node`

`package.json` mappe `rollup` vers `@rollup/wasm-node` (`"rollup": "npm:@rollup/wasm-node@^4.69.2"`).
Cet alias contourne les machines où une politique **Application Control** bloque le binaire natif
`rollup.win32-x64-msvc.node` ; le build est alors un peu plus lent mais identique.

Sur une machine classique, pour revenir au binaire natif :

```bash
npm uninstall rollup
npm install -D rollup@^4.50.0
rm -rf node_modules package-lock.json && npm install
```

## Crédits

- Police [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (SIL Open Font License),
  auto-hébergée via `@fontsource-variable/space-grotesk`.
- Icônes SVG dessinées pour ce projet.
- Projets tiers cités sur la page Téléchargement — AdGuard Home, AdAway, AdGuard pour iOS et
  uBlock Origin — appartiennent à leurs auteurs et sont distribués sous leurs propres licences
  (GPL-3.0). Ce site ne fait que renvoyer vers leurs pages officielles.
- Code et rédaction originaux, réalisés pour un exercice universitaire sur les logiciels libres.
