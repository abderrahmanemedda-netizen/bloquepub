import { useRef, useState, type KeyboardEvent } from "react";
import { AppWindow } from "../components/AppWindow";
import { Accordion } from "../components/Accordion";
import { Button, buttonClasses } from "../components/Button";
import { Icon } from "../components/Icon";
import { LogoMark } from "../components/Logo";
import { Reveal, SectionHeading } from "../components/Reveal";
import { ReviewBoard } from "../components/ReviewBoard";
import { author } from "../data/author";
import { appScreens, helpTopics, keyboardShortcuts } from "../data/appShowcase";
import { desktopApp } from "../data/desktopApp";
import { site } from "../data/site";
import { usePageMeta } from "../lib/seo";

export function Application() {
  usePageMeta({
    title: "L'application, écran par écran",
    description:
      "Visitez l'interface de Bloquepub : tableau de bord, listes de filtres, rapport, règles personnalisées et journal local, avec la colonne d'aide et les avis des utilisateurs.",
    path: "/application",
  });

  const [activeId, setActiveId] = useState(appScreens[0].id);
  const [copied, setCopied] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(
    0,
    appScreens.findIndex((screen) => screen.id === activeId),
  );
  const active = appScreens[activeIndex];

  const focusTab = (index: number) => {
    const next = (index + appScreens.length) % appScreens.length;
    setActiveId(appScreens[next].id);
    tabRefs.current[next]?.focus();
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keys = {
      ArrowRight: () => focusTab(activeIndex + 1),
      ArrowLeft: () => focusTab(activeIndex - 1),
      Home: () => focusTab(0),
      End: () => focusTab(appScreens.length - 1),
    } as const;

    const handler = keys[event.key as keyof typeof keys];
    if (handler) {
      event.preventDefault();
      handler();
    }
  };

  const copyCommand = async () => {
    const command = `curl -LO ${desktopApp.setupDownload}`;
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-white/10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <span className="halo left-[-6rem] top-[-4rem] size-[26rem] animate-aurora bg-emerald-400/25" />
          <span className="halo right-[-4rem] top-10 size-[22rem] animate-aurora bg-lagon-400/20 [animation-delay:-6s]" />
          <span className="halo bottom-[-6rem] left-1/3 size-[20rem] animate-aurora bg-citron-400/20 [animation-delay:-11s]" />
        </div>

        <div className="container-page grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
              <LogoMark className="size-5" />
              L'application
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Bloquepub se visite{" "}
              <span className="gradient-text animate-shimmer">avant de s'installer.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Cinq écrans, un seul logiciel : chaque panneau de l'application Windows est décrit ci-dessous, avec ce
              qui fonctionne déjà dans la version 1.0 et ce qui arrive en phase 2. Pas de capture floutée, pas de
              promesse de blocage tant que le moteur n'existe pas.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/telechargement" size="lg">
                <Icon name="download" className="size-5" />
                Installer Bloquepub
              </Button>
              <Button href="#aide" variant="secondary" size="lg">
                <Icon name="question" className="size-5" />
                Colonne d'aide
              </Button>
            </div>
            <dl className="mt-9 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
              {[
                { term: "Version", detail: desktopApp.version },
                { term: "Licence", detail: desktopApp.license },
                { term: "Fonctionne", detail: "hors ligne" },
              ].map((item) => (
                <div key={item.term}>
                  <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{item.term}</dt>
                  <dd className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <Reveal className="lg:pt-6">
            <div className="card-surface animate-float p-6">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Démarrage de l'application
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Double-cliquez sur le raccourci : Bloquepub lance un serveur local sur{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] dark:bg-white/10">127.0.0.1</code> sur
                un port libre, sert son interface, puis referme ce serveur à la fermeture de la fenêtre.
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  "Aucun compte, aucune télémétrie, aucun service Windows.",
                  "Préférences et journal stockés dans votre session.",
                  "Port réel écrit dans la console de l'application.",
                ].map((line) => (
                  <li key={line} className="flex gap-2 text-slate-600 dark:text-slate-300">
                    <Icon name="bolt" className="mt-0.5 size-4 shrink-0 text-citron-500" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Visite guidée"
          title="Les cinq écrans de Bloquepub"
          description="Utilisez les onglets, ou la barre latérale de l'aperçu. Les flèches ← →, Début et Fin fonctionnent au clavier."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Écrans de l'application">
          {appScreens.map((screen, index) => {
            const isSelected = screen.id === activeId;
            return (
              <button
                key={screen.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`ecran-${screen.id}`}
                aria-selected={isSelected}
                aria-controls={`apercu-${screen.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveId(screen.id)}
                onKeyDown={handleTabKeyDown}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                  isSelected
                    ? "border-transparent bg-slate-900 text-white shadow-lg shadow-emerald-500/20 dark:bg-white dark:text-slate-950"
                    : "border-slate-300 bg-white text-slate-600 hover:border-emerald-500/50 hover:text-slate-900 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                <Icon name={screen.icon} className="size-4" />
                {screen.label}
              </button>
            );
          })}
        </div>

        <div
          id={`apercu-${active.id}`}
          role="tabpanel"
          aria-labelledby={`ecran-${active.id}`}
          tabIndex={0}
          className="mx-auto mt-10 max-w-4xl focus-visible:outline-offset-8"
        >
          <AppWindow screens={appScreens} active={active} onSelect={setActiveId} />
        </div>

        <p className="mx-auto mt-6 flex max-w-3xl items-start gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm leading-relaxed text-amber-900 dark:text-amber-200">
          <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
          <span>{desktopApp.status}</span>
        </p>
      </section>

      <section className="container-page py-14">
        <Reveal>
          <div className="card-surface flex flex-col items-start gap-6 p-6 sm:flex-row sm:items-center sm:p-7">
            <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-lagon-500 font-display text-lg font-semibold text-slate-950">
              AM
            </span>
            <div className="flex-1">
              <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {author.name} — {author.level}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {author.school}. Bloquepub est un travail individuel du module Logiciel libre, mené de l'interface
                jusqu'à l'installeur.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button to="/profil">
                <Icon name="users" className="size-4" />
                Consulter mon profil
              </Button>
              <a
                href={author.profile}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("ghost", "md")}
              >
                <Icon name="external" className="size-4" />
                GitHub
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-slate-200 bg-white/60 py-16 dark:border-white/10 dark:bg-white/[0.02] sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Avis & notes"
            title="Ce que vous en pensez"
            description="Notez l'application et laissez un retour : votre texte reste dans votre navigateur, sous vos yeux, prêt à copier dans le dépôt si vous ouvrez une issue."
          />
          <div className="mt-12">
            <ReviewBoard />
          </div>
        </div>
      </section>

      <section id="aide" className="container-page scroll-mt-24 py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
          <div className="scroll-mt-24">
            <SectionHeading
              align="left"
              eyebrow="Colonne d'aide"
              title="Les questions qui arrivent dans les dix premières minutes"
              description="Réponses courtes, vérifiables dans le code. Si quelque chose manque, la page Contact reste le bon endroit."
            />
            <div className="mt-8">
              <Accordion items={helpTopics} defaultOpen={0} />
            </div>

            <div className="mt-8 card-surface p-6">
              <h3 className="flex items-center gap-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                <Icon name="terminal" className="size-5 text-emerald-600 dark:text-emerald-400" />
                Ligne de commande
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Pour installer sans ouvrir la page Téléchargement, copiez cette ligne dans un terminal Windows :
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-slate-950 px-4 py-3">
                <code className="flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-emerald-300">
                  curl -LO {desktopApp.setupDownload}
                </code>
                <button
                  type="button"
                  onClick={copyCommand}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10"
                >
                  <Icon name={copied ? "check" : "copy"} className="size-3.5" />
                  {copied ? "Copié" : "Copier"}
                </button>
              </div>
            </div>
          </div>

          <aside
            id="raccourcis"
            aria-label="Aide rapide"
            className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start"
          >
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-emerald-500/12 via-white to-lagon-500/12 p-6 dark:border-white/10 dark:from-emerald-500/12 dark:via-slate-900 dark:to-lagon-500/10">
              <h3 className="flex items-center gap-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                <Icon name="grid" className="size-5 text-emerald-600 dark:text-emerald-400" />
                Raccourcis clavier
              </h3>
              <dl className="mt-4 space-y-3">
                {keyboardShortcuts.map((shortcut) => (
                  <div key={shortcut.keys} className="flex items-start gap-3">
                    <dt className="shrink-0 rounded-lg border border-slate-300 bg-white px-2 py-1 font-mono text-[11px] font-semibold text-slate-700 shadow-sm dark:border-white/15 dark:bg-slate-950/60 dark:text-slate-200">
                      {shortcut.keys}
                    </dt>
                    <dd className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">{shortcut.action}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 border-t border-slate-200 pt-5 dark:border-white/10">
                <p className="text-sm font-medium text-slate-900 dark:text-white">Une question reste ouverte ?</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Écrivez à {site.email} ou consultez la FAQ : les réponses y sont remises à jour.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button to="/faq" variant="secondary" size="sm">
                    <Icon name="question" className="size-4" />
                    Parcourir la FAQ
                  </Button>
                  <Button to="/contact" variant="secondary" size="sm">
                    <Icon name="mail" className="size-4" />
                    Me contacter
                  </Button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/15 via-white to-coral-500/10 px-6 py-12 text-center sm:px-12 dark:via-slate-900">
          <span
            aria-hidden="true"
            className="halo left-1/2 top-[-6rem] size-64 -translate-x-1/2 animate-aurora bg-citron-400/25"
          />
          <h2 className="relative font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            L'aperçu vous convient ? Installez-le.
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Un installeur de quelques kilo-octets, une archive vérifiée par empreinte SHA-256, un dossier dans votre
            session. Rien d'autre.
          </p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/telechargement" size="lg">
              <Icon name="download" className="size-5" />
              Télécharger {desktopApp.setup}
            </Button>
            <Button href={desktopApp.repository} variant="secondary" size="lg">
              <Icon name="code" className="size-5" />
              Lire le code source
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
