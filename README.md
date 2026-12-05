# Bloquepub — site vitrine d'un bloqueur de publicités libre

Site vitrine en **React + Vite + TypeScript + Tailwind CSS 4**, réalisé comme travail individuel du module
*Logiciel libre* : une marque de démonstration, « Bloquepub », présentée comme un bloqueur de publicités et de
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
npm run app:build           # build:app + assemblage de release/Bloquepub/Bloquepub.exe
npm run app:zip             # archive release/Bloquepub-windows-x64.zip + son empreinte .sha256
npm run app:installer       # installeur release/Bloquepub-Setup.bat
npm run app:release         # les trois étapes d'un coup
```

## Variables d'environnement

Toutes les variables sont **optionnelles** : sans fichier `.env`, le site fonctionne en mode
démonstration. Copiez [.env.example](.env.example) vers `.env` puis adaptez :

| Variable | Rôle | Valeur de test sûre |
| --- | --- | --- |
| `VITE_SITE_URL` | URL publique sans slash final, utilisée pour `canonical`, `og:url` et les partages sociaux | `http://localhost:5173` en local |
| `VITE_CONTACT_ENDPOINT` | URL recevant le formulaire de contact en `POST` JSON (`{ name, email, subject, message }`) | vide = mode démo ; sinon n'importe quel endpoint que **vous** contrôlez (API locale, inspecteur de requêtes jetable) |

En production, définissez `VITE_SITE_URL` avec votre vrai domaine (ex. `https://bloquepub.example.org`).
Vite n'expose que les variables préfixées `VITE_` au navigateur : **n'y mettez jamais de secret**.

## Structure du projet

```
src/
├── components/        # Button, Header, Footer, Accordion, Reveal, Icon, Logo, Layout,
│                      # Splash (ouverture), ScrollProgress, AppWindow (aperçu d'écran),
│                      # ReviewBoard (avis), StarRating (note)
├── data/              # Contenu éditorial : fonctionnalités, plateformes, application desktop, offres, FAQ, listes de filtres, projet, visite de l'app
├── lib/               # Thème clair/sombre, métadonnées SEO, mise en forme, détection d'OS, avis (localStorage)
├── pages/             # Home, Application, Features, Download, Pricing, Project, Faq, Contact, NotFound
├── App.tsx            # Routes (React Router 7)
├── index.css          # Tokens de design Tailwind 4 (@theme), couleurs vives, keyframes, utilitaires
└── main.tsx
electron/main.cjs      # Fenêtre de l'application de bureau + serveur local du site compilé
scripts/build-app.mjs  # Assemblage de release/Bloquepub à partir du runtime Electron
scripts/zip-app.mjs    # Archive release/Bloquepub-windows-x64.zip + son empreinte SHA-256
scripts/make-installer.mjs # Génère release/Bloquepub-Setup.bat (télécharge, vérifie, extrait, raccourci)
app-site/              # Sortie de npm run build:app (généré)
release/Bloquepub/     # Application Windows générée : Bloquepub.exe (généré)
```

## Pages et fonctionnalités

| Route | Contenu et interactions |
| --- | --- |
| `/` | Hero avec rapport de protection animé (compteurs + flux simulé), plateformes, 3 piliers, visite de l'app, guide d'installation, chiffres clés, FAQ, appel à l'action |
| `/application` | Visite guidée des cinq écrans (onglets ARIA + aperçu de fenêtre interactif), carte « qui fait ce projet » vers `/profil`, colonne d'aide (accordéon, raccourcis clavier, ligne de commande à copier), avis et notes des utilisateurs |
| `/fonctionnalites` | Six piliers, explorateur de listes de filtres (recherche, catégories, interrupteurs, réinitialisation), extrait de configuration |
| `/telechargement` | Installation de Bloquepub sur Windows : installeur `Bloquepub-Setup.bat`, vérification SHA-256, extraction dans `%LOCALAPPDATA%\Bloquepub`, configuration requise, **état d'avancement par plateforme** |
| `/tarifs` | Trois offres, bascule **mensuel / annuel**, tableau comparatif, FAQ tarifaire |
| `/projet` | Objectif pédagogique, quatre libertés du logiciel libre, pile technique, feuille de route, responsabilités de l'auteur, guide de contribution |
| `/profil` | Profil de l'auteur : études (ESST Alger), identité GitHub, statistiques et dépôts récupérés sur `api.github.com`, liens vers le profil, le code et les versions publiées ; repli affiché si le réseau manque |
| `/faq` | Recherche plein texte, filtres par thème, accordéons accessibles, question non listée |
| `/contact` | Formulaire validé (nom, e-mail, sujet, message), envoi via `fetch` si `VITE_CONTACT_ENDPOINT` est défini, sinon simulation avec écran de confirmation |
| `*` | Page 404 avec liens de retour |

