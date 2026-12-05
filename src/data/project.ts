export const freedoms = [
  {
    title: "Exécuter",
    lead: "d'",
    description: "Utiliser le logiciel pour n'importe quel usage, sans autorisation ni compte à créer.",
  },
  {
    title: "Étudier",
    lead: "d'",
    description: "Lire le code source et comprendre exactement ce que fait l'outil, ligne par ligne.",
  },
  {
    title: "Modifier",
    lead: "de ",
    description: "Adapter Bloquepub à vos besoins : listes, interface, intégrations, distribution.",
  },
  {
    title: "Partager",
    lead: "de ",
    description: "Redistribuer des copies, y compris modifiées, sous la même licence GPL-3.0.",
  },
];

export const stack = [
  { name: "React 19", role: "Interface de ce site vitrine" },
  { name: "TypeScript", role: "Typage statique du front et des outils" },
  { name: "Rust", role: "Moteur de filtrage des applications de bureau" },
  { name: "Kotlin", role: "Application Android" },
  { name: "Swift", role: "Extension iOS et application de configuration" },
  { name: "Tailwind CSS 4", role: "Design system et mise en page" },
];

export const roadmap = [
  {
    period: "Phase 1",
    title: "Moteur de filtrage v1",
    description: "Première version du moteur Rust et du format de listes compilées.",
    status: "Terminé",
  },
  {
    period: "Phase 2",
    title: "Extension navigateur",
    description: "Extension Manifest V3 pour Chrome, Firefox et Edge, mode privé inclus.",
    status: "Terminé",
  },
  {
    period: "Phase 3",
    title: "Applications mobiles",
    description: "Filtrage local sous Android, extension Safari sous iOS.",
    status: "En cours",
  },
  {
    period: "Phase 4",
    title: "Synchronisation chiffrée",
    description: "Partage des réglages entre appareils, chiffrement de bout en bout.",
    status: "Prévu",
  },
];

export const responsibilities = [
  {
    area: "Conception",
    detail: "Identité visuelle, système de design, arborescence et parcours de navigation.",
  },
  {
    area: "Développement",
    detail: "Site vitrine en React et TypeScript, composants accessibles, application de bureau.",
  },
  {
    area: "Contenu",
    detail: "Rédaction des pages, explication des quatre libertés, documentation et questions fréquentes.",
  },
  {
    area: "Qualité",
    detail: "Tests clavier et lecteur d'écran, performances, thème clair et sombre, SEO technique.",
  },
  {
    area: "Licence",
    detail: "Choix de la GPL-3.0, sélection des projets libres recommandés, mentions du site.",
  },
];

export const contributionSteps = [
  {
    title: "Discuter",
    description:
      "Ouvrez une discussion pour décrire votre idée ou le problème rencontré. Une réponse est apportée sous une semaine.",
  },
  {
    title: "Forker et coder",
    description:
      "Clonez le dépôt, créez une branche dédiée et limitez chaque changement à un sujet précis. Les tests unitaires sont les bienvenus.",
  },
  {
    title: "Proposer",
    description:
      "Ouvrez une demande de fusion avec un résumé clair. Chaque proposition est relue avant son intégration à la branche principale.",
  },
];

export const packageSnippet = `git clone https://exemple.org/bloquepub/bloquepub.git
cd bloquepub
npm install
npm run dev`;
