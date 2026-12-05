import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";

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
            <LogoMark className="size-11" />
          </span>
        </div>

        <p className="font-display text-2xl font-semibold tracking-tight text-white">
          Bloque<span className="text-emerald-300">pub</span>
        </p>

        <p className="text-sm font-medium tracking-wide text-emerald-100/90">
          Ouverture de l'interface locale…
        </p>
        <span className="splash-bar" aria-hidden="true" />
      </div>
    </div>
  );
}