Transversal : thème clair/sombre persistant (`localStorage`, sans flash au chargement), animation
d'ouverture (voile `Splash`, rejouée une fois par session), transition d'entrée sur chaque page et sur
chaque écran de l'aperçu, barre de progression de lecture, navigation mobile accessible (Échap,
verrouillage du scroll), titres et descriptions SEO par page, images et polices auto-hébergées.

Les avis et notes saisis sur `/application` sont stockés dans `localStorage` (clé
`bloquepub-reviews-v1`) : aucun serveur ne les reçoit, et les cinq avis de départ sont marqués
« Avis de démonstration » pour ne pas simuler des retours réels.

La marque tient dans un seul composant : `LogoMark` (`src/components/Logo.tsx`) dessine le badge
(carré arrondi dégradé, bouclier blanc, barre oblique de blocage) et sert aussi au favicon
(`public/favicon.svg`), à l'animation d'ouverture et à la barre de l'aperçu de fenêtre. Le texte
affiché sur le profil GitHub public est le fichier `profile/README.md`, poussé sur le dépôt
`abderrahmanemedda-netizen/abderrahmanemedda-netizen`.

## Distribution : un seul logiciel, Bloquepub

Le projet ne compare et ne recommande aucun bloqueur existant : la page `/telechargement` installe
Bloquepub, et rien d'autre. Trois fichiers sont publiés comme assets d'une Release GitHub :

| Fichier | Rôle | Taille |
| --- | --- | --- |
| `Bloquepub-Setup.bat` | Installeur : télécharge l'archive, vérifie l'empreinte, extrait dans la session, crée le raccourci | ≈ 4 Ko |
| `Bloquepub-windows-x64.zip` | L'application : runtime Electron + site compilé | ≈ 151 Mo |
| `Bloquepub-windows-x64.zip.sha256` | Empreinte de l'archive, contrôlée par l'installeur avant extraction | ≈ 100 o |

Les URLs de téléchargement vivent dans [src/data/desktopApp.ts](src/data/desktopApp.ts), les statuts
par plateforme dans [src/data/platforms.ts](src/data/platforms.ts).

**Ce que le site a le droit de promettre** : le moteur qui applique réellement le blocage est la
phase 2 de la feuille de route. La page Téléchargement l'affiche noir sur texte — aucune version
publiée ne bloque des publicités aujourd'hui.

## Application de bureau Windows (`Bloquepub.exe`)

Le même site est livré comme application Windows, avec Electron :

```bash
npm run app:release         # build:app + assemblage + archive + installeur
```

Cela produit trois choses dans `release/` :

| Sortie | Contenu |
| --- | --- |
| `release/Bloquepub/Bloquepub.exe` | l'application à double-cliquer en local |
| `release/Bloquepub-windows-x64.zip` (+ `.sha256`) | l'archive distribuée, ≈ 151 Mo |
| `release/Bloquepub-Setup.bat` | l'installeur, ≈ 4 Ko |

Au démarrage, l'application ouvre un serveur local sur `127.0.0.1` (port libre), y sert le site compilé
dans `app-site/`, puis ferme ce serveur à la fermeture de la fenêtre : elle fonctionne donc hors ligne.

### Ce que fait `Bloquepub-Setup.bat`

1. Télécharge `Bloquepub-windows-x64.zip` depuis `.../releases/latest/download/` avec `curl` (Windows 10 1803+).
2. Récupère `Bloquepub-windows-x64.zip.sha256` et compare l'empreinte à celle du fichier reçu ; **sans
   correspondance, l'installation s'arrête**.
