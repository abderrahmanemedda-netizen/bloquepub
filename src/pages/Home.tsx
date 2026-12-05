import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Accordion } from "../components/Accordion";
import { Button } from "../components/Button";
import { Icon } from "../components/Icon";
import { Reveal, SectionHeading, StatCounter } from "../components/Reveal";
import { StarRating } from "../components/StarRating";
import { faqs } from "../data/faq";
import { features } from "../data/features";
import { installSteps, platforms } from "../data/platforms";
import { demoReviews, summarize } from "../lib/reviews";
import { usePageMeta } from "../lib/seo";

const blockedFeed = [
  { domain: "pub.actu-demo.test", type: "Bannière", time: "il y a 2 s" },
  { domain: "mesure.analytics-demo.test", type: "Traqueur", time: "il y a 5 s" },
  { domain: "ads.lecteur-video.test", type: "Vidéo", time: "il y a 9 s" },
  { domain: "pixel.shop-demo.test", type: "Pixel", time: "il y a 14 s" },
];

function ProtectionReport({ blocked }: { blocked: number }) {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2.5rem] bg-emerald-400/10 blur-2xl dark:bg-emerald-500/10"
      />
      <div className="relative">
        <figure className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 p-6 text-white shadow-2xl shadow-slate-950/30 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
              <Icon name="shield" className="size-6" />
            </span>
            <div>
              <p className="font-display text-sm font-semibold">Rapport de protection</p>
              <p className="text-xs text-slate-400">Appareil de démonstration</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
            <span className="size-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
            En direct
          </span>
        </div>

        <p className="mt-6 font-display text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">
          {blocked.toLocaleString("fr-FR")}
        </p>
        <p className="mt-1 text-sm text-slate-400">publicités bloquées cette semaine</p>

        <div className="mt-6">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Efficacité du blocage</span>
            <span className="font-medium text-white">97 %</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10" role="presentation">
            <div className="h-full w-[97%] rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400" />
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <dt className="text-[11px] uppercase tracking-wide text-slate-400">Traqueurs stoppés</dt>
            <dd className="mt-1 font-display text-lg font-semibold tabular-nums">8 431</dd>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <dt className="text-[11px] uppercase tracking-wide text-slate-400">Données économisées</dt>
            <dd className="mt-1 font-display text-lg font-semibold tabular-nums">42,6 Mo</dd>
          </div>
        </dl>

        <div className="mt-6">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Dernières requêtes bloquées</p>
          <ul className="mt-3 space-y-2">
            {blockedFeed.map((entry) => (
              <li
                key={entry.domain}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2"
              >
                <div className="min-w-0">
                  <p className="truncate font-mono text-xs text-slate-200">{entry.domain}</p>
                  <p className="text-[11px] text-slate-500">
                    {entry.type} · {entry.time}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                  Bloqué
                </span>
              </li>
            ))}
          </ul>
        </div>
        </figure>

        <div className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-lg sm:flex dark:border-white/10 dark:bg-slate-900 dark:text-slate-200">
          <Icon name="lock" className="size-4 text-emerald-500" />
          0 requête sortante
        </div>
      </div>

      <figcaption className="mt-8 text-center text-xs text-slate-500 dark:text-slate-500">
        Aperçu de l'interface — données de démonstration.
      </figcaption>
    </div>
  );
}

