import { useEffect, useMemo, useState, type FormEvent } from "react";
import { LIMITS, addReview, loadUserReviews, mergeReviews, removeReview, summarize, validateReview, type NewReview, type Review } from "../lib/reviews";
import { formatDate, formatNumber } from "../lib/format";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { StarRating, StarRatingInput } from "./StarRating";

const emptyDraft: NewReview = { author: "", rating: 0, title: "", body: "" };

export function ReviewBoard() {
  const [userReviews, setUserReviews] = useState<Review[]>([]);
  const [draft, setDraft] = useState<NewReview>(emptyDraft);
  const [errors, setErrors] = useState<Record<keyof NewReview, string>>({
    author: "",
    rating: "",
    title: "",
    body: "",
  });
  const [confirmation, setConfirmation] = useState("");

  useEffect(() => {
    setUserReviews(loadUserReviews());
  }, []);

  const reviews = useMemo(() => mergeReviews(userReviews), [userReviews]);
  const summary = useMemo(() => summarize(reviews), [reviews]);
  const demoCount = useMemo(() => reviews.filter((review) => review.demo).length, [reviews]);

  const maxBucket = Math.max(...summary.buckets, 1);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateReview(draft);
    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      setConfirmation("");
      return;
    }

    const saved = addReview(draft);
    setUserReviews(loadUserReviews());
    setDraft(emptyDraft);
    setConfirmation(`Merci ${saved.author} ! Votre avis est affiché ci-dessous.`);
  };

  const handleRemove = (id: string) => {
    removeReview(id);
    setUserReviews(loadUserReviews());
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
      <div className="card-surface h-fit p-6">
        <p className="font-display text-5xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-white">
          {summary.average > 0 ? summary.average.toFixed(1) : "—"}
          <span className="ml-1 text-lg font-normal text-slate-400">/5</span>
        </p>
        <StarRating value={summary.average} className="mt-2" />
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          {formatNumber(summary.count)} avis, dont {formatNumber(demoCount)} de démonstration.
        </p>

        <ul className="mt-5 space-y-2">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = summary.buckets[star - 1];
            return (
              <li key={star} className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="w-8 shrink-0 tabular-nums">{star} ★</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <span
                    className="block h-full rounded-full bg-gradient-to-r from-amber-400 to-citron-400 transition-[width] duration-700"
                    style={{ width: `${(count / maxBucket) * 100}%` }}
                  />
                </span>
                <span className="w-5 shrink-0 text-right tabular-nums">{count}</span>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 flex gap-2 rounded-xl bg-slate-100 p-3 text-xs leading-relaxed text-slate-600 dark:bg-white/5 dark:text-slate-400">
          <Icon name="lock" className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span>
            Vos avis sont enregistrés dans le stockage local de votre navigateur. Aucun serveur ne les reçoit : ce
            site pédagogique n'a pas de base de données.
          </span>
        </p>
      </div>

      <div>
        <form onSubmit={handleSubmit} noValidate className="card-surface p-6">
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Donner mon avis
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Testé l'application, une version, un écran ? Écrivez ce que vous avez vu, pas ce que vous imaginez.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="avis-nom"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                Prénom ou pseudo
              </label>
              <input
                id="avis-nom"
                value={draft.author}
                onChange={(event) => setDraft({ ...draft, author: event.target.value })}
                maxLength={LIMITS.author}
                aria-invalid={errors.author ? "true" : undefined}
                aria-describedby={errors.author ? "avis-nom-erreur" : undefined}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-emerald-500 dark:border-white/15 dark:bg-slate-950/60 dark:text-white"
                placeholder="Camille"
              />
              {errors.author ? (
                <p id="avis-nom-erreur" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                  {errors.author}
                </p>
              ) : null}
            </div>

            <div>
              <span className="block text-sm font-medium text-slate-700 dark:text-slate-200">Votre note</span>
              <div className="mt-1">
                <StarRatingInput
                  value={draft.rating}
                  onChange={(rating) => setDraft({ ...draft, rating })}
                />
              </div>
              {errors.rating ? (
                <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.rating}</p>
              ) : null}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="avis-titre" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Titre <span className="font-normal text-slate-400">(facultatif)</span>
            </label>
            <input
              id="avis-titre"
              value={draft.title}
              onChange={(event) => setDraft({ ...draft, title: event.target.value })}
              maxLength={LIMITS.title}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-emerald-500 dark:border-white/15 dark:bg-slate-950/60 dark:text-white"
              placeholder="Installation rapide, interface claire"
            />
          </div>

          <div className="mt-4">
            <label
              htmlFor="avis-corps"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Votre expérience
            </label>
            <textarea
              id="avis-corps"
              value={draft.body}
              onChange={(event) => setDraft({ ...draft, body: event.target.value })}
              maxLength={LIMITS.body}
              rows={4}
              aria-invalid={errors.body ? "true" : undefined}
              aria-describedby={errors.body ? "avis-corps-erreur" : "avis-corps-compteur"}
              className="mt-1.5 w-full resize-y rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-emerald-500 dark:border-white/15 dark:bg-slate-950/60 dark:text-white"
              placeholder="Ce qui vous a plu, ce qui manque, ce qui vous a freiné…"
            />
            <div className="mt-1.5 flex items-center justify-between gap-4">
              {errors.body ? (
                <p id="avis-corps-erreur" className="text-xs text-rose-600 dark:text-rose-400">
                  {errors.body}
                </p>
              ) : (
                <span />
              )}
              <p id="avis-corps-compteur" className="text-xs text-slate-400 tabular-nums">
                {draft.body.length}/{LIMITS.body}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Button type="submit">
              <Icon name="send" className="size-4" />
              Publier mon avis
            </Button>
            {confirmation ? (
              <p role="status" className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-300">
                <Icon name="checkCircle" className="size-4" />
                {confirmation}
              </p>
            ) : null}
          </div>
        </form>

        <ul className="mt-6 space-y-4">
          {reviews.map((review, index) => (
            <li
              key={review.id}
              className="animate-pop card-surface p-5"
              style={{ animationDelay: `${Math.min(index, 6) * 60}ms` }}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500/20 to-lagon-500/10 font-display text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                  {review.author.slice(0, 2).toUpperCase()}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{review.author}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{formatDate(review.date)}</p>
                </div>
                {review.demo ? (
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-700 dark:text-amber-300">
                    Avis de démonstration
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleRemove(review.id)}
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-medium text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                  >
                    Retirer
                  </button>
                )}
              </div>

              <div className="mt-3 flex items-center gap-3">
                <StarRating value={review.rating} />
                {review.title ? (
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{review.title}</p>
                ) : null}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{review.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
