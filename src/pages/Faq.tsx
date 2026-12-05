import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Accordion } from "../components/Accordion";
import { Button } from "../components/Button";
import { Icon } from "../components/Icon";
import { faqCategories, faqs, type FaqCategory } from "../data/faq";
import { usePageMeta } from "../lib/seo";

export function Faq() {
  usePageMeta({
    title: "Questions fréquentes",
    description:
      "Réponses aux questions sur l'installation, le fonctionnement, la confidentialité et la licence de Bloquepub.",
    path: "/faq",
  });

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FaqCategory>("Toutes");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return faqs.filter((item) => {
      const matchesCategory = category === "Toutes" || item.category === category;
      const matchesQuery =
        normalized.length === 0 ||
        item.question.toLowerCase().includes(normalized) ||
        item.answer.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const resetFilters = () => {
    setQuery("");
    setCategory("Toutes");
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-white/70 dark:border-white/10 dark:bg-white/[0.02]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 right-1/4 h-72 w-[32rem] rounded-full bg-cyan-400/10 blur-3xl" />
        </div>
        <div className="container-page relative py-16 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
            Aide
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Questions fréquentes.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Installation, confidentialité, filtrage ou licence : parcourez les réponses, filtrez par thème ou
            recherchez un mot-clé.
          </p>
        </div>
      </section>

      <section className="container-page py-12 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col gap-4">
            <div className="relative">
              <label htmlFor="recherche-faq" className="sr-only">
                Rechercher dans les questions fréquentes
              </label>
              <Icon
                name="search"
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400"
              />
              <input
                id="recherche-faq"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher une question (ex. Android, licence, traqueur…)"
                className="w-full rounded-full border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-slate-900 dark:text-white"
              />
            </div>

            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              {faqCategories.map((item) => (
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

          <p className="mt-5 text-sm text-slate-500 dark:text-slate-400" aria-live="polite">
            {filtered.length === 1 ? "1 question trouvée" : `${filtered.length} questions trouvées`}
            {category !== "Toutes" ? ` dans « ${category} »` : ""}.
          </p>

          {filtered.length > 0 ? (
            <Accordion
              key={`${category}-${query}`}
              items={filtered.map((item) => ({ question: item.question, answer: item.answer }))}
              defaultOpen={0}
              className="mt-4"
            />
          ) : (
            <div className="card-surface mt-4 px-6 py-14 text-center">
              <Icon name="search" className="mx-auto size-8 text-slate-400" />
              <p className="mt-3 font-medium text-slate-900 dark:text-white">Aucune question ne correspond</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Essayez un terme plus général, ou écrivez-moi directement.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Button onClick={resetFilters} variant="secondary" size="sm">
                  Réinitialiser les filtres
                </Button>
                <Button to="/contact?sujet=general" size="sm">
                  Poser ma question
                </Button>
              </div>
            </div>
          )}

          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center dark:border-white/10 dark:bg-slate-900/60">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Votre question n'est pas listée ?
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Écrivez-moi : je réponds en général sous 48 heures ouvrées.
              </p>
              <Link
                to="/contact?sujet=general"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                Ouvrir le formulaire de contact
                <Icon name="arrowRight" className="size-4" />
              </Link>
            </div>
            <Button to="/telechargement" variant="secondary">
              <Icon name="download" className="size-4" />
              Télécharger un bloqueur libre
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
