import type { IconName } from "../components/Icon";

export interface AppScreen {
  id: string;
  label: string;
  icon: IconName;
  title: string;
  summary: string;
  bullets: string[];
  accent: string;
  status: "Dans Bloquepub 1.0" | "Phase 2";
}

export const appScreens: AppScreen[] = [
  {
    id: "tableau-de-bord",
    label: "Tableau de bord",
    icon: "gauge",
    title: "Tout se lit en une seconde",
    summary:
      "Le premier écran réunit ce qui protège, ce qui est en pause et ce qui a changé depuis hier. Rien ne part vers un serveur : chaque chiffre est calculé sur votre machine.",
    bullets: [
      "Trois compteurs : requêtes filtrées, traqueurs bloqués, pages accélérées.",
      "Un interrupteur global pour mettre Bloquepub en pause pendant 10 minutes.",
      "Le nom de la liste de filtres la plus active du jour.",
    ],
    accent: "from-emerald-500/25 to-lagon-500/10",
    status: "Dans Bloquepub 1.0",
  },
  {
    id: "listes",
    label: "Listes de filtres",
    icon: "list",
    title: "Choisissez vous-même ce qui est bloqué",
    summary:
      "Chaque liste est un fichier texte lisible, téléchargé depuis sa source et mis en cache chez vous. Vous voyez ce qu'elle contient avant de l'activer.",
    bullets: [
      "Interrupteurs par liste, avec le nombre de règles appliqué.",
      "Recherche instantanée dans les règles et les domaines.",
      "Bouton « Tout réinitialiser » pour revenir à la configuration par défaut.",
    ],
    accent: "from-lagon-500/25 to-emerald-500/10",
    status: "Dans Bloquepub 1.0",
  },
  {
    id: "rapport",
    label: "Rapport",
    icon: "chart",
    title: "Un historique qui reste local",
    summary:
      "Le rapport se construit à partir du journal stocké sur le disque. Vous pouvez l'effacer en un clic, ou exporter un fichier CSV pour votre propre usage.",
    bullets: [
      "Répartition par type : publicités, traqueurs, mineurs, faux positifs signalés.",
      "Classement des dix domaines les plus demandés.",
      "Aucun graphique n'est envoyé ni reçu : la page fonctionne débranchée.",
    ],
    accent: "from-citron-500/25 to-emerald-500/10",
    status: "Phase 2",
  },
  {
    id: "regles",
    label: "Règles perso",
    icon: "code",
    title: "Écrivez vos propres règles",
    summary:
      "Un éditeur de texte avec coloration légère, l'aperçu du résultat et un contrôle de syntaxe avant enregistrement. Les règles maison passent avant les listes.",
    bullets: [
      "Syntaxe simple, documentée dans l'application et dans le dépôt.",
      "Test immédiat sur un domaine que vous saisissez.",
      "Fichier enregistré dans votre dossier de session, versionnable dans git.",
    ],
    accent: "from-coral-500/25 to-citron-500/10",
    status: "Phase 2",
  },
  {
    id: "journal",
    label: "Journal",
    icon: "lock",
    title: "Auditable, pas télémétrique",
    summary:
      "Le journal affiche les requêtes réseau observées par l'application, avec l'horodatage, l'action appliquée et la règle déclenchée. C'est la pièce qui rend le logiciel crédible.",
    bullets: [
      "Filtrage par niveau : bloqué, autorisé, en pause.",
      "Copie d'une ligne pour la coller dans un signalement.",
      "Rotation automatique : 7 jours maximum, puis suppression.",
    ],
    accent: "from-emerald-500/25 to-coral-500/10",
    status: "Phase 2",
  },
];

export interface HelpTopic {
  question: string;
  answer: string;
}

