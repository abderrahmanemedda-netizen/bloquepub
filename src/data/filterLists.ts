export const filterCategories = [
  "Toutes",
  "Publicité",
  "Pistage",
  "Sécurité",
  "Confort",
  "Famille",
  "Régional",
] as const;

export type FilterCategory = (typeof filterCategories)[number];

export interface FilterList {
  id: string;
  name: string;
  category: Exclude<FilterCategory, "Toutes">;
  rules: number;
  description: string;
  defaultEnabled: boolean;
}

export const filterLists: FilterList[] = [
  {
    id: "base",
    name: "Base générale Bloquepub",
    category: "Publicité",
    rules: 84200,
    description: "Règles fondamentales couvrant les régies publicitaires les plus répandues.",
    defaultEnabled: true,
  },
  {
    id: "sponsors",
    name: "Contenus sponsorisés",
    category: "Publicité",
    rules: 12430,
    description: "Masque les articles et billets sponsorisés injectés dans les fils d'actualité.",
    defaultEnabled: true,
  },
  {
    id: "video-ads",
    name: "Publicités vidéo",
    category: "Publicité",
    rules: 3980,
    description: "Blocage des pré-rolls et des bannières incrustées sur les lecteurs vidéo.",
    defaultEnabled: true,
  },
  {
    id: "trackers",
    name: "Anti-pistage renforcé",
    category: "Pistage",
    rules: 61500,
    description: "Scripts de mesure d'audience, pixels publicitaires et balises de reciblage.",
    defaultEnabled: true,
  },
  {
    id: "social",
    name: "Widgets réseaux sociaux",
    category: "Pistage",
    rules: 7200,
    description: "Boutons de partage et iframes qui suivent votre navigation hors des réseaux.",
    defaultEnabled: false,
  },
  {
    id: "fingerprint",
    name: "Anti-empreinte navigateur",
    category: "Pistage",
    rules: 2150,
    description: "Neutralise les scripts qui tentent d'identifier votre appareil par sa configuration.",
    defaultEnabled: true,
  },
  {
    id: "malware",
    name: "Domaines malveillants",
    category: "Sécurité",
    rules: 187400,
    description: "Hameçonnage, faux logiciels et domaines de diffusion de programmes indésirables.",
    defaultEnabled: true,
  },
  {
    id: "crypto",
    name: "Anti-cryptominage",
    category: "Sécurité",
    rules: 1840,
    description: "Bloque les mineurs de cryptomonnaies exécutés dans le navigateur.",
    defaultEnabled: true,
  },
  {
    id: "annoyances",
    name: "Éléments gênants",
    category: "Confort",
    rules: 9860,
    description: "Bandes de cookies, fenêtres de notification et bannières d'application.",
    defaultEnabled: false,
  },
  {
    id: "video-clean",
    name: "Nettoyage des lecteurs vidéo",
    category: "Confort",
    rules: 1120,
    description: "Retire les surimpressions promotionnelles au-dessus des lecteurs.",
    defaultEnabled: false,
  },
  {
    id: "kids",
    name: "Filtre familial",
    category: "Famille",
    rules: 15200,
    description: "Liste de contenus inadaptés aux enfants, activable par profil.",
    defaultEnabled: false,
  },
  {
    id: "fr",
    name: "Publicités — France",
    category: "Régional",
    rules: 6480,
    description: "Régies et sites français, avec règles adaptées aux portails d'information locaux.",
    defaultEnabled: false,
  },
  {
    id: "be-ch",
    name: "Publicités — Belgique et Suisse",
    category: "Régional",
    rules: 3120,
    description: "Couverture des régies francophones de Belgique et de Suisse romande.",
    defaultEnabled: false,
  },
  {
    id: "ca",
    name: "Publicités — Canada francophone",
    category: "Régional",
    rules: 2740,
    description: "Sites d'actualité et plateformes québécoises.",
    defaultEnabled: false,
  },
];
