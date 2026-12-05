import type { IconName } from "../components/Icon";

export interface Feature {
  icon: IconName;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    icon: "shield",
    title: "Blocage à trois étages",
    description:
      "Résolution DNS filtrée, blocage réseau et nettoyage cosmétique : les bannières disparaissent, y compris celles qui s'injectent dans la page.",
  },
  {
    icon: "eyeOff",
    title: "Anti-pistage",
    description:
      "Les scripts de mesure d'audience, empreintes de navigateur et pixels espions sont coupés avant même de charger.",
  },
  {
    icon: "gauge",
    title: "Des pages plus rapides",
    description:
      "Moins de requêtes, moins de scripts : les pages s'affichent plus vite et consomment moins de données mobiles.",
  },
  {
    icon: "users",
    title: "Bouclier familial",
    description:
      "Activez des listes de contenus sensibles par profil, avec un code de protection pour les appareils partagés.",
  },
  {
    icon: "list",
    title: "Listes personnalisables",
    description:
      "Choisissez parmi vingt-six listes maintenues par la communauté, ou importez les vôtres au format de filtrage standard.",
  },
  {
    icon: "chart",
    title: "Rapports transparents",
    description:
      "Un tableau de bord local vous indique ce qui a été bloqué, par site et par catégorie. Rien ne quitte votre appareil.",
  },
];

export interface DeepDive {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  stat: { value: string; label: string };
}

export const deepDives: DeepDive[] = [
  {
    id: "filtrage",
    eyebrow: "Moteur de filtrage",
    title: "Un moteur rapide, écrit pour durer",
    description:
      "Le cœur de Bloquepub compile les listes de filtres en structures compressées chargées en mémoire. Résultat : un blocage en quelques microsecondes, sans ralentir la navigation.",
    bullets: [
      "Compilation incrémentale des règles au démarrage",
      "Compatible avec la syntaxe de filtrage utilisée par les listes communautaires",
      "Mises à jour quotidiennes des listes, signées et vérifiables",
      "Mode strict pour les sites qui détectent les bloqueurs",
    ],
    stat: { value: "< 1 ms", label: "décision de filtrage par requête" },
  },
  {
    id: "vie-privee",
    eyebrow: "Vie privée",
    title: "Zéro télémétrie, par conception",
    description:
      "Bloquepub ne possède pas de serveur d'analyse et n'envoie aucun rapport d'usage. Les statistiques restent sur votre appareil, et vous pouvez les effacer d'un clic.",
    bullets: [
      "Aucun identifiant unique, aucun compte requis",
      "Statistiques stockées localement, exportables en CSV",
      "Listes téléchargées par HTTPS, sans cookie de suivi",
      "Code source intégralement consultable et reproductible",
    ],
    stat: { value: "0", label: "requête d'analyse émise" },
  },
];

export interface ComparisonRow {
  label: string;
  bloquepub: boolean | "partial" | "no";
  builtin: boolean | "partial" | "no";
  proprietary: boolean | "partial" | "no";
}

export const comparisonRows: ComparisonRow[] = [
  { label: "Blocage des publicités vidéo", bloquepub: true, builtin: "partial", proprietary: true },
  { label: "Anti-pistage avancé", bloquepub: true, builtin: "partial", proprietary: true },
  { label: "Listes de filtres personnalisables", bloquepub: true, builtin: "no", proprietary: "partial" },
  { label: "Contrôle parental inclus", bloquepub: true, builtin: "no", proprietary: "partial" },
  { label: "Code source auditable", bloquepub: true, builtin: "no", proprietary: "no" },
  { label: "Aucune télémétrie", bloquepub: true, builtin: "partial", proprietary: "no" },
  { label: "Fonctionne hors navigateur", bloquepub: true, builtin: "no", proprietary: true },
];
