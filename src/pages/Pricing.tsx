import { useState } from "react";
import { Button } from "../components/Button";
import { Icon } from "../components/Icon";
import { Reveal, SectionHeading } from "../components/Reveal";
import { planComparison, plans } from "../data/plans";
import { formatEuro } from "../lib/format";
import { usePageMeta } from "../lib/seo";

function PlanValue({ value }: { value: string | boolean }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center text-emerald-600 dark:text-emerald-400">
        <Icon name="checkCircle" className="size-4" />
        <span className="sr-only">Inclus</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center text-slate-400 dark:text-slate-500">
        <Icon name="minus" className="size-4" />
        <span className="sr-only">Non inclus</span>
      </span>
    );
  }
  return <span className="text-sm text-slate-700 dark:text-slate-300">{value}</span>;
}

export function Pricing() {
  usePageMeta({
    title: "Tarifs — gratuit, Famille et Pro",
    description:
      "Le cœur de Bloquepub est gratuit pour toujours. Découvrez les offres Famille et Pro qui financent le développement du logiciel libre.",
    path: "/tarifs",
  });

  const [annual, setAnnual] = useState(true);

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-white/70 dark:border-white/10 dark:bg-white/[0.02]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-72 w-[34rem] -translate-x-1/2 rounded-full bg-emerald-400/10 blur-3xl" />
        </div>
        <div className="container-page relative py-16 text-center sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
            Tarifs
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Un cœur gratuit. Des options pour aller plus loin.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Le blocage essentiel ne sera jamais payant. Les offres optionnelles financent le développement, les listes
            de filtres et l'infrastructure du projet.
          </p>
          <p className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300">
            <Icon name="alert" className="size-3.5" />
            Offres fictives : aucune facturation réelle n'a lieu sur ce site.
          </p>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div role="group" aria-label="Période de facturation" className="flex justify-center">
          <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1.5 dark:border-white/10 dark:bg-slate-900">
            {[
              { label: "Mensuel", value: false },
              { label: "Annuel", value: true },
            ].map((option) => (
              <button
                key={option.label}
                type="button"
                onClick={() => setAnnual(option.value)}
                aria-pressed={annual === option.value}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  annual === option.value
                    ? "bg-emerald-500 text-slate-950"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                {option.label}
                {option.value ? <span className="ml-1.5 text-xs font-semibold">−20 %</span> : null}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400" aria-live="polite">
          {annual
            ? "Facturation annuelle : deux mois offerts par rapport au paiement mensuel."
            : "Facturation mensuelle : sans engagement, résiliable à tout moment."}
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 80}>
              <article
                className={`relative flex h-full flex-col rounded-2xl border bg-white p-6 sm:p-7 dark:bg-slate-900/60 ${
                  plan.highlight
                    ? "border-emerald-500/60 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-500/30"
                    : "border-slate-200 dark:border-white/10"
                }`}
              >
                {plan.badge ? (
                  <p className="absolute -top-3 left-6 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-slate-950">
                    {plan.badge}
                  </p>
                ) : null}
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">{plan.name}</h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{plan.tagline}</p>

                <p className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
                    {plan.monthly === 0 ? "0 €" : formatEuro(annual ? plan.annual : plan.monthly)}
                  </span>
                  {plan.monthly === 0 ? (
                    <span className="text-sm text-slate-500 dark:text-slate-400">pour toujours</span>
                  ) : (
                    <span className="text-sm text-slate-500 dark:text-slate-400">/ mois</span>
                  )}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {plan.monthly === 0
                    ? "Sans compte, sans publicité, sans limite."
                    : annual
                      ? `Facturé ${formatEuro(plan.annualTotal)} par an.`
                      : "Sans engagement."}
                </p>

                <ul className="mt-6 flex-1 space-y-2.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                      <Icon name="check" className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  to={plan.monthly === 0 ? "/telechargement" : `/contact?sujet=abonnement&offre=${plan.id}`}
                  variant={plan.highlight ? "primary" : "secondary"}
                  className="mt-7 w-full"
                >
                  {plan.cta}
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white/70 py-16 dark:border-white/10 dark:bg-white/[0.02]">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Détail des offres"
              title="Comparer, ligne par ligne"
              description="Les trois offres partagent le même moteur et le même engagement de confidentialité."
            />
          </Reveal>
          <div className="mx-auto mt-10 max-w-4xl overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <caption className="sr-only">Comparaison des offres Libre, Famille et Pro</caption>
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500 dark:border-white/10 dark:text-slate-400">
                  <th scope="col" className="py-3 pr-4 font-medium">
                    Fonctionnalité
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Libre
                  </th>
                  <th scope="col" className="bg-emerald-500/5 px-4 py-3 font-semibold text-emerald-800 dark:text-emerald-300">
                    Famille
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Pro
                  </th>
                </tr>
              </thead>
              <tbody>
                {planComparison.map((row) => (
                  <tr key={row.label} className="border-b border-slate-100 last:border-0 dark:border-white/5">
                    <th scope="row" className="py-3.5 pr-4 font-medium text-slate-800 dark:text-slate-200">
                      {row.label}
                    </th>
                    <td className="px-4 py-3.5">
                      <PlanValue value={row.libre} />
                    </td>
                    <td className="bg-emerald-500/5 px-4 py-3.5">
                      <PlanValue value={row.famille} />
                    </td>
                    <td className="px-4 py-3.5">
                      <PlanValue value={row.pro} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Modèle économique"
            title="Comment un projet libre se finance"
            description="Bloquepub suit un modèle « open core » : le blocage essentiel reste libre, et des services optionnels paient le développement."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: "code" as const,
              title: "Le cœur reste libre",
              description:
                "Le moteur, les applications et les listes de base sont publiés sous licence GPL-3.0. Personne ne peut les retirer.",
            },
            {
              icon: "users" as const,
              title: "Des dons et des subventions",
              description:
                "Une partie du budget provient de dons individuels et de soutiens associatifs ou universitaires.",
            },
            {
              icon: "shield" as const,
              title: "Des services optionnels",
              description:
                "La synchronisation, les profils familiaux et le support prioritaire financent le projet sans verrouiller l'essentiel.",
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <article className="card-surface h-full p-6">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="card-surface flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Une question sur les offres ?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Écrivez-moi avec le sujet « Abonnement » : je vous oriente vers l'offre la plus adaptée à votre
              usage.
            </p>
          </div>
          <Button to="/contact?sujet=abonnement" size="lg">
            <Icon name="mail" className="size-5" />
            Nous contacter
          </Button>
        </div>
      </section>
    </>
  );
}
