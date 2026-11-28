import { useCallback, useId, useLayoutEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { useInView } from "@/lib/useInView";
import { cn } from "@/lib/utils";

type Step = { title: string; note: string };

/** The road, in a 1000 x 300 box: it winds up from the left to the goal. */
const ROAD = "M 20 262 C 120 262, 140 168, 240 170 S 360 250, 460 236 S 570 120, 670 128 S 790 200, 860 132 S 925 52, 968 40";
const W = 1000;
const H = 300;
/** Where each step sits along the road, as a share of its length. */
const AT = [0.06, 0.26, 0.45, 0.63, 0.81];
/** Total time for the road to draw itself; the stops appear as it passes. */
const DRAW_MS = 2400;

type Pt = { x: number; y: number };

/**
 * The year as a road to a goal, in the spirit of a "steps to success"
 * slide: a winding road draws itself from the first step to an arrow at the
 * top, and each numbered stop appears as the road reaches it, its label
 * alternating above and below. On phones it becomes a vertical road with the
 * steps beside it.
 */
export default function JourneyRoad({ steps, goal }: { steps: Step[]; goal: string }) {
  const uid = useId().replace(/:/g, "");
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const [pts, setPts] = useState<Pt[] | null>(null);
  const [end, setEnd] = useState<{ x: number; y: number; a: number } | null>(null);

  useLayoutEffect(() => {
    const el = path.current;
    if (!el) return;
    const len = el.getTotalLength();
    setPts(AT.slice(0, steps.length).map((f) => el.getPointAtLength(len * f)));
    const p = el.getPointAtLength(len);
    const q = el.getPointAtLength(len - 4);
    setEnd({ x: p.x, y: p.y, a: (Math.atan2(p.y - q.y, p.x - q.x) * 180) / Math.PI });
  }, [steps.length]);

  const enter = useCallback(() => box.current?.classList.add("is-in"), []);
  useInView(box, enter, { threshold: 0.3 });

  return (
    <>
      {/* ───────── wide screens: the road ───────── */}
      <div ref={box} className="relative hidden py-36 md:block">
        <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id={`road-${uid}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2="0">
                <stop offset="0" stopColor="var(--color-edge-2)" />
                <stop offset="0.55" stopColor="var(--color-lime)" stopOpacity="0.55" />
                <stop offset="1" stopColor="var(--color-lime)" />
              </linearGradient>
              <mask id={`draw-${uid}`} maskUnits="userSpaceOnUse" x="-40" y="-60" width={W + 80} height={H + 120}>
                <path d={ROAD} pathLength={1} className="road-draw" fill="none" stroke="#fff" strokeWidth="60" strokeLinecap="round" />
              </mask>
            </defs>
            <g mask={`url(#draw-${uid})`}>
              {/* soft glow under the road */}
              <path d={ROAD} fill="none" stroke="var(--color-lime)" strokeOpacity="0.12" strokeWidth="58" strokeLinecap="round" />
              <path ref={path} d={ROAD} fill="none" stroke={`url(#road-${uid})`} strokeWidth="34" strokeLinecap="round" />
              {/* the dashed centre line */}
              <path d={ROAD} fill="none" stroke="var(--color-ink)" strokeOpacity="0.7" strokeWidth="2.5" strokeDasharray="14 12" />
              {end && (
                <polygon
                  points="-6,-30 40,0 -6,30"
                  fill="var(--color-lime)"
                  transform={`translate(${end.x} ${end.y}) rotate(${end.a})`}
                />
              )}
            </g>
          </svg>

          {pts?.map((p, i) => {
            const above = i % 2 === 1;
            const delay = 200 + AT[i] * DRAW_MS;
            return (
              <div
                key={steps[i].title}
                className="absolute"
                style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
              >
                <span
                  className="road-stop absolute left-0 top-0 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lime font-display text-base font-extrabold text-black shadow-[0_0_0_6px_var(--color-ink),0_0_30px_rgba(0,199,130,0.45)]"
                  style={{ ["--sd" as string]: `${delay}ms` }}
                >
                  {i + 1}
                </span>
                <div
                  className={cn(
                    "road-stop glass absolute left-0 w-[12rem] -translate-x-1/2 rounded-2xl p-4 lg:w-[14rem] lg:p-5",
                    above ? "bottom-10" : "top-10",
                  )}
                  style={{ ["--sd" as string]: `${delay + 150}ms` }}
                >
                  <span className="inline-block rounded-md bg-lime px-2 py-0.5 font-display text-xs font-extrabold text-black">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2.5 font-display text-lg font-bold leading-tight text-cream">{steps[i].title}</h3>
                  <p className="mt-1.5 text-[0.85rem] leading-snug text-sage">{steps[i].note}</p>
                </div>
              </div>
            );
          })}

          {end && (
            <div
              className="road-stop absolute w-[8rem] text-right lg:w-[11rem]"
              style={{
                left: `${(end.x / W) * 100}%`,
                top: `${(end.y / H) * 100}%`,
                /* above the arrow's tip, clear of the last cards */
                translate: "calc(-100% + 1.25rem) calc(-100% - 2rem)",
                ["--sd" as string]: `${200 + DRAW_MS}ms`,
              }}
            >
              <p className="text-xs font-semibold text-sage">The goal</p>
              <p className="font-display text-lg font-extrabold leading-tight text-cream lg:text-2xl">{goal}</p>
            </div>
          )}
        </div>
      </div>

      {/* ───────── phones: the road runs down the page ───────── */}
      <ol className="relative mt-4 md:hidden">
        <span
          aria-hidden="true"
          className="absolute bottom-6 left-[1.05rem] top-2 w-4 rounded-full bg-gradient-to-b from-edge-2 via-lime/60 to-lime"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-6 left-[1.53rem] top-2 w-[2px] bg-[repeating-linear-gradient(to_bottom,var(--color-ink)_0_10px,transparent_10px_20px)] opacity-70"
        />
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-5 pb-6">
            <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lime font-display font-extrabold text-black shadow-[0_0_0_5px_var(--color-ink)]">
              {i + 1}
            </span>
            <div className="glass flex-1 rounded-2xl p-4">
              <h3 className="font-display text-lg font-bold leading-tight text-cream">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-snug text-sage">{s.note}</p>
            </div>
          </li>
        ))}
        <li className="relative flex items-center gap-5">
          <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lime text-black shadow-[0_0_0_5px_var(--color-ink)]">
            <Icon name="arrowUpRight" className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <div>
            <p className="text-xs font-semibold text-sage">The goal</p>
            <p className="font-display text-xl font-extrabold leading-tight text-cream">{goal}</p>
          </div>
        </li>
      </ol>
    </>
  );
}
