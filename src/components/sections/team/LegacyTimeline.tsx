import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { dash, stops } from "@/data/legacy";
import Portrait from "./Portrait";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const decade = (year: string) => (Number(year.slice(0, 4)) < 2020 ? "2010s" : "2020s");

/**
 * The leadership archive as a timeline, oldest first so the chapter grows as
 * you move along it. Choosing a year fills the panel below with that year's
 * leaders, each with every role and year exactly as recorded.
 *
 * The year rail is a tab list: arrow keys move between years, Home and End
 * jump to either end. On narrow screens it scrolls sideways.
 */
export default function LegacyTimeline() {
  const [index, setIndex] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stop = stops[index];

  /* keep the chosen year in view inside the rail, without moving the page */
  useEffect(() => {
    const el = tabs.current[index];
    const box = rail.current;
    if (!el || !box) return;
    const target = el.offsetLeft - box.clientWidth / 2 + el.offsetWidth / 2;
    box.scrollTo({ left: target, behavior: "smooth" });
  }, [index]);

  const choose = (i: number, focus = false) => {
    const next = Math.max(0, Math.min(stops.length - 1, i));
    setIndex(next);
    if (focus) tabs.current[next]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: stops.length - 1,
    };
    if (e.key in map) {
      e.preventDefault();
      choose(map[e.key], true);
    }
  };

  return (
    <div>
      {/* the rail */}
      <div className="flex items-end gap-3">
        <div ref={rail} className="no-scrollbar relative -mx-5 flex-1 overflow-x-auto px-5 md:mx-0 md:px-0">
          <div
            role="tablist"
            aria-label="Leadership years"
            onKeyDown={onKey}
            className="relative flex min-w-max pb-1 pt-7"
          >
            {/* the rule the years hang from */}
            <span aria-hidden="true" className="absolute inset-x-0 top-[3.225rem] h-px bg-edge-2" />
            {stops.map((s, i) => {
              const on = i === index;
              const firstOfDecade = i === 0 || decade(stops[i - 1].year) !== decade(s.year);
              return (
                <button
                  key={s.year}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`year-${s.year}`}
                  aria-selected={on}
                  aria-controls="year-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(i)}
                  className="group relative flex w-[5.6rem] shrink-0 flex-col items-center"
                >
                  {firstOfDecade && (
                    <span className="absolute -top-7 left-0 text-xs font-semibold text-sage-2">{decade(s.year)}</span>
                  )}
                  <span className="relative z-10 mt-[0.85rem] flex h-5 items-center justify-center">
                    <span
                      className={cn(
                        "block rounded-full border-2 transition-all duration-300",
                        on
                          ? "h-5 w-5 border-lime bg-lime"
                          : "h-3 w-3 border-edge-2 bg-ink group-hover:border-lime",
                      )}
                    />
                  </span>
                  <span
                    className={cn(
                      "mt-3 whitespace-nowrap text-sm transition-colors duration-300",
                      on ? "font-bold text-cream" : "text-sage group-hover:text-cream",
                    )}
                  >
                    {dash(s.year)}
                  </span>
                  {s.current && <span className="mt-0.5 text-[0.7rem] font-semibold text-sage-2">Now</span>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="hidden shrink-0 gap-2 pb-3 md:flex">
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => choose(index + dir)}
              disabled={dir === -1 ? index === 0 : index === stops.length - 1}
              aria-label={dir === -1 ? "Earlier year" : "Later year"}
              className="grid h-11 w-11 place-items-center rounded-full border border-edge-2 text-cream transition-colors duration-300 enabled:hover:border-lime enabled:hover:bg-lime enabled:hover:text-black disabled:opacity-35"
            >
              <Icon name="arrow" className={cn("h-4 w-4", dir === -1 && "rotate-180")} strokeWidth={1.9} />
            </button>
          ))}
        </div>
      </div>
      <p className="mt-3 flex items-center gap-2 text-xs text-sage-2 md:hidden">
        <Icon name="arrow" className="h-3 w-3" strokeWidth={2} />
        Swipe along the years, then tap one
      </p>

      {/* the year */}
      <div
        id="year-panel"
        role="tabpanel"
        aria-labelledby={`year-${stop.year}`}
        className="glass mt-8 grid gap-8 rounded-3xl p-6 md:p-10 lg:grid-cols-[minmax(0,15rem)_1fr] lg:gap-12"
      >
        <div key={`y-${stop.year}`} className="anim-fade-up">
          <p className="text-sm font-semibold text-sage">{stop.current ? "Leading now" : "Leadership"}</p>
          <p className="mt-2 font-display text-6xl font-extrabold leading-none tracking-[-0.05em] text-cream md:text-7xl">
            {dash(stop.year)}
          </p>
          <p className="mt-4 text-sm text-sage">
            {stop.people.length} {stop.people.length === 1 ? "leader" : "leaders"} recorded
          </p>
          <div className="mt-6 flex gap-2 md:hidden">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => choose(index + dir)}
                disabled={dir === -1 ? index === 0 : index === stops.length - 1}
                aria-label={dir === -1 ? "Earlier year" : "Later year"}
                className="grid h-11 w-11 place-items-center rounded-full border border-edge-2 text-cream disabled:opacity-35"
              >
                <Icon name="arrow" className={cn("h-4 w-4", dir === -1 && "rotate-180")} strokeWidth={1.9} />
              </button>
            ))}
          </div>
        </div>

        <ul key={`p-${stop.year}`} className="anim-fade-up grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
          {stop.people.map((p) => (
            <li key={p.name}>
              <Portrait name={p.name} src={p.photo} className="aspect-[4/5] rounded-xl" />
              <p className="mt-3 font-display font-bold leading-tight text-cream">{p.name}</p>
              <ul className="mt-1.5 space-y-0.5 text-sm leading-snug text-sage">
                {p.roles.map((r) => (
                  <li key={r.title + r.years}>
                    {r.title}
                    {r.years && !stop.current && <span className="text-sage-2"> ({dash(r.years)})</span>}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
