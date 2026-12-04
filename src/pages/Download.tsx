import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { Button, buttonClasses } from "../components/Button";
import { Icon } from "../components/Icon";
import { Reveal, SectionHeading } from "../components/Reveal";
import { desktopApp } from "../data/desktopApp";
import { installSteps, platforms, type PlatformId } from "../data/platforms";
import { useDetectedOs } from "../lib/useDetectedOs";
import { usePageMeta } from "../lib/seo";

export function Download() {
  usePageMeta({
    title: "Télécharger un bloqueur libre pour votre système",
    description:
      "Windows, macOS, GNU/Linux, Android, iOS ou navigateur : découvrez un bloqueur de publicités open source réel pour chaque plateforme, avec liens officiels et code source.",
    path: "/telechargement",
  });

  const detectedOs = useDetectedOs();
  const [activeId, setActiveId] = useState<PlatformId>("windows");
  const [manuallySelected, setManuallySelected] = useState(false);
  const tabRefs = useRef<Partial<Record<PlatformId, HTMLButtonElement | null>>>({});

  useEffect(() => {
    if (detectedOs && !manuallySelected) {
      setActiveId(detectedOs);
    }
  }, [detectedOs, manuallySelected]);

  const selectPlatform = (id: PlatformId) => {
    setActiveId(id);
    setManuallySelected(true);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") {
      return;
    }
    event.preventDefault();
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % platforms.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + platforms.length) % platforms.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = platforms.length - 1;
    const nextPlatform = platforms[nextIndex];
    if (!nextPlatform) return;
    selectPlatform(nextPlatform.id);
    tabRefs.current[nextPlatform.id]?.focus();
  };

  const activePlatform = platforms.find((platform) => platform.id === activeId) ?? platforms[0];
  const detectedPlatform = detectedOs ? platforms.find((platform) => platform.id === detectedOs) : undefined;
  const project = activePlatform.project;

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-white/70 dark:border-white/10 dark:bg-white/[0.02]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 right-1/4 h-72 w-[34rem] rounded-full bg-cyan-400/10 blur-3xl" />
        </div>
        <div className="container-page relative py-16 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
            Téléchargement
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Téléchargez un vrai bloqueur libre.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Deux choses se téléchargent ici. Les bloqueurs, d'abord : chaque bouton mène à un projet open source réel,
            gratuit et maintenu, et le fichier part directement de son site ou de son dépôt officiel. L'application de
            démonstration ensuite, plus bas : Rempart.exe, ce site emballé dans une fenêtre Windows.
          </p>
          <p className="mt-6 inline-flex items-start gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs font-medium leading-relaxed text-amber-800 dark:text-amber-300">
            <Icon name="external" className="mt-0.5 size-3.5 shrink-0" />
            <span>
              Les liens des bloqueurs pointent vers les sites officiels de projets libres (AdGuard Home, AdAway, uBlock
              Origin, AdGuard pour iOS) : rien n'est hébergé ici, le fichier part toujours de sa source officielle. Le
              seul binaire publié par ce projet est Rempart.exe, la vitrine hors ligne : il affiche ce site, il ne bloque rien.
            </span>
          </p>
        </div>
      </section>

      <section className="container-page py-14 sm:py-16">
        <div
          role="tablist"
          aria-label="Choisir une plateforme"
          className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-1.5 sm:flex-wrap dark:border-white/10 dark:bg-slate-900/60"
        >
          {platforms.map((platform, index) => {
            const selected = platform.id === activeId;
            return (
              <button
                key={platform.id}
                ref={(element) => {
                  tabRefs.current[platform.id] = element;
                }}
                type="button"
                role="tab"
                id={`onglet-${platform.id}`}
                aria-selected={selected}
                aria-controls={`panneau-${platform.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectPlatform(platform.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  selected
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
                }`}
              >
                <Icon name={platform.icon} className="size-4" />
                {platform.label}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400" aria-live="polite">
          {detectedPlatform
            ? `Système détecté : ${detectedPlatform.label}. Vous pouvez choisir une autre plateforme à tout moment.`
            : "Sélectionnez la plateforme correspondant à votre appareil."}
        </p>

        <div
          role="tabpanel"
          id={`panneau-${activePlatform.id}`}
          aria-labelledby={`onglet-${activePlatform.id}`}
          tabIndex={0}
          className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]"
        >
          <div className="card-surface p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
              Recommandé pour {activePlatform.label}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Icon name={activePlatform.icon} className="size-6" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                  {project.name}
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">{project.tagline}</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>

            <ul className="mt-6 space-y-3">
              {activePlatform.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <Icon name="checkCircle" className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 rounded-xl border border-slate-200 p-4 dark:border-white/10">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Configuration requise
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {activePlatform.requirements.map((requirement) => (
                  <li key={requirement} className="flex gap-2.5">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-slate-400" />
                    {requirement}
                  </li>
                ))}
              </ul>
            </div>

            {project.note ? (
              <p className="mt-5 flex items-start gap-2 rounded-xl bg-slate-100 px-4 py-3 text-xs leading-relaxed text-slate-600 dark:bg-white/5 dark:text-slate-400">
                <Icon name="alert" className="mt-0.5 size-3.5 shrink-0" />
                {project.note}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-6">
            <div className="card-surface p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">Fiche du projet</p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <Icon name="code" className="size-3.5" />
                  Open source
                </span>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">Licence</dt>
                  <dd className="font-medium text-slate-900 dark:text-white">{project.license}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">Site officiel</dt>
                  <dd>
                    <a
                      href={project.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      Visiter
                      <Icon name="external" className="size-3.5" />
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-slate-200 pt-3 dark:border-white/10">
                  <dt className="text-slate-500 dark:text-slate-400">Code source</dt>
                  <dd>
                    <a
                      href={project.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      GitHub
                      <Icon name="external" className="size-3.5" />
                    </a>
                  </dd>
                </div>
              </dl>

              <a
                href={project.direct ?? project.download}
                target={project.direct ? undefined : "_blank"}
                rel="noopener noreferrer"
                className={buttonClasses("primary", "lg", "mt-6 w-full")}
              >
                <Icon name="download" className="size-5" />
                {project.downloadLabel}
                <span className="sr-only">
                  {project.direct
                    ? " (téléchargement direct depuis la source officielle)"
                    : " (ouvre un site externe dans un nouvel onglet)"}
                </span>
              </a>

              {project.direct && project.directNote ? (
                <p className="mt-3 flex items-start gap-2 rounded-xl bg-emerald-500/5 px-4 py-3 text-xs leading-relaxed text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300">
                  <Icon name="download" className="mt-0.5 size-3.5 shrink-0" />
                  {project.directNote}
                </p>
              ) : null}

              {project.stores ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stores.map((store) => (
                    <a
                      key={store.url}
                      href={store.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonClasses("secondary", "sm", "flex-1")}
                    >
                      {store.label}
                      <Icon name="external" className="size-3.5" />
                    </a>
                  ))}
                </div>
              ) : null}

              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                <Icon name="alert" className="mt-0.5 size-3.5 shrink-0" />
                Lien externe : vérifiez toujours l'adresse du site avant de télécharger un fichier.
              </p>
            </div>

            <div className="card-surface p-6">
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">Un problème à l'installation ?</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                La FAQ couvre les cas les plus fréquents. Sinon, écrivez-moi : je réponds en général sous 48 heures.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  to="/faq"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                  Consulter la FAQ
                  <Icon name="arrowRight" className="size-4" />
                </Link>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                  ·
                </span>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
                >
                  Contacter l'auteur du projet
                  <Icon name="mail" className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div id="application-windows" className="card-surface grid gap-8 p-8 sm:p-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
              Application de démonstration
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Télécharger l'application Windows
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">{desktopApp.description}</p>
            <ul className="mt-6 space-y-3">
              {desktopApp.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <Icon name="checkCircle" className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-800 dark:text-amber-300">
              <Icon name="alert" className="mt-0.5 size-3.5 shrink-0" />
              {desktopApp.honesty}
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-slate-200 p-6 dark:border-white/10">
              <dl className="grid grid-cols-2 gap-4 text-sm">
                {[
                  ["Fichier", desktopApp.archive],
                  ["Taille", desktopApp.size],
                  ["Licence", desktopApp.license],
                  ["Système", desktopApp.system],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</dt>
                    <dd className="mt-1 break-words font-medium text-slate-900 dark:text-white">{value}</dd>
                  </div>
                ))}
              </dl>

              <a href={desktopApp.download} className={buttonClasses("primary", "lg", "mt-6 w-full")}>
                <Icon name="download" className="size-5" />
                Télécharger {desktopApp.archive}
                <span className="sr-only"> ({desktopApp.size}, contient {desktopApp.executable})</span>
              </a>

              <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{desktopApp.warning}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={desktopApp.releases}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses("secondary", "sm", "flex-1")}
                >
                  Autres versions
                  <Icon name="external" className="size-3.5" />
                </a>
                <a
                  href={desktopApp.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses("secondary", "sm", "flex-1")}
                >
                  Code source
                  <Icon name="code" className="size-3.5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Installation en trois étapes
              </h3>
              <ol className="mt-4 space-y-3">
                {desktopApp.steps.map((step, index) => (
                  <li key={step} className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 font-display text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white/70 py-16 dark:border-white/10 dark:bg-white/[0.02]">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Installation"
              title="Trois étapes, aucun compte"
              description="Le même parcours quel que soit le projet choisi. Restez sur les canaux officiels et gardez vos filtres à jour."
            />
          </Reveal>
          <ol className="mt-10 grid gap-6 sm:grid-cols-3">
            {installSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 80}>
                <li className="card-surface h-full p-6">
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-emerald-500 font-display text-sm font-semibold text-slate-950">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{step.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="card-surface flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Vous préférez compiler vous-même ?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Chaque projet listé publie son code, sa licence et ses instructions de compilation dans son dépôt. C'est
              la meilleure façon de vérifier ce que vous installez — et l'esprit du logiciel libre.
            </p>
          </div>
          <Button to="/projet" variant="secondary">
            Découvrir le projet
            <Icon name="arrowRight" className="size-4" />
          </Button>
        </div>
      </section>
    </>
  );
}