export function Home() {
  usePageMeta({
    title: "Bloqueur de publicités libre et open source",
    description:
      "Bloquepub bloque les publicités et les traqueurs sur ordinateur et mobile. Gratuit, sans télémétrie, publié sous licence GPL-3.0.",
    path: "/",
  });

  const [blocked, setBlocked] = useState(1_284_932);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setBlocked((value) => value + 2 + Math.floor(Math.random() * 6));
    }, 3500);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[28rem] w-[42rem] -translate-x-1/2 rounded-full bg-emerald-400/20 blur-3xl dark:bg-emerald-500/10" />
          <div className="absolute right-0 top-48 size-72 rounded-full bg-cyan-400/10 blur-3xl" />
        </div>

        <div className="container-page relative grid gap-14 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300">
              <Icon name="sparkle" className="size-3.5" />
              Projet logiciel libre · GPL-3.0
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Naviguez sans publicités, sans pistage, sans compromis.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Bloquepub bloque les publicités et les traqueurs sur tous vos appareils. Un outil libre, gratuit et
              auditable, pensé pour aller vite — et pour respecter votre vie privée par défaut.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button to="/telechargement" size="lg" className="whitespace-nowrap">
                <Icon name="download" className="size-5" />
                Télécharger gratuitement
              </Button>
              <Button to="/fonctionnalites" variant="secondary" size="lg" className="whitespace-nowrap">
                Découvrir les fonctionnalités
                <Icon name="arrowRight" className="size-4" />
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
              {["Sans compte", "Sans télémétrie", "Code source ouvert"].map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Icon name="checkCircle" className="size-4 text-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <Reveal>
            <ProtectionReport blocked={blocked} />
          </Reveal>
        </div>
      </section>

      <section
        aria-label="Plateformes prises en charge"
        className="border-y border-slate-200 bg-white/70 dark:border-white/10 dark:bg-white/[0.02]"
      >
        <div className="container-page flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Un seul produit, qui vise les systèmes que vous utilisez déjà
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-slate-600 dark:text-slate-300">
            {platforms.map((platform) => (
              <li key={platform.id} className="inline-flex items-center gap-2">
                <Icon name={platform.icon} className="size-4 text-slate-400" />
                {platform.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Pourquoi Bloquepub"
            title="Un bouclier discret, mais complet"
            description="Trois couches de protection qui travaillent ensemble : filtrage réseau, neutralisation du pistage et nettoyage visuel des pages."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {features.slice(0, 3).map((feature, index) => (
            <Reveal key={feature.title} delay={index * 80}>
              <article className="card-surface h-full p-6 transition-colors hover:border-emerald-500/40">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Icon name={feature.icon} className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            to="/fonctionnalites"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
          >
            Voir les six piliers et les listes de filtres
            <Icon name="arrowRight" className="size-4" />
          </Link>
        </div>
      </section>

      <section className="container-page py-20">
        <Reveal>
          <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-gradient-to-br from-emerald-500/10 via-white to-lagon-500/10 p-8 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] dark:border-white/10 dark:from-emerald-500/10 dark:via-slate-900 dark:to-lagon-500/10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                Visiter avant installer
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                L'application écran par écran, et vos avis
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Une visite guidée des cinq panneaux, une colonne d'aide avec les raccourcis clavier, et un espace où
                noter Bloquepub et laisser votre retour.
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <div className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-center dark:border-white/10 dark:bg-slate-950/50">
                <p className="font-display text-2xl font-semibold text-slate-900 tabular-nums dark:text-white">
                  {summarize(demoReviews).average.toFixed(1)}
                  <span className="text-sm font-normal text-slate-400">/5</span>
                </p>
                <StarRating value={summarize(demoReviews).average} className="mt-1 justify-center" />
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">avis de démonstration</p>
              </div>
              <Button to="/application" size="lg">
                <Icon name="monitor" className="size-5" />
                Ouvrir la visite
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-slate-200 bg-white/70 py-20 dark:border-white/10 dark:bg-white/[0.02]">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Quatre étapes"
              title="De l'installeur au tableau de bord"
              description="Un fichier, une vérification d'empreinte, un dossier dans votre session : Bloquepub s'installe sans compte et sans droits administrateur."
            />
          </Reveal>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {installSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 90}>
                <li className="relative">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-9 items-center justify-center rounded-full bg-emerald-500 font-display text-sm font-semibold text-slate-950">
                      {index + 1}
                    </span>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">{step.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{step.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="card-surface grid gap-10 p-8 sm:grid-cols-2 sm:p-10 lg:grid-cols-4">
          <StatCounter value={1_280_000} label="règles de filtrage agrégées" />
          <StatCounter value={26} label="listes maintenues par la communauté" />
          <StatCounter value={6} label="plateformes ciblées" />
          <StatCounter value={0} label="télémétrie émise, par conception" />
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Questions fréquentes"
              title="Les réponses avant de vous lancer"
              description="Installation, confidentialité, fonctionnement du filtrage : les trois questions les plus posées par les nouveaux utilisateurs."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/faq" variant="secondary">
                Toutes les questions
                <Icon name="arrowRight" className="size-4" />
              </Button>
              <Button to="/contact" variant="ghost">
                Poser une question
              </Button>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <Accordion
              items={[faqs[0], faqs[3], faqs[7]].map((item) => ({
                question: item.question,
                answer: item.answer,
              }))}
              defaultOpen={0}
            />
          </Reveal>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/15 via-white to-cyan-500/10 px-6 py-12 sm:px-12 dark:from-emerald-500/15 dark:via-slate-900 dark:to-cyan-500/10">
          <div aria-hidden="true" className="absolute -right-16 -top-16 size-64 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Reprenez la main sur votre navigation.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Rejoignez les utilisateurs de Bloquepub : un web plus rapide, plus propre et plus respectueux. Le cœur du
              logiciel restera gratuit et open source.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button to="/telechargement" size="lg">
                <Icon name="download" className="size-5" />
                Télécharger un bloqueur libre
              </Button>
              <Button to="/contact" variant="secondary" size="lg">
                M'écrire
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
