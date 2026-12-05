import { Icon } from "./Icon";

const STEPS = [1, 2, 3, 4, 5];

export function StarRating({ value, className = "" }: { value: number; className?: string }) {
  const rounded = Math.round(value);

  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-hidden="true">
      {STEPS.map((step) => (
        <Icon
          key={step}
          name="star"
          className={`size-4 ${step <= rounded ? "text-amber-400" : "text-slate-300 dark:text-slate-600"}`}
          fill={step <= rounded ? "currentColor" : "none"}
        />
      ))}
    </span>
  );
}

export function StarRatingInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <fieldset className="flex flex-wrap items-center gap-1">
      <legend className="sr-only">Votre note, de 1 à 5 étoiles</legend>
      {STEPS.map((step) => (
        <label
          key={step}
          className="cursor-pointer rounded-md p-0.5 transition-transform hover:scale-110"
        >
          <input
            type="radio"
            name="note-bloquepub"
            value={step}
            checked={value === step}
            onChange={() => onChange(step)}
            className="peer sr-only"
          />
          <Icon
            name="star"
            className={`size-7 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-emerald-500 ${
              value >= step ? "text-amber-400" : "text-slate-300 hover:text-amber-300 dark:text-slate-600"
            }`}
            fill={value >= step ? "currentColor" : "none"}
          />
          <span className="sr-only">{step} étoile{step > 1 ? "s" : ""}</span>
        </label>
      ))}
      <span className="ml-1.5 text-sm font-medium text-slate-600 tabular-nums dark:text-slate-300">
        {value > 0 ? `${value}/5` : "non noté"}
      </span>
    </fieldset>
  );
}
