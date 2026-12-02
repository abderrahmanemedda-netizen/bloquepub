import { Button } from "../components/Button";
import { Icon } from "../components/Icon";
import { usePageMeta } from "../lib/seo";

export function NotFound() {
  usePageMeta({
    title: "Page introuvable",
    description: "La page demandée n'existe pas ou a été déplacée.",
  });

  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-7xl font-semibold tracking-tight text-emerald-500/80">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
        Cette page s'est perdue dans le filtre.
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-400">
        L'adresse demandée n'existe pas, ou la page a été déplacée. Revenez à l'accueil ou consultez la FAQ.
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Button to="/">
          <Icon name="arrowRight" className="size-4" />
          Retour à l'accueil
        </Button>
        <Button to="/faq" variant="secondary">
          Consulter la FAQ
        </Button>
      </div>
    </section>
  );
}
