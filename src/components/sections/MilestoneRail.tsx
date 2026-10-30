import { useEffect, useRef, useState } from "react";
import { milestones } from "@/data/milestones";
import { cn } from "@/lib/utils";

/**
 * 2011 to today. On wide screens the section pins while you scroll and the
 * years travel sideways past you: each year starts as an outline and fills
 * with green as it reaches the reading line, and the rail at the top draws
 * itself in step. On phones, and with reduced motion, it is a plain vertical
 * list with the same outlined years.
 */
export default function MilestoneRail() {
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const set = () => setPinned(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  return pinned ? <PinnedRail /> : <StackedRail />;
}

const outline =
  "text-transparent [-webkit-text-stroke:1.5px_var(--color-edge-2)]";

function PinnedRail() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const n = milestones.length;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const w = wrap.current, t = track.current;
      if (!w || !t) return;
      const r = w.getBoundingClientRect();
      const span = w.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / span));
      /* travel from one year to the next with a pause on each:
         smoothstep within each segment so a year rests at the reading
         line before the next one slides in */
      const items = Array.from(t.children).slice(0, n) as HTMLElement[];
      const f = p * (n - 1);
      const i = Math.min(n - 2, Math.floor(f));
      const k = f - i;
      const e = k * k * (3 - 2 * k);
      const x = items[i].offsetLeft + (items[i + 1].offsetLeft - items[i].offsetLeft) * e;
      t.style.transform = `translate3d(${(-x).toFixed(1)}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      setActive(Math.min(n - 1, Math.round(p * (n - 1))));
    };
    const on = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(frame);
    };
  }, [n]);

  return (
    /* height sets how much scrolling the journey takes */
    <div ref={wrap} className="relative" style={{ height: `${100 + (n - 1) * 55}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center">
        {/* rail: one tick per milestone, filling as you go */}
        <div className="relative mb-14 flex items-center justify-between">
          <span className="absolute inset-x-0 top-1/2 h-px bg-edge" />
          <span
            ref={bar}
            className="absolute inset-x-0 top-1/2 h-[2px] origin-left -translate-y-px bg-lime"
            style={{ transform: "scaleX(0)" }}
          />
          {milestones.map((m, i) => (
            <span
              key={m.year}
              className={cn(
                "relative z-10 h-3 w-3 border-2 transition-colors duration-300",
                i <= active ? "border-lime bg-lime" : "border-edge-2 bg-black",
              )}
            />
          ))}
        </div>

        <div className="overflow-visible">
          <div ref={track} className="flex w-max gap-16 will-change-transform xl:gap-24">
            {milestones.map((m, i) => {
              const on = i === active;
              const past = i < active;
              return (
                <article key={m.year} className="min-w-[30rem] shrink-0 xl:min-w-[34rem]">
                  <div
                    className={cn(
                      "whitespace-nowrap font-display text-[8.5rem] font-extrabold leading-[0.85] tracking-[-0.05em] tabular-nums transition-[color,-webkit-text-stroke-color] duration-500",
                      on ? "text-lime [-webkit-text-stroke:1.5px_var(--color-lime)]"
                        : past ? "text-forest [-webkit-text-stroke:1.5px_var(--color-forest)]"
                        : outline,
                    )}
                  >
                    {m.year.replace("-", "–")}
                  </div>
                  <div
                    className={cn(
                      "mt-8 max-w-sm border-l-2 pl-5 transition-[opacity,border-color] duration-500",
                      on ? "border-lime opacity-100" : past ? "border-edge opacity-0" : "border-edge opacity-40",
                    )}
                  >
                    <h3 className="display-sm text-cream">{m.title}</h3>
                    <p className="mt-2 leading-relaxed text-sage">{m.body}</p>
                  </div>
                </article>
              );
            })}
            {/* room so the last year can reach the reading line */}
            <div aria-hidden="true" className="w-[20vw] shrink-0" />
          </div>
        </div>

        <p className="mt-14 text-sm text-sage-2 tabular-nums">
          {active + 1} of {n}
          {active === 0 && <span className="ml-3">Scroll to move through the years</span>}
        </p>
      </div>
    </div>
  );
}

function StackedRail() {
  return (
    <ol className="relative border-l border-edge">
      {milestones.map((m) => (
        <li key={m.year} className="relative pb-12 pl-7 last:pb-0">
          <span className="absolute -left-[6px] top-3 h-[11px] w-[11px] bg-lime" />
          <div className={cn("font-display text-6xl font-extrabold leading-none tracking-[-0.04em] tabular-nums", outline)}>
            {m.year.replace("-", "–")}
          </div>
          <h3 className="display-sm mt-4 text-cream">{m.title}</h3>
          <p className="mt-2 max-w-md leading-relaxed text-sage">{m.body}</p>
        </li>
      ))}
    </ol>
  );
}
