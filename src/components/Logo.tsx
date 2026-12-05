import { useId } from "react";

export function Logo({ className = "" }: { className?: string }) {
  const gradientId = `bloquepub-${useId().replace(/:/g, "")}`;

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#34d399" />
            <stop offset="1" stopColor="#0e7490" />
          </linearGradient>
        </defs>
        <path
          d="M16 2.5l9.5 3.8v8c0 5.9-3.9 10.4-9.5 11.9C10.4 24.7 6.5 20.2 6.5 14.3v-8L16 2.5z"
          fill={`url(#${gradientId})`}
        />
        <path
          d="M11 15.8l3.6 3.6 6.6-7.2"
          fill="none"
          stroke="#020617"
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
        Bloquepub
      </span>
    </span>
  );
}
