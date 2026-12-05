import { Button, buttonClasses } from "../components/Button";
import { Icon } from "../components/Icon";
import { Reveal, SectionHeading } from "../components/Reveal";
import { desktopApp } from "../data/desktopApp";
import { installSteps, platforms } from "../data/platforms";
import { useDetectedOs } from "../lib/useDetectedOs";
import { usePageMeta } from "../lib/seo";

const statusStyles: Record<string, string> = {
  Disponible: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  "En développement": "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  "À l'étude": "bg-slate-500/10 text-slate-600 dark:text-slate-300",
};

const requirements = [
  "Windows 10 ou 11, 64 bits",
  "Environ 400 Mo d'espace disque après extraction",
  "Connexion internet pendant le téléchargement, plus ensuite",
  "Aucun droit administrateur : Bloquepub s'installe dans votre session",
];

export function Download() {
  usePageMeta({
    title: "Installer Bloquepub pour Windows",
    description:
      "Téléchargez l'installeur Bloquepub : vérification SHA-256 de l'archive, extraction dans votre session, raccourci dans le menu Démarrer. État d'avancement et disponibilité par plateforme.",
    path: "/telechargement",
  });

  const detectedOs = useDetectedOs();

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-white/70 dark:border-white/10 dark:bg-white/[0.02]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 right-1/4 h-72 w-[34rem] rounded-full bg-cyan-400/10 blur-3xl" />
        </div>
        <div className="container-page relative py-16 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
            Installation
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Installez Bloquepub sur votre ordinateur.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Un seul fichier, <span className="font-mono text-base">{desktopApp.setup}</span> : il va chercher la
            dernière archive publiée, vérifie son empreinte SHA-256, l'extrait dans votre session et crée le raccourci.
            Le site que vous consultez est exactement ce qui s'installe.
          </p>
          <p className="mt-6 flex items-start gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs font-medium leading-relaxed text-amber-800 dark:text-amber-300">
            <Icon name="alert" className="mt-0.5 size-3.5 shrink-0" />
            <span>{desktopApp.status}</span>
          </p>
          {detectedOs && detectedOs !== "windows" ? (
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
              Système détecté : {platforms.find((platform) => platform.id === detectedOs)?.label}. Seule la version
              Windows s'installe aujourd'hui — l'état d'avancement des autres plateformes est indiqué plus bas.
            </p>
          ) : null}
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="card-surface p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Ce que fait l'installeur
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{desktopApp.description}</p>

            <ol className="mt-7 space-y-5">
              {installSteps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 font-display text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 rounded-xl border border-slate-200 p-4 dark:border-white/10">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Configuration requise
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {requirements.map((requirement) => (
                  <li key={requirement} className="flex gap-2.5">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-slate-400" />
                    {requirement}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="card-surface p-6 sm:p-8">
              <dl className="grid grid-cols-2 gap-4 text-sm">
                {[
                  ["Installeur", desktopApp.setup],
                  ["Archive", desktopApp.archive],
                  ["Taille", desktopApp.size],
                  ["Dossier", desktopApp.installDir],
                  ["Licence", desktopApp.license],
                  ["Système", desktopApp.system],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</dt>
                    <dd className="mt-1 break-words font-medium text-slate-900 dark:text-white">{value}</dd>
                  </div>
                ))}
              </dl>

              <a href={desktopApp.setupDownload} className={buttonClasses("primary", "lg", "mt-6 w-full")}>
                <Icon name="download" className="size-5" />
                Installer Bloquepub
                <span className="sr-only"> (télécharge {desktopApp.setup}, puis installe l'application)</span>
              </a>

              <a
                href={desktopApp.archiveDownload}
                className={buttonClasses("secondary", "md", "mt-3 w-full")}
              >
                <Icon name="download" className="size-4" />
                Télécharger l'archive seule ({desktopApp.size})
              </a>

              <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{desktopApp.warning}</p>
              <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                <Icon name="alert" className="mt-0.5 size-3.5 shrink-0" />
                {desktopApp.manualNote}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-200 pt-5 dark:border-white/10">
                <a
                  href={desktopApp.releases}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses("ghost", "sm", "flex-1")}
                >
                  Versions publiées
                  <Icon name="external" className="size-3.5" />
                </a>
                <a
                  href={desktopApp.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses("ghost", "sm", "flex-1")}
                >
                  Code source
                  <Icon name="code" className="size-3.5" />
                </a>
              </div>
            </div>

            <div className="card-surface p-6">
              <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                Un problème à l'installation ?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                La FAQ couvre les cas les plus fréquents. Sinon, écrivez-moi : je réponds en général sous 48 heures.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button to="/faq" variant="ghost" size="sm">
                  Consulter la FAQ
                  <Icon name="arrowRight" className="size-4" />
                </Button>
                <Button to="/contact" variant="ghost" size="sm">
                  Écrire à l'auteur du projet
                  <Icon name="mail" className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white/70 py-16 dark:border-white/10 dark:bg-white/[0.02] sm:py-20">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Disponibilité"
              title="Où Bloquepub en est, plateforme par plateforme"
              description="Un seul produit, un seul dépôt. Les statuts reflètent l'avancement réel du projet, pas une promesse commerciale."
            />
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {platforms.map((platform, index) => (
              <Reveal key={platform.id} delay={(index % 3) * 70}>
                <li className="card-surface flex h-full flex-col gap-3 p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                      <Icon name={platform.icon} className="size-4 text-slate-400" />
                      {platform.label}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${statusStyles[platform.status] ?? ""}`}
                    >
                      {platform.status}
                    </span>
                  </div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {platform.engine}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{platform.note}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="card-surface flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Vous préférez compiler vous-même ?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Le dépôt contient tout : sources de l'interface, script d'assemblage de l'application et script
              d'installeur. <span className="font-mono">npm install</span>, puis{" "}
              <span className="font-mono">npm run app:release</span> produit la même archive que celle publiée.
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
