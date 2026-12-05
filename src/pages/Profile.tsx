import { useCallback, useEffect, useState } from "react";
import { buttonClasses, Button } from "../components/Button";
import { Icon } from "../components/Icon";
import { Reveal, SectionHeading } from "../components/Reveal";
import { author } from "../data/author";
import { formatMonth, loadGithubOverview, type GithubOverview } from "../lib/github";
import { usePageMeta } from "../lib/seo";

type State = { status: "loading" } | { status: "ready"; data: GithubOverview } | { status: "error"; reason: string };

const links = [
  { label: "Profil GitHub", href: author.profile, icon: "external" as const, note: "page publique" },
  { label: "Dépôt Bloquepub", href: author.project, icon: "code" as const, note: "source complet" },
  { label: "Versions publiées", href: author.releases, icon: "download" as const, note: "installeur Windows" },
  { label: "Site de l'école", href: author.schoolUrl, icon: "globe" as const, note: "ESST Alger" },
  { label: "Signaler un problème", href: author.issues, icon: "alert" as const, note: "issues publiques" },
];

const path = [
  { when: "2026", what: "Entrée en Licence 1 Mathématiques & Informatique à l'École Supérieure des Sciences et Technologies d'Alger, établissement agréé par le Ministère de l'Enseignement Supérieur et de la Recherche Scientifique." },
  { when: "Module Logiciel libre", what: "Choix d'un bloqueur de publicités comme projet individuel, de la conception à la distribution." },
  { when: "Aujourd'hui", what: "Interface, empaquetage et documentation terminés ; le moteur de filtrage réseau est la phase 2." },
];

