import { useEffect, useState } from "react";
import { Button } from "../components/Button";
import { Icon } from "../components/Icon";
import { Reveal, SectionHeading } from "../components/Reveal";
import {
  contributionSteps,
  freedoms,
  packageSnippet,
  responsibilities,
  roadmap,
  stack,
} from "../data/project";
import { site } from "../data/site";
import { usePageMeta } from "../lib/seo";

const statusStyles: Record<string, string> = {
  Terminé: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  "En cours": "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  Prévu: "bg-slate-500/10 text-slate-600 dark:text-slate-300",
};

export function Project() {
  usePageMeta({
    title: "Le projet — étude de cas d'un bloqueur libre",
    description:
      "L'histoire, les choix techniques et la feuille de route de Bloquepub, un projet individuel réalisé dans le cadre du module Logiciel libre.",
    path: "/projet",
  });

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(packageSnippet);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-white/70 dark:border-white/10 dark:bg-white/[0.02]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/3 h-72 w-[34rem] rounded-full bg-emerald-400/10 blur-3xl" />
        </div>
        <div className="container-page relative grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300">
              <Icon name="code" className="size-3.5" />
              Module Logiciel libre · projet individuel
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Un bloqueur de publicités, libre de bout en bout.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Bloquepub est une étude de cas menée par un seul étudiant : concevoir un produit complet — site vitrine,
              applications, listes de filtres — sans jamais abandonner les principes du logiciel libre.
            </p>
          </div>

          <dl className="card-surface grid grid-cols-2 gap-x-6 gap-y-4 p-6 text-sm">
            {[
              ["Type", "Projet individuel"],
              ["Licence", site.license],
              ["Interface", "React 19 · TypeScript"],
              ["Livrables", "Site vitrine + application"],
              ["Périmètre", "Conception, développement, tests"],
              ["Hébergement", "Local / statique"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</dt>
                <dd className="mt-1 font-medium text-slate-900 dark:text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Le contexte"
              title="Pourquoi un bloqueur de publicités ?"
            />
          </Reveal>
          <div className="space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            <p>
              Le module Logiciel libre demandait de choisir un logiciel existant, de comprendre son fonctionnement et
              d'en proposer une présentation complète. J'ai retenu les bloqueurs de publicités : un domaine technique,
              grand public, où les enjeux de licence et de vie privée sont particulièrement concrets.
            </p>
            <p>
              De cette étude est né Bloquepub, un produit de démonstration mais cohérent : une identité, des pages, une
              grille tarifaire « open core » et un parcours de téléchargement complet. L'objectif pédagogique est
              double — pratiquer le développement web moderne et savoir expliquer, à un public non technique, ce que
              « libre » signifie réellement.
            </p>
            <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-900 dark:text-amber-200">
              <strong className="font-semibold">Cadre du travail :</strong> réalisation pédagogique. Le seul binaire
              distribué est l'application de démonstration — ce site compilé puis emballé dans Electron. Aucun service
              de facturation et aucun serveur réel ne sont associés au projet.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white/70 py-16 dark:border-white/10 dark:bg-white/[0.02] sm:py-20">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Philosophie"
              title="Les quatre libertés, appliquées"
              description="Un logiciel est libre lorsqu'il garantit ces libertés à chaque utilisateur, pas seulement aux développeurs d'origine."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {freedoms.map((freedom, index) => (
              <Reveal key={freedom.title} delay={index * 70}>
                <article className="card-surface flex h-full gap-4 p-6">
                  <span className="font-display text-2xl font-semibold text-emerald-500/60">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      Liberté {freedom.lead}{freedom.title.toLowerCase()}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {freedom.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Technologies"
            title="Une pile simple, moderne et documentée"
            description="Chaque brique est choisie pour être compréhensible par de nouveaux contributeurs et maintenable sur la durée."
          />
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((item, index) => (
            <Reveal key={item.name} delay={(index % 3) * 60}>
              <li className="card-surface flex h-full flex-col gap-1 p-5">
                <span className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {item.name}
                </span>
                <span className="text-sm text-slate-600 dark:text-slate-400">{item.role}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="border-y border-slate-200 bg-white/70 py-16 dark:border-white/10 dark:bg-white/[0.02] sm:py-20">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Feuille de route"
              title="Quatre phases, un fil conducteur"
              description="Un avancement documenté phase par phase, revu à chaque jalon du projet."
            />
          </Reveal>
          <ol className="mx-auto mt-10 max-w-3xl">
            {roadmap.map((step, index) => (
              <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
                {index < roadmap.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-[15px] top-8 h-full w-px bg-slate-200 dark:bg-white/10"
                  />
                ) : null}
                <span className="relative z-10 mt-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-600 dark:border-white/15 dark:bg-slate-900 dark:text-slate-300">
                  {index + 1}
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">{step.title}</h3>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
                      {step.period}
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${statusStyles[step.status] ?? ""}`}>
                      {step.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Réalisation"
            title="Un étudiant, cinq domaines de responsabilité"
            description="Chaque domaine a été traité individuellement, de la première maquette à la vérification de l'accessibilité."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {responsibilities.map((item, index) => (
            <Reveal key={item.area} delay={(index % 3) * 60}>
              <article className="card-surface flex h-full gap-4 p-5">
                <span className="font-display text-sm font-semibold text-emerald-500/70">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">{item.area}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white/70 py-16 dark:border-white/10 dark:bg-white/[0.02] sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
              Contribuer
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Le projet accueille les contributions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Code, traductions, documentation ou listes de filtres : toute aide est utile. Le processus est volontairement
              simple et transparent.
            </p>
            <ol className="mt-6 space-y-4">
              {contributionSteps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 font-display text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-medium text-slate-900 dark:text-white">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="card-surface overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-white/10">
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">terminal</span>
              <button
                type="button"
                onClick={copySnippet}
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
              >
                <Icon name="copy" className="size-3.5" />
                {copied ? "Copié" : "Copier"}
              </button>
            </div>
            <pre className="overflow-x-auto p-5 text-[13px] leading-relaxed text-slate-200 dark:text-slate-200">
              <code>{packageSnippet}</code>
            </pre>
            <p className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
              Adresse de dépôt fournie à titre d'exemple dans le cadre du rendu pédagogique.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="card-surface grid gap-8 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Licence {site.license}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              La licence publique générale GNU garantit que toute version dérivée reste libre : le code source doit être
              fourni, les modifications partagées sous la même licence, et aucune garantie n'est offerte. C'est ce
              « copyleft » qui protège le projet sur le long terme.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="https://www.gnu.org/licenses/gpl-3.0.fr.html" variant="secondary">
                Lire le texte de la licence
                <Icon name="external" className="size-4" />
              </Button>
              <Button to="/contact?sujet=general" variant="ghost">
                Une question sur la licence ?
              </Button>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-4 text-sm lg:w-64">
            <div className="rounded-xl bg-emerald-500/10 p-4">
              <dt className="text-xs text-emerald-800 dark:text-emerald-300">Copyleft</dt>
              <dd className="mt-1 font-medium text-slate-900 dark:text-white">Garanti</dd>
            </div>
            <div className="rounded-xl bg-slate-100 p-4 dark:bg-white/5">
              <dt className="text-xs text-slate-500 dark:text-slate-400">Garantie</dt>
              <dd className="mt-1 font-medium text-slate-900 dark:text-white">Aucune</dd>
            </div>
            <div className="rounded-xl bg-slate-100 p-4 dark:bg-white/5">
              <dt className="text-xs text-slate-500 dark:text-slate-400">Source</dt>
              <dd className="mt-1 font-medium text-slate-900 dark:text-white">Fourni</dd>
            </div>
            <div className="rounded-xl bg-emerald-500/10 p-4">
              <dt className="text-xs text-emerald-800 dark:text-emerald-300">Usage commercial</dt>
              <dd className="mt-1 font-medium text-slate-900 dark:text-white">Permis</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