export const helpTopics: HelpTopic[] = [
  {
    question: "Ouvrir Bloquepub après l'installation",
    answer:
      "L'installeur crée un raccourci « Bloquepub » dans le menu Démarrer. Vous pouvez aussi double-cliquer sur %LOCALAPPDATA%\\Bloquepub\\Bloquepub.exe. Aucun service n'est ajouté au démarrage de Windows.",
  },
  {
    question: "L'application a-t-elle besoin d'Internet ?",
    answer:
      "Non. Bloquepub démarre un serveur local sur 127.0.0.1 et sert sa propre interface. Internet ne sert qu'à télécharger les listes de filtres et les mises à jour, quand vous le demandez.",
  },
  {
    question: "Mettre Bloquepub en pause sur un site",
    answer:
      "Le tableau de bord contient un interrupteur global, et la section Listes permet d'exclure un domaine. Un site en pause reste consultable tel quel, sans règle appliquée.",
  },
  {
    question: "Signaler une publicité non bloquée",
    answer:
      "Copiez la ligne concernée depuis le Journal, puis envoyez-la via la page Contact avec le sujet « publicité manquée ». Un faux positif se signale de la même manière, sujet « faux positif ».",
  },
  {
    question: "Désinstaller proprement",
    answer:
      "Supprimez le dossier %LOCALAPPDATA%\\Bloquepub et le raccourci du menu Démarrer. Rien d'autre n'a été écrit : ni registre système, ni pilote, ni dossier commun à tous les utilisateurs.",
  },
  {
    question: "Où vont mes données ?",
    answer:
      "Nulle part. Le journal, les règles et les préférences restent dans votre dossier de session. Sur ce site, vos avis sont enregistrés dans le stockage local de votre navigateur et ne sont envoyés à personne.",
  },
];

export interface KeyboardShortcut {
  keys: string;
  action: string;
}

export const keyboardShortcuts: KeyboardShortcut[] = [
  { keys: "Ctrl + K", action: "Rechercher une liste, une règle ou un domaine" },
  { keys: "Alt + 1 à 5", action: "Basculer entre les cinq écrans de l'application" },
  { keys: "Ctrl + ,", action: "Ouvrir les réglages" },
  { keys: "F1", action: "Afficher cette colonne d'aide" },
  { keys: "Échap", action: "Fermer un panneau, un menu ou une fenêtre de dialogue" },
];

export interface SeedReview {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
}

/**
 * Contenu de démonstration : ces avis n'ont pas été écrits par de vraies personnes.
 * Ils servent à montrer l'interface d'évaluation pendant l'exercice universitaire.
 */
export const seedReviews: SeedReview[] = [
  {
    id: "demo-1",
    author: "Camille D.",
    rating: 5,
    title: "Enfin une interface qui explique",
    body: "Le tableau de bord est lisible et le fait que tout reste en local est écrit noir sur blanc. J'apprécie aussi que l'application annonce clairement ce qui n'est pas encore prêt.",
    date: "2026-11-24",
  },
  {
    id: "demo-2",
    author: "Youssef B.",
    rating: 4,
    title: "Rapide, mais le moteur manque encore",
    body: "Installation sans droits administrateur, démarrage en deux secondes. Je teste surtout l'ergonomie pour l'instant : le blocage réel arrive en phase 2, et c'est honnêtement indiqué.",
    date: "2026-11-19",
  },
  {
    id: "demo-3",
    author: "Léa M.",
    rating: 5,
    title: "Le code est vraiment ouvert",
    body: "J'ai lu les règles de filtrage dans l'éditeur avant de les activer. Pouvoir vérifier soi-même ce qu'un bloqueur promet, c'est la raison pour laquelle j'utilise des logiciels libres.",
    date: "2026-11-12",
  },
  {
    id: "demo-4",
    author: "Hamza T.",
    rating: 3,
    title: "Prometteur, à suivre",
    body: "L'application est agréable et le rapport est clair. Il manque encore une extension de navigateur, annoncée « à l'étude ». J'attends cette partie avant de l'utiliser tous les jours.",
    date: "2026-11-05",
  },
  {
    id: "demo-5",
    author: "Nolwenn R.",
    rating: 4,
    title: "Pensé pour les débutants",
    body: "La colonne d'aide répond à mes questions sur la pause et la désinstallation. Dommage que le SmartScreen affiche un avertissement, mais le binaire n'est pas signé et c'est logique pour un projet d'étude.",
    date: "2026-10-28",
  },
];