export function Profile() {
  usePageMeta({
    title: "Le profil de l'auteur du projet",
    description:
      "Abderrahmane Medda, étudiant en Licence 1 Mathématiques & Informatique à l'ESST d'Alger : profil GitHub, dépôts, ce que fait Bloquepub et ce qui reste à faire.",
    path: "/profil",
  });

  const [state, setState] = useState<State>({ status: "loading" });

  const load = useCallback(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    setState({ status: "loading" });

    loadGithubOverview(controller.signal)
      .then((data) => setState({ status: "ready", data }))
      .catch((error: unknown) =>
        setState({
          status: "error",
          reason: error instanceof Error ? error.message : "requête impossible",
        })
      )
      .finally(() => window.clearTimeout(timeout));

    return controller;
  }, []);

  useEffect(() => {
    const controller = load();
    return () => controller.abort();
  }, [load]);

  const overview = state.status === "ready" ? state.data : null;

  return (
    <>
      <section className="container-page py-14 sm:py-16">
        <Reveal>
          <div className="card-surface grid gap-8 p-7 sm:p-9 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <span className="inline-flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-lagon-500 font-display text-2xl font-semibold text-slate-950">
                {overview ? (
                  <img
                    src={overview.profile.avatar_url}
                    alt=""
                    className="size-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  "AM"
                )}
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                  L'auteur du projet
                </p>
                <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                  {author.name}
                </h1>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  <a
                    href={author.profile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-emerald-700 hover:underline dark:text-emerald-400"
                  >
                    @{author.handle}
                  </a>{" "}
                  · {author.level}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  <a
                    href={author.schoolUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-emerald-700 hover:underline dark:text-emerald-400"
                  >
                    {author.school}
                    <Icon name="external" className="size-3.5" />
                  </a>
                </p>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {author.focus}. Je conçois des projets allant de l'interface jusqu'au binaire installé sur la
                  machine de l'utilisateur, sous licence libre et avec un état d'avancement écrit noir sur blanc.
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-3 self-start">
              {[
                { label: "Dépôts publics", value: overview ? overview.profile.public_repos : "—" },
                { label: "Abonnements", value: overview ? overview.profile.followers : "—" },
                { label: "Abonnements à", value: overview ? overview.profile.following : "—" },
                { label: "Sur GitHub depuis", value: overview ? formatMonth(overview.profile.created_at) : "—" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200 bg-white/70 p-4 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <dt className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-display text-xl font-semibold text-slate-900 capitalize tabular-nums dark:text-white">
                    {state.status === "loading" ? "…" : item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          <Icon name="lock" className="size-3.5 text-emerald-500" />
          Ces chiffres viennent de l'API publique de GitHub : la page interroge <code>api.github.com</code> quand
          vous êtes en ligne, sans envoyer d'identifiant ni de donnée personnelle.
          {state.status === "error" ? (
            <button
              type="button"
              onClick={load}
              className="ml-1 rounded-full border border-slate-300 px-2.5 py-0.5 font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10"
            >
              Réessayer ({state.reason})
            </button>
          ) : null}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={author.profile}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("primary", "lg")}
          >
            <Icon name="external" className="size-4" />
            Ouvrir le profil sur GitHub
          </a>
          <Button to="/application" variant="secondary" size="lg">
            <Icon name="monitor" className="size-4" />
            Visiter l'application
          </Button>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white/70 py-16 dark:border-white/10 dark:bg-white/[0.02]">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="En ligne"
              title="Ce que je publie"
              description="Les dépôts visibles sur mon compte, récupérés à la volée depuis GitHub. Un dépôt de profil et le projet principal."
            />
          </Reveal>

          {state.status === "loading" ? (
            <p className="mt-10 text-sm text-slate-500 dark:text-slate-400">Chargement des dépôts…</p>
          ) : null}

          {state.status === "error" ? (
            <div className="mt-10 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm text-amber-900 dark:text-amber-200">
              <p className="font-medium">Les dépôts n'ont pas pu être chargés.</p>
              <p className="mt-1 leading-relaxed">
                L'application fonctionne hors ligne : sans connexion, ou si GitHub limite les requêtes anonymes,
                cette liste reste vide. Les liens ci-dessous fonctionnent dès que vous avez accès à github.com.
              </p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-amber-500/30 bg-white/60 px-3.5 py-2 font-medium text-amber-950 transition-colors hover:bg-white dark:bg-white/5 dark:text-amber-100 dark:hover:bg-white/10"
                    >
                      <Icon name={link.icon} className="size-4" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {overview ? (
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {overview.repositories.map((repository, index) => (
                <Reveal key={repository.name} delay={index * 70}>
                  <li>
                    <a
                      href={repository.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-surface flex h-full flex-col p-5 transition-colors hover:border-emerald-500/40"
                    >
                      <span className="flex items-center gap-2">
                        <Icon name="code" className="size-4 text-emerald-600 dark:text-emerald-400" />
                        <span className="font-display text-base font-semibold text-slate-900 dark:text-white">
                          {repository.name}
                        </span>
                      </span>
                      <span className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {repository.description || "Dépôt sans description."}
                      </span>
                      <span className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                        {repository.language ? (
                          <span className="inline-flex items-center gap-1.5">
                            <span className="size-2 rounded-full bg-emerald-500" />
                            {repository.language}
                          </span>
                        ) : null}
                        <span className="inline-flex items-center gap-1.5">
                          <Icon name="star" className="size-3.5" />
                          {repository.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Icon name="clock" className="size-3.5" />
                          {formatMonth(repository.pushed_at)}
                        </span>
                      </span>
                    </a>
                  </li>
                </Reveal>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Parcours"
              title="Étudiant à l'ESST, projet mené seul"
              description="Bloquepub est un travail individuel du module Logiciel libre : un outil grand public, auditable de bout en bout."
            />
            <ol className="mt-8 space-y-5">
              {path.map((step) => (
                <li key={step.when} className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-7 shrink-0 items-center rounded-full bg-emerald-500/10 px-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    {step.when}
                  </span>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{step.what}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={80}>
            <div className="card-surface p-6">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Le dépôt de profil
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Un dépôt porte le même nom que mon compte : son README s'affiche en haut de ma page publique. Il
                résume les études, la pile technique utilisée ici et la feuille de route réelle du bloqueur.
              </p>
              <ul className="mt-5 space-y-2 text-sm">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-emerald-700 hover:underline dark:text-emerald-400"
                    >
                      <Icon name={link.icon} className="size-4" />
                      {link.label}
                      <span className="text-xs text-slate-500 dark:text-slate-400">— {link.note}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
