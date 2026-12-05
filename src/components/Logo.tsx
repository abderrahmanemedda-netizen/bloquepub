import { useId } from "react";

export function LogoMark({ className = "size-8" }: { className?: string }) {
  const gradientId = `bloquepub-mark-${useId().replace(/:/g, "")}`;

  return (
    <svg viewBox="0 0 32 32" className={`${className} shrink-0`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#34d399" />
          <stop offset="0.55" stopColor="#10b981" />
          <stop offset="1" stopColor="#047857" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="29" height="29" rx="8.6" fill={`url(#${gradientId})`} />
      <path
        d="M16 5.4l8.2 3v7.4c0 5-3.3 8.7-8.2 9.9-4.9-1.2-8.2-4.9-8.2-9.9V8.4l8.2-3z"
        fill="#ffffff"
        fillOpacity="0.95"
      />
      <path
        d="M11.8 19.8l8.4-8.4"
        fill="none"
        stroke="#065f46"
        strokeWidth={2.4}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
        Bloque<span className="text-emerald-600 dark:text-emerald-400">pub</span>
      </span>
    </span>
  );
}
