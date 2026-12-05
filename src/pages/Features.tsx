import { useMemo, useState } from "react";
import { Button } from "../components/Button";
import { Icon } from "../components/Icon";
import { Reveal, SectionHeading } from "../components/Reveal";
import { comparisonRows, deepDives, features } from "../data/features";
import { filterCategories, filterLists, type FilterCategory } from "../data/filterLists";
import { formatNumber } from "../lib/format";
import { usePageMeta } from "../lib/seo";

const defaultEnabledIds = filterLists.filter((list) => list.defaultEnabled).map((list) => list.id);

function ruleSamples() {
  return [
    { rule: "||pub.exemple.test^", label: "Bloque le domaine publicitaire" },
    { rule: "exemple.test##.bandeau-promo", label: "Masque la bannière dans la page" },
    { rule: "exemple.test#@#.contenu-legitime", label: "Exception pour le contenu utile" },
  ];
}

function ComparisonCell({ value }: { value: boolean | "partial" | "no" }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
        <Icon name="checkCircle" className="size-4" />
        Oui
      </span>
    );
  }
  if (value === "partial") {
    return (
      <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
        <Icon name="minus" className="size-4" />
        Partiel
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-slate-400 dark:text-slate-500">
      <Icon name="close" className="size-4" />
      Non
    </span>
  );
}

