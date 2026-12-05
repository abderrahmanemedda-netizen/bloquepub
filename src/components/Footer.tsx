import { Link } from "react-router-dom";
import { author } from "../data/author";
import { site } from "../data/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

interface FooterLink {
  label: string;
  to: string;
  external?: boolean;
}

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Produit",
    links: [
      { label: "Aperçu de l'application", to: "/application" },
      { label: "Fonctionnalités", to: "/fonctionnalites" },
      { label: "Téléchargement", to: "/telechargement" },
      { label: "Tarifs", to: "/tarifs" },
    ],
  },
  {
    title: "Projet",
    links: [
      { label: "Le projet", to: "/projet" },
      { label: "Profil de l'auteur", to: "/profil" },
      { label: "Profil GitHub", to: author.profile, external: true },
      { label: "Questions fréquentes", to: "/faq" },
      { label: "Me contacter", to: "/contact" },
    ],
  },
  {
    title: "Aide",
    links: [
      { label: "Colonne d'aide et raccourcis", to: "/application#aide" },
      { label: "Donner mon avis", to: "/application#avis" },
      { label: "Signaler un faux positif", to: "/contact?sujet=faux-positif" },
      { label: "Signaler une publicité manquée", to: "/contact?sujet=pub-manquee" },
      { label: "Licence GNU GPL-3.0", to: "https://www.gnu.org/licenses/gpl-3.0.fr.html", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-white/10 dark:bg-slate-950">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" className="inline-flex rounded-lg" aria-label="Bloquepub — retour à l'accueil">
            <Logo />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {site.tagline} Filtrage local, aucune télémétrie, code source entièrement auditable.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/15 dark:text-slate-300">
            <Icon name="lock" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            Publié sous licence {site.license}
          </p>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">{column.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.to}
                      className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-300"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label}
                      <Icon name="external" className="size-3.5" />
                      <span className="sr-only">(nouvelle fenêtre)</span>
                    </a>
                  ) : (
                    <Link
                      to={link.to}
                      className="text-sm text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-300"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 dark:border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:text-slate-400">
          <p>
            Bloquepub — projet individuel du module Logiciel libre. Aucune donnée personnelle n'est collectée sur
            ce site.
          </p>
          <p>Réalisation pédagogique : Bloquepub.exe est une vitrine hors ligne, pas un bloqueur.</p>
        </div>
      </div>
    </footer>
  );
}