3. Extrait dans `%LOCALAPPDATA%\Bloquepub` — aucun droit administrateur, aucun service système.
4. Crée le raccourci « Bloquepub » dans le menu Démarrer, puis lance l'application.

Les commandes sont visibles dans la console : le script ne télécharge et n'exécute que le dépôt de ce
projet, jamais de code distant.

### Publier les assets

Sur `https://github.com/<compte>/bloquepub/releases/new` : créez un tag (ex. `v1.0.0`), glissez les trois
fichiers dans « Package assets », publiez. Les liens du site visent `.../releases/latest/download/<nom>` :
les noms doivent donc être exactement `Bloquepub-Setup.bat`, `Bloquepub-windows-x64.zip` et
`Bloquepub-windows-x64.zip.sha256`. Tant que la Release n'existe pas, ces liens renvoient une 404 GitHub.

- GitHub refuse un fichier de plus de 100 Mo **dans le dépôt** : l'archive passe donc par une Release
  (limite 2 Go par asset), et non par une branche ou GitHub Pages.
- `Bloquepub.exe` seul ne fonctionne pas : c'est le dossier entier qu'il faut extraire.
- Le binaire n'est pas signé : SmartScreen affiche un avertissement au premier lancement, ce qui est
  normal pour un rendu pédagogique.
- Les liens sortants (dépôt, texte de la licence) s'ouvrent dans le navigateur système.
- Le runtime `node_modules/electron/dist` doit être présent. S'il manque, lancez
  `node node_modules/electron/install.js` ; si le téléchargement automatique est bloqué par le réseau,
  extrayez manuellement `electron-v<version>-win32-x64.zip` dans ce dossier.
- `electron-packager` et `electron-builder` sont écartés volontairement : leurs dépendances
  (`extract-zip`, `7zip-bin`) sont des binaires natifs refusés par la stratégie Application Control de ce
  poste. `scripts/build-app.mjs`, `scripts/zip-app.mjs` et `scripts/make-installer.mjs` font la même chose
  avec Node et les outils déjà présents dans Windows.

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

1. Remplacer la marque de démonstration « Bloquepub » (nom, logo `src/components/Logo.tsx`, favicon, textes).
2. Remplacer les données de démonstration : prix (`src/data/plans.ts`), feuille de route et responsabilités
   (`src/data/project.ts`), adresse e-mail `site.email` (`src/data/site.ts`, reprise par la page Contact).
3. Définir `VITE_SITE_URL` et, si besoin, `VITE_CONTACT_ENDPOINT` côté hébergeur.
4. Fournir une vraie image sociale (`public/og-image.png`, 1200×630) et mettre à jour les balises
   dans `index.html` et `src/lib/seo.ts`.
5. Publier la Release avec ses trois assets (`Bloquepub-Setup.bat`, `Bloquepub-windows-x64.zip`,
   `Bloquepub-windows-x64.zip.sha256`) et vérifier que `src/data/desktopApp.ts` pointe bien vers le dépôt.
   Tant que le moteur de filtrage n'existe pas, la page Téléchargement doit continuer d'afficher son
   état d'avancement : c'est ce qui rend le discours honnête.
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

## Licence

Tout le contenu de ce dépôt — code, textes, icônes — est publié sous licence **GNU GPL-3.0-only**
(voir le fichier [LICENSE](LICENSE)) : vous pouvez l'étudier, le modifier et le redistribuer, à condition
de conserver la même licence et de rendre le code modifiable.

Copyright (C) 2026 Abderrahmane Medda

`package.json` déclare la même licence (`GPL-3.0-only`). Les dépendances techniques restent sous leurs
propres licences.

## Crédits

- Police [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (SIL Open Font License),
  auto-hébergée via `@fontsource-variable/space-grotesk`.
- Icônes SVG dessinées pour ce projet.
- Dépendances techniques — Electron, React, Vite, TypeScript, Tailwind CSS, React Router — chacune
  sous sa propre licence, listées dans `package-lock.json`. Aucun contenu ni aucune marque d'un autre
  bloqueur n'est réutilisé : le projet est autonome.
- Code et rédaction originaux, réalisés pour un exercice universitaire sur les logiciels libres.
