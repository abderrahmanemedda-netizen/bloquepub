export const site = {
  name: "Bloquepub",
  tagline: "Le bloqueur de publicités libre et open source.",
  email: "abderrahmane.medda@esst-sup.com",
  license: "GPL-3.0",
  mission:
    "Bloquepub est né dans le cadre du module Logiciel libre : montrer qu'un outil grand public peut être agréable, efficace et entièrement auditable.",
};

export interface NavItem {
  to: string;
  label: string;
  end?: boolean;
}

export const navItems: NavItem[] = [
  { to: "/", label: "Accueil", end: true },
  { to: "/application", label: "L'app" },
  { to: "/fonctionnalites", label: "Fonctionnalités" },
  { to: "/telechargement", label: "Téléchargement" },
  { to: "/tarifs", label: "Tarifs" },
  { to: "/projet", label: "Le projet" },
  { to: "/profil", label: "Profil" },
  { to: "/faq", label: "FAQ" },
];
