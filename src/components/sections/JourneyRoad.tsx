import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

type Step = { title: string; note: string };
type Pt = { x: number; y: number };

/* ───────────────────────── the geometry ─────────────────────────
   Everything is drawn in a 1200 x 800 box. The road's centre line is a
   chain of cubic curves that starts below the bottom edge (at the viewer's
   feet) and winds up to the summit. The road is a filled shape around that
   line whose width shrinks with the climb, so it reads in perspective. */

const W = 1200;
const H = 800;

const CURVES: [Pt, Pt, Pt, Pt][] = [
  [
    { x: 480, y: 840 },
    { x: 480, y: 700 },
    { x: 830, y: 690 },
    { x: 800, y: 575 },
  ],
  [
    { x: 800, y: 575 },
    { x: 772, y: 470 },
    { x: 410, y: 500 },
    { x: 435, y: 390 },
  ],
  [
    { x: 430, y: 390 },
    { x: 455, y: 300 },
    { x: 735, y: 320 },
    { x: 715, y: 235 },
  ],
  [
    { x: 715, y: 235 },
    { x: 700, y: 175 },
    { x: 590, y: 165 },
    { x: 600, y: 98 },
  ],
];
const SUMMIT: Pt = { x: 600, y: 98 };

/** Signs sit outside these lines (in the 1200-wide box); the road stays inside. */
const SIGN_LEFT = 312;
const SIGN_RIGHT = W - 312;

/** Where each step sits along the climb, as a share of the road's length. */
const AT = [0.12, 0.33, 0.53, 0.72, 0.89];

const bez = ([a, b, c, d]: [Pt, Pt, Pt, Pt], t: number): Pt => {
  const u = 1 - t;
  return {
    x:
      u * u * u * a.x +
      3 * u * u * t * b.x +
      3 * u * t * t * c.x +
      t * t * t * d.x,
    y:
      u * u * u * a.y +
      3 * u * u * t * b.y +
      3 * u * t * t * c.y +
      t * t * t * d.y,
  };
};

/* the centre line as evenly spaced points, with its length so far */
const LINE: Pt[] = CURVES.flatMap((c, i) =>
  Array.from({ length: 90 }, (_, k) => bez(c, (k + (i ? 1 : 0)) / 90)),
);
const LEN: number[] = LINE.reduce<number[]>(
  (acc, p, i) => [
    ...acc,
    i ? acc[i - 1] + Math.hypot(p.x - LINE[i - 1].x, p.y - LINE[i - 1].y) : 0,
  ],
  [],
);
const TOTAL = LEN[LEN.length - 1];

/** The point a share `s` of the way along the road. */
const at = (s: number): Pt => {
  const target = Math.min(1, Math.max(0, s)) * TOTAL;
  let i = LEN.findIndex((l) => l >= target);
  if (i <= 0) i = 1;
  const f = (target - LEN[i - 1]) / (LEN[i] - LEN[i - 1] || 1);
  return {
    x: LINE[i - 1].x + (LINE[i].x - LINE[i - 1].x) * f,
    y: LINE[i - 1].y + (LINE[i].y - LINE[i - 1].y) * f,
  };
};

/** Road width at share `s`: wide at your feet, narrow at the summit. */
const widthAt = (s: number) => 190 - 160 * Math.pow(s, 0.75);

/* the two edges of the road, point by point along the centre line */
const EDGES = LINE.map((p, i) => {
  const q = LINE[Math.min(i + 1, LINE.length - 1)];
  const r = LINE[Math.max(i - 1, 0)];
  const dx = q.x - r.x;
  const dy = q.y - r.y;
  const n = Math.hypot(dx, dy) || 1;
  const half = widthAt(LEN[i] / TOTAL) / 2;
  return {
    l: `${(p.x - (dy / n) * half).toFixed(1)} ${(p.y + (dx / n) * half).toFixed(1)}`,
    r: `${(p.x + (dy / n) * half).toFixed(1)} ${(p.y - (dx / n) * half).toFixed(1)}`,
  };
});

/** The road from the foot up to a share `s` of its length, as one shape. */
const roadTo = (s: number) => {
  const n = LEN.filter((l) => l <= s * TOTAL).length;
  if (n < 2) return "";
  const part = EDGES.slice(0, n);
  return `M${part.map((e) => e.l).join(" L")} L${part
    .map((e) => e.r)
    .reverse()
    .join(" L")} Z`;
};

const ROAD_SHAPE = roadTo(1);

const CENTRE = `M${LINE.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L")}`;

/* each step's marker on the road, and its signpost on the side the road
   is not: a marker right of centre gets its sign on the right edge */
