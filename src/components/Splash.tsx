import { useEffect, useState } from "react";

const SEEN_KEY = "bloquepub-splash-seen";
const TOTAL_MS = 2000;

function shouldShow(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return window.sessionStorage.getItem(SEEN_KEY) !== "1";
  } catch {
    return true;
  }
}

export function Splash() {
  const [visible, setVisible] = useState(shouldShow);

  useEffect(() => {
    if (!visible) return;

    try {
      window.sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* navigation privée : l'animation se rejoue, ce n'est pas grave */
    }

    const timer = window.setTimeout(() => setVisible(false), TOTAL_MS);
    return () => window.clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="splash" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <div className="splash-shield relative">
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald-400/25" />
          <span className="relative inline-flex size-20 items-center justify-center rounded-3xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
            <svg viewBox="0 0 24 24" className="size-10 text-emerald-300" aria-hidden="true">
              <path
                d="M12 3l7 2.7v6.1c0 4.6-3 8.1-7 9.2-4-1.1-7-4.6-7-9.2V5.7L12 3z"
                fill="currentColor"
                opacity="0.25"
              />
              <path
                d="M12 3l7 2.7v6.1c0 4.6-3 8.1-7 9.2-4-1.1-7-4.6-7-9.2V5.7L12 3z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M8.4 12.4l2.6 2.6 4.6-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>

        <p className="font-display text-2xl font-semibold tracking-tight text-white">Bloquepub</p>

        <p className="text-sm font-medium tracking-wide text-emerald-100/90">
          Ouverture de l'interface locale…
        </p>
        <span className="splash-bar" aria-hidden="true" />
      </div>
    </div>
  );
}
