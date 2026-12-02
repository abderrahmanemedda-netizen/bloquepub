export interface Plan {
  id: string;
  name: string;
  tagline: string;
  monthly: number;
  annual: number;
  annualTotal: number;
  highlight?: boolean;
  badge?: string;
  cta: string;
  features: string[];
}

export const plans: Plan[] = [
  {
    id: "libre",
    name: "Libre",
    tagline: "L'essentiel du blocage, pour toujours.",
    monthly: 0,
    annual: 0,
    annualTotal: 0,
    cta: "Télécharger",
    features: [
      "Blocage réseau et cosmétique",
      "8 listes de filtres au choix",
      "1 appareil",
      "Rapports locaux",
      "Support communautaire",
    ],
  },
  {
    id: "famille",
    name: "Famille",
    tagline: "Toutes les listes, jusqu'à 5 appareils.",
    monthly: 4.99,
    annual: 3.99,
    annualTotal: 47.9,
    highlight: true,
    badge: "Le plus choisi",
    cta: "Choisir Famille",
    features: [
      "Tout l'offre Libre",
      "26 listes de filtres, mises à jour chaque jour",
      "Bouclier familial et profils",
      "5 appareils synchronisés",
      "Support prioritaire par courriel",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Pour les foyers connectés et les indépendants.",
    monthly: 9.99,
    annual: 7.99,
    annualTotal: 95.9,
    cta: "Choisir Pro",
    features: [
      "Tout l'offre Famille",
      "Appareils illimités",
      "Accès anticipé aux versions de test",
      "Export automatisé des rapports",
      "Support sous 24 h ouvrées",
    ],
  },
];

export interface PlanComparisonRow {
  label: string;
  libre: string | boolean;
  famille: string | boolean;
  pro: string | boolean;
}

export const planComparison: PlanComparisonRow[] = [
  { label: "Appareils", libre: "1", famille: "5", pro: "Illimité" },
  { label: "Listes de filtres", libre: "8", famille: "26", pro: "26 + personnalisées" },
  { label: "Bouclier familial", libre: false, famille: true, pro: true },
  { label: "Synchronisation chiffrée", libre: false, famille: true, pro: true },
  { label: "Export des rapports", libre: false, famille: "Manuel", pro: "Automatique" },
  { label: "Support", libre: "Communauté", famille: "Prioritaire", pro: "Sous 24 h" },
];
