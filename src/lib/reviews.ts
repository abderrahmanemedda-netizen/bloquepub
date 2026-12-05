import { seedReviews } from "../data/appShowcase";

export interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  demo: boolean;
}

export const LIMITS = { author: 40, title: 60, body: 600 } as const;

const STORAGE_KEY = "bloquepub-reviews-v1";

export const demoReviews: Review[] = seedReviews.map((review) => ({ ...review, demo: true }));

function readStore(): Review[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isReview).slice(0, 60);
  } catch {
    return [];
  }
}

function isReview(value: unknown): value is Review {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.author === "string" &&
    typeof candidate.rating === "number" &&
    candidate.rating >= 1 &&
    candidate.rating <= 5 &&
    typeof candidate.title === "string" &&
    typeof candidate.body === "string" &&
    typeof candidate.date === "string"
  );
}

function writeStore(reviews: Review[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  } catch {
    /* stockage plein ou bloqué : l'avis reste affiché pendant la session */
  }
}

export function loadUserReviews(): Review[] {
  return readStore();
}

/** Les avis de démonstration sont marqués : ils ne doivent pas passer pour des retours réels. */
export function mergeReviews(userReviews: Review[]): Review[] {
  return [...userReviews, ...demoReviews].sort((a, b) => b.date.localeCompare(a.date));
}

export interface NewReview {
  author: string;
  rating: number;
  title: string;
  body: string;
}

export function addReview(input: NewReview): Review {
  const review: Review = {
    id: `local-${Date.now().toString(36)}`,
    author: input.author.trim().slice(0, LIMITS.author),
    rating: Math.min(5, Math.max(1, Math.round(input.rating))),
    title: input.title.trim().slice(0, LIMITS.title),
    body: input.body.trim().slice(0, LIMITS.body),
    date: new Date().toISOString().slice(0, 10),
    demo: false,
  };

  writeStore([review, ...readStore()]);
  return review;
}

export function removeReview(id: string): void {
  writeStore(readStore().filter((review) => review.id !== id));
}

export interface ReviewSummary {
  count: number;
  average: number;
  buckets: number[];
}

export function summarize(reviews: Review[]): ReviewSummary {
  const buckets = [0, 0, 0, 0, 0];
  let total = 0;

  for (const review of reviews) {
    buckets[review.rating - 1] += 1;
    total += review.rating;
  }

  return {
    count: reviews.length,
    average: reviews.length ? total / reviews.length : 0,
    buckets,
  };
}

export function validateReview(input: NewReview): Record<keyof NewReview, string> {
  const errors = { author: "", rating: "", title: "", body: "" };

  if (input.author.trim().length < 2) {
    errors.author = "Indiquez un prénom ou un pseudo d'au moins 2 caractères.";
  }

  if (input.rating < 1 || input.rating > 5) {
    errors.rating = "Choisissez une note entre 1 et 5 étoiles.";
  }

  if (input.body.trim().length < 20) {
    errors.body = "Votre avis doit faire au moins 20 caractères pour être utile.";
  }

  return errors;
}