export function Features() {
  usePageMeta({
    title: "Fonctionnalités — blocage, anti-pistage, filtres",
    description:
      "Découvrez les fonctionnalités de Bloquepub : moteur de filtrage rapide, anti-pistage, bouclier familial et listes personnalisables.",
    path: "/fonctionnalites",
  });

  const [enabledIds, setEnabledIds] = useState<string[]>(defaultEnabledIds);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FilterCategory>("Toutes");

  const visibleLists = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return filterLists.filter((list) => {
      const matchesCategory = category === "Toutes" || list.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        list.name.toLowerCase().includes(normalizedQuery) ||
        list.description.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const activeLists = filterLists.filter((list) => enabledIds.includes(list.id));
  const activeRules = activeLists.reduce((total, list) => total + list.rules, 0);

  const toggleList = (id: string) => {
    setEnabledIds((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  };

  const resetLists = () => {
    setEnabledIds(defaultEnabledIds);
    setQuery("");
    setCategory("Toutes");
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-white/70 dark:border-white/10 dark:bg-white/[0.02]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/3 h-72 w-[36rem] rounded-full bg-emerald-400/10 blur-3xl" />
        </div>
        <div className="container-page relative py-16 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
            Fonctionnalités
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Ce que Bloquepub bloque, et comment il le fait.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Six piliers, un même objectif : vous rendre le contrôle de ce qui s'affiche et de ce qui circule. Chaque
            fonctionnalité est activable individuellement, sans redémarrage.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/telechargement" size="lg">
              <Icon name="download" className="size-5" />
              Télécharger un bloqueur libre
            </Button>
            <Button to="/tarifs" variant="secondary" size="lg">
              Comparer les offres
            </Button>
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={(index % 3) * 70}>
              <article className="card-surface h-full p-6">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Icon name={feature.icon} className="size-5" />
                </span>
                <h2 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {feature.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white/70 py-20 dark:border-white/10 dark:bg-white/[0.02]">
        <div className="container-page space-y-16">
          {deepDives.map((dive, index) => (
            <div
              key={dive.id}
              className={`grid items-center gap-10 lg:grid-cols-2 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
            >
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                  {dive.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  {dive.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">{dive.description}</p>
                <ul className="mt-6 space-y-3">
                  {dive.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-sm text-slate-600 dark:text-slate-300">
                      <Icon name="checkCircle" className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {dive.id === "filtrage" ? (
                <div className="card-surface overflow-hidden p-0">
                  <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100/70 px-4 py-3 dark:border-white/10 dark:bg-white/5">
                    <span className="size-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
                    <span className="size-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
                    <span className="size-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
                    <span className="ml-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                      liste-personnalisee.txt
                    </span>
                  </div>
                  <div className="space-y-4 p-5 font-mono text-[13px]">
                    {ruleSamples().map((sample) => (
                      <div key={sample.rule}>
                        <code className="block break-all rounded-lg bg-slate-100 px-3 py-2 text-slate-800 dark:bg-slate-950 dark:text-emerald-300">
                          {sample.rule}
                        </code>
                        <p className="mt-1.5 font-sans text-xs text-slate-500 dark:text-slate-400">{sample.label}</p>
                      </div>
                    ))}
                    <p className="border-t border-slate-200 pt-4 font-sans text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
                      Exemples de règles au format de filtrage standard. Visualiseur de démonstration.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="card-surface p-6">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      Données qui quittent l'appareil
                    </p>
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                      Aucune
                    </span>
                  </div>
                  <ul className="mt-5 space-y-3 text-sm">
                    {[
                      "Historique de navigation",
                      "Statistiques d'utilisation",
                      "Identifiant de l'appareil",
                      "Liste des sites visités",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 px-3 py-2 dark:border-white/10"
                      >
                        <span className="text-slate-600 dark:text-slate-300">{item}</span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                          <Icon name="lock" className="size-3.5" />
                          Reste local
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 rounded-xl bg-emerald-500/10 px-4 py-3 text-xs leading-relaxed text-emerald-800 dark:text-emerald-300">
                    {dive.stat.value} {dive.stat.label}.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="listes" className="container-page scroll-mt-20 py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Explorateur de listes"
            title="Choisissez vos filtres, ajustez votre protection"
            description="Activez ou désactivez les listes qui vous intéressent. Les réglages sont conservés pendant votre visite de cette page."
          />
        </Reveal>

        <div className="mx-auto mt-10 max-w-4xl">
          <div className="flex flex-col gap-4">
            <div className="relative">
              <label htmlFor="recherche-listes" className="sr-only">
                Rechercher une liste de filtres
              </label>
              <Icon
                name="search"
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400"
              />
              <input
                id="recherche-listes"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher une liste (vidéo, pistage, famille…)"
                className="w-full rounded-full border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              {filterCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    category === item
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                      : "border border-slate-300 text-slate-600 hover:border-slate-400 dark:border-white/15 dark:text-slate-300 dark:hover:border-white/30"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="card-surface mt-6 overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:bg-white/[0.03]">
              <p className="text-sm text-slate-600 dark:text-slate-300" aria-live="polite">
                <span className="font-semibold text-slate-900 dark:text-white">{activeLists.length}</span> listes actives
                · <span className="font-semibold text-slate-900 dark:text-white">{formatNumber(activeRules)}</span> règles
              </p>
              <button
                type="button"
                onClick={resetLists}
                className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-emerald-700 hover:text-emerald-600 sm:self-auto dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                <Icon name="sparkle" className="size-4" />
                Rétablir les réglages recommandés
              </button>
            </div>

            {visibleLists.length > 0 ? (
              <ul className="divide-y divide-slate-200 dark:divide-white/10">
                {visibleLists.map((list) => {
                  const enabled = enabledIds.includes(list.id);
                  return (
                    <li key={list.id} className="flex items-start justify-between gap-4 px-5 py-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-medium text-slate-900 dark:text-white">{list.name}</h3>
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
                            {list.category}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {list.description}
                        </p>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
                          {formatNumber(list.rules)} règles · mise à jour quotidienne
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={enabled}
                        aria-label={`${enabled ? "Désactiver" : "Activer"} la liste ${list.name}`}
                        onClick={() => toggleList(list.id)}
                        className={`relative mt-1 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                          enabled ? "bg-emerald-500" : "bg-slate-300 dark:bg-white/20"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`inline-block size-4 transform rounded-full bg-white shadow transition-transform ${
                            enabled ? "translate-x-6" : "translate-x-1"
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="px-6 py-14 text-center">
                <Icon name="search" className="mx-auto size-8 text-slate-400" />
                <p className="mt-3 font-medium text-slate-900 dark:text-white">Aucune liste ne correspond</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Essayez un autre mot-clé ou revenez à toutes les catégories.
                </p>
                <Button onClick={resetLists} variant="secondary" size="sm" className="mt-5">
                  Réinitialiser la recherche
                </Button>
              </div>
            )}
          </div>

          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            <Icon name="alert" className="mt-0.5 size-3.5 shrink-0" />
            Simulation pédagogique : ces interrupteurs n'activent aucun filtrage réel, ils illustrent l'interface du
            produit.
          </p>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white/70 py-20 dark:border-white/10 dark:bg-white/[0.02]">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Comparaison"
              title="Ce qui distingue Bloquepub"
              description="Face aux bloqueurs intégrés aux navigateurs et aux extensions commerciales, voici comment Bloquepub se situe."
            />
          </Reveal>
          <div className="mx-auto mt-10 max-w-4xl overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <caption className="sr-only">Comparaison des fonctionnalités entre Bloquepub et d'autres catégories de bloqueurs</caption>
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500 dark:border-white/10 dark:text-slate-400">
                  <th scope="col" className="py-3 pr-4 font-medium">
                    Fonctionnalité
                  </th>
                  <th scope="col" className="bg-emerald-500/5 px-4 py-3 font-semibold text-emerald-800 dark:text-emerald-300">
                    Bloquepub
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Bloqueur intégré
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Extension commerciale
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr
                    key={row.label}
                    className="border-b border-slate-100 last:border-0 dark:border-white/5"
                  >
                    <th scope="row" className="py-3.5 pr-4 font-medium text-slate-800 dark:text-slate-200">
                      {row.label}
                    </th>
                    <td className="bg-emerald-500/5 px-4 py-3.5">
                      <ComparisonCell value={row.bloquepub} />
                    </td>
                    <td className="px-4 py-3.5">
                      <ComparisonCell value={row.builtin} />
                    </td>
                    <td className="px-4 py-3.5">
                      <ComparisonCell value={row.proprietary} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mx-auto mt-6 max-w-4xl text-xs text-slate-500 dark:text-slate-400">
            Comparaison indicative établie pour ce projet. « Bloqueur intégré » désigne les fonctions de
            navigation privée fournies par les navigateurs modernes.
          </p>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="card-surface flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Prêt à voir la différence ?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Testez Bloquepub gratuitement, puis ajustez vos listes de filtres à votre façon.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button to="/telechargement" size="lg">
              <Icon name="download" className="size-5" />
              Télécharger
            </Button>
            <Button to="/faq" variant="secondary" size="lg">
              Lire la FAQ
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