const STOPS = AT.map((s) => {
  const p = at(s);
  const side: "left" | "right" = p.x > W / 2 ? "right" : "left";
  return { s, p, side };
});

const pct = (p: Pt) => ({
  left: `${(p.x / W) * 100}%`,
  top: `${(p.y / H) * 100}%`,
});

/**
 * One academic year as a climb: a road in perspective that winds up a green
 * peak to the goal at the summit. Scrolling drives it. The road lights up
 * behind a glowing marker, and each step's signpost switches on as the
 * marker passes it. On phones it becomes a vertical road with the steps
 * beside it. With reduced motion the whole climb is shown lit.
 */
export default function JourneyRoad({
  steps,
  goal,
}: {
  steps: Step[];
  goal: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      setP(1);
      return;
    }
    let frame = 0;
    // The climb is pinned (sticky) inside a taller box. Scrolling through
    // that box moves the marker from the foot of the road to the summit.
    const measure = () => {
      frame = 0;
      const el = box.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const top = window.innerWidth >= 768 ? 80 : 64; // the fixed header
      const travel = r.height - (window.innerHeight - top);
      const next = travel > 0 ? (top - r.top) / travel : 1;
      setP(Math.min(1, Math.max(0, next)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const head = at(p);
  const reached = (s: number) => p >= s - 0.005;
  const summit = p > 0.985;

  return (
    <>
      {/* ───────── wide screens: the climb ───────── */}
      <div
        ref={box}
        className="relative hidden md:block"
        style={{ height: still ? "auto" : "calc(100vh - 5rem + 120vh)" }}
      >
        <div
          className={cn(
            "flex items-center justify-center",
            !still && "sticky top-20 h-[calc(100vh-5rem)]",
          )}
        >
          <div
            className="relative w-full pt-24"
            style={{ maxWidth: "min(72rem, calc((100vh - 12rem) * 1.5))" }}
          >
            <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="absolute inset-0 h-full w-full overflow-visible [mask-image:linear-gradient(to_bottom,#000_82%,transparent_100%)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="jr-peak" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0"
                      stopColor="var(--color-lime)"
                      stopOpacity="0.3"
                    />
                    <stop
                      offset="0.65"
                      stopColor="var(--color-lime)"
                      stopOpacity="0.06"
                    />
                    <stop
                      offset="1"
                      stopColor="var(--color-lime)"
                      stopOpacity="0"
                    />
                  </linearGradient>
                  <linearGradient id="jr-ridge" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0"
                      stopColor="var(--color-cream)"
                      stopOpacity="0.08"
                    />
                    <stop
                      offset="1"
                      stopColor="var(--color-cream)"
                      stopOpacity="0"
                    />
                  </linearGradient>
                  <linearGradient id="jr-lit" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0" stopColor="#00a36b" />
                    <stop offset="1" stopColor="#3dffb5" />
                  </linearGradient>
                </defs>

                {/* the mountain: a far ridge and the peak the road climbs */}
                <path
                  d="M-40 800 L250 430 L380 560 L520 380 L700 800 Z"
                  fill="url(#jr-ridge)"
                />
                <path
                  d="M820 800 L980 470 L1080 560 L1240 360 L1240 800 Z"
                  fill="url(#jr-ridge)"
                />
                <path
                  d={`M140 800 L${SUMMIT.x} 40 L1080 800 Z`}
                  fill="url(#jr-peak)"
                />

                {/* the road, unlit, then lit up to the marker */}
                <path
                  d={ROAD_SHAPE}
                  fill="var(--color-panel-2)"
                  stroke="var(--color-edge-2)"
                  strokeWidth="1.5"
                />
                {/* the lit part: exactly the road up to the marker */}
                <path data-lit={p.toFixed(3)} d={roadTo(p)} fill="url(#jr-lit)" />
                <path
                  d={CENTRE}
                  fill="none"
                  stroke="var(--color-cream)"
                  strokeOpacity="0.55"
                  strokeWidth="3"
                  strokeDasharray="16 14"
                />

                {/* the summit */}
                <polygon
                  points={`${SUMMIT.x - 34},${SUMMIT.y + 6} ${SUMMIT.x},${SUMMIT.y - 52} ${SUMMIT.x + 34},${SUMMIT.y + 6}`}
                  fill={summit ? "var(--color-lime)" : "var(--color-edge-2)"}
                  style={{
                    transition: "fill .5s ease",
                    filter: summit
                      ? "drop-shadow(0 0 18px rgba(0,199,130,.7))"
                      : "none",
                  }}
                />

                {/* leader lines from each marker to its sign */}
                {STOPS.map(({ s, p: m, side }) => (
                  <line
                    key={s}
                    x1={m.x}
                    y1={m.y}
                    x2={side === "right" ? SIGN_RIGHT : SIGN_LEFT}
                    y2={m.y}
                    stroke={
                      reached(s) ? "var(--color-lime)" : "var(--color-edge-2)"
                    }
                    strokeWidth="1.5"
                    strokeDasharray="3 5"
                    style={{ transition: "stroke .4s ease" }}
                  />
                ))}

                {/* the markers on the road */}
                {STOPS.map(({ s, p: m }) => (
                  <circle
                    key={s}
                    cx={m.x}
                    cy={m.y}
                    r={7 + widthAt(s) * 0.06}
                    /* passed: a white stud ringed dark on the lit road;
                       ahead: a hollow ring on the unlit road */
                    fill={reached(s) ? "#ffffff" : "var(--color-panel)"}
                    stroke={reached(s) ? "#04291c" : "var(--color-cream)"}
                    strokeWidth={reached(s) ? 4 : 3}
                    style={{ transition: "fill .4s ease, stroke .4s ease" }}
                  />
                ))}

                {/* you are here */}
                {p > 0.002 && !summit && (
                  <circle
                    cx={head.x}
                    cy={head.y}
                    r={6 + widthAt(p) * 0.05}
                    fill="#eafff6"
                    style={{
                      filter:
                        "drop-shadow(0 0 10px #00c782) drop-shadow(0 0 22px rgba(0,199,130,.6))",
                    }}
                  />
                )}
              </svg>

              {/* the signposts */}
              {STOPS.map(({ s, p: m, side }, i) => {
                const on = reached(s);
                return (
                  <div
                    key={steps[i].title}
                    className="absolute w-[clamp(12rem,22vw,19rem)] -translate-y-1/2"
                    style={
                      side === "right"
                        ? {
                            top: pct(m).top,
                            left: `${(SIGN_RIGHT / W) * 100}%`,
                          }
                        : {
                            top: pct(m).top,
                            right: `${100 - (SIGN_LEFT / W) * 100}%`,
                          }
                    }
                  >
                    <div
                      className={cn(
                        "flex -skew-x-[8deg] items-stretch overflow-hidden rounded-md border transition-[border-color,box-shadow,opacity] duration-500",
                        on
                          ? "border-lime/60 opacity-100 shadow-[0_18px_40px_-22px_rgba(0,199,130,0.55)]"
                          : "border-edge opacity-55",
                      )}
                    >
                      <span
                        className={cn(
                          "grid w-16 shrink-0 place-items-center font-display text-2xl font-extrabold transition-colors duration-500",
                          on ? "bg-lime text-black" : "bg-edge text-sage",
                        )}
                      >
                        <span className="skew-x-[8deg]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </span>
                      <div className="flex-1 bg-panel px-5 py-3.5">
                        <div className="skew-x-[8deg]">
                          <h3 className="font-display text-lg font-bold leading-tight text-cream">
                            {steps[i].title}
                          </h3>
                          <p className="mt-1 text-[0.85rem] leading-snug text-sage">
                            {steps[i].note}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* the goal, above the summit */}
              <div
                className="absolute w-[24rem] -translate-x-1/2 -translate-y-full text-center"
                style={{
                  left: pct(SUMMIT).left,
                  top: `calc(${pct(SUMMIT).top} - 4.25rem)`,
                }}
              >
                <p
                  className={cn(
                    "text-sm font-semibold transition-colors duration-500",
                    summit ? "text-accent" : "text-sage",
                  )}
                >
                  The goal
                </p>
                <p
                  className={cn(
                    "mt-1 font-display text-2xl font-extrabold leading-tight transition-colors duration-500 lg:text-3xl",
                    summit ? "text-cream" : "text-sage-2",
                  )}
                >
                  {goal}
                </p>
              </div>
            </div>

            {/* a nudge before the climb starts */}
            {!still && (
              <p
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-x-0 -bottom-2 flex items-center justify-center gap-2 text-sm font-semibold text-sage transition-opacity duration-500",
                  p > 0.03 ? "opacity-0" : "opacity-100",
                )}
              >
                <Icon
                  name="arrowDown"
                  className="h-4 w-4 animate-bounce"
                  strokeWidth={2}
                />
                Scroll to climb
              </p>
            )}
          </div>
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
              <h3 className="font-display text-lg font-bold leading-tight text-cream">
                {s.title}
              </h3>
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
            <p className="font-display text-xl font-extrabold leading-tight text-cream">
              {goal}
            </p>
          </div>
        </li>
      </ol>
    </>
  );
}
