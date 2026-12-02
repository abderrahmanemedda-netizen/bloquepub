export const site = {
  name: "Rempart",
  tagline: "Le bloqueur de publicités libre et open source.",
  email: "contact@rempart.example",
  license: "GPL-3.0",
  mission:
    "Rempart est né dans le cadre du module Logiciel libre : montrer qu'un outil grand public peut être agréable, efficace et entièrement auditable.",
};

export interface NavItem {
  to: string;
  label: string;
  end?: boolean;
}

export const navItems: NavItem[] = [
  { to: "/", label: "Accueil", end: true },
  { to: "/fonctionnalites", label: "Fonctionnalités" },
  { to: "/telechargement", label: "Téléchargement" },
  { to: "/tarifs", label: "Tarifs" },
  { to: "/projet", label: "Le projet" },
  { to: "/faq", label: "FAQ" },
];
