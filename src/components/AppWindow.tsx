import type { AppScreen } from "../data/appShowcase";
import { desktopApp } from "../data/desktopApp";
import { Icon } from "./Icon";

interface AppWindowProps {
  screens: AppScreen[];
  active: AppScreen;
  onSelect: (id: string) => void;
}

const bars = [64, 92, 41, 78, 55, 86, 33];

export function AppWindow({ screens, active, onSelect }: AppWindowProps) {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className={`absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br ${active.accent} opacity-70 blur-2xl transition-opacity duration-500`}
      />

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950 shadow-2xl shadow-emerald-950/30">
        <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-coral-400" />
            <span className="size-2.5 rounded-full bg-citron-400" />
            <span className="size-2.5 rounded-full bg-emerald-400" />
          </span>
          <p className="flex-1 truncate text-center text-xs font-medium text-slate-300">
            Bloquepub — {active.label}
          </p>
          <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-medium text-slate-400">
            v{desktopApp.version}
          </span>
        </div>

        <div className="grid sm:grid-cols-[9.5rem_1fr]">
          <nav
            aria-label="Écrans de Bloquepub"
            className="hidden flex-col gap-1 border-r border-white/10 bg-white/[0.02] p-3 sm:flex"
          >
            {screens.map((screen) => {
              const isActive = screen.id === active.id;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => onSelect(screen.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-emerald-400/15 text-emerald-300"
                      : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
                >
                  <Icon name={screen.icon} className="size-4 shrink-0" />
                  {screen.label}
                </button>
              );
            })}
            <p className="mt-auto flex items-center gap-1.5 pt-4 text-[10px] text-slate-500">
              <Icon name="lock" className="size-3.5 text-emerald-400" />
              127.0.0.1 · hors ligne
            </p>
          </nav>

          <div key={active.id} className="screen-swap min-h-[19rem] p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-lg font-semibold text-white">{active.title}</h3>
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                  active.status === "Dans Bloquepub 1.0"
                    ? "bg-emerald-400/15 text-emerald-300"
                    : "bg-citron-400/15 text-citron-400"
                }`}
              >
                {active.status}
              </span>
            </div>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">{active.summary}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                { label: "Requêtes observées", value: "12 480" },
                { label: "Règles actives", value: "38 912" },
                { label: "Temps gagné", value: "6 min" },
              ].map((stat, index) => (
                <div
                  key={stat.label}
                  className="animate-pop rounded-xl border border-white/10 bg-white/[0.04] p-3"
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <p className="text-[11px] uppercase tracking-wide text-slate-500">{stat.label}</p>
                  <p className="mt-1 font-display text-xl font-semibold text-emerald-300 tabular-nums">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex h-24 items-end gap-2" aria-hidden="true">
              {bars.map((_, index) => {
                const offset = (index + active.id.length) % bars.length;
                return (
                  <span
                    key={index}
                    className="flex-1 rounded-t bg-gradient-to-t from-emerald-500/30 to-lagon-400/80 transition-[height] duration-500"
                    style={{ height: `${bars[offset]}%` }}
                  />
                );
              })}
            </div>

            <ul className="mt-5 space-y-2">
              {active.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2 text-sm text-slate-300">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
