import { useCallback, useRef, useState } from "react";
import { yearFlow, type Phase } from "@/data/events";
import { cn } from "@/lib/utils";
import Icon from "@/components/ui/Icon";
import { useInView } from "@/lib/useInView";

const TONE: Record<Phase, { dot: string; chip: string; text: string }> = {
  done: {
    dot: "border-leaf bg-leaf text-ink",
    chip: "border-leaf/35 bg-leaf/10 text-leaf",
    text: "text-sage",
  },
  now: {
    dot: "border-lime bg-lime text-ink",
    chip: "border-lime/45 bg-lime/15 text-lime",
    text: "text-cream",
  },
  next: {
    dot: "border-edge-2 bg-ink-2 text-sage-2",
    chip: "border-edge bg-ink-2 text-sage-2",
    text: "text-sage",
  },
};

/**
 * "This year at ShARE" — the chapter year laid out left to right in the order
 * the steps arrive, with the track filled up to wherever the year currently is.
 *
 * The fill draws itself once the rail scrolls into view. On phones the rail
 * scrolls horizontally with snap points; on desktop all five steps fit.
 */
export default function YearFlow() {
  const rail = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  const nowIndex = Math.max(
    0,
    yearFlow.findIndex((s) => s.phase === "now"),
  );
  const count = yearFlow.length;
  /* Stop the fill at the centre of the current step. */
  const fill = ((nowIndex + 0.5) / count) * 100;

  useInView(rail, useCallback(() => setDrawn(true), []), { threshold: 0.25 });

  return (
    <div ref={rail}>
      {/* progress read-out */}
      <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <span className="mono-label text-sage-2">
          Step {nowIndex + 1} <span className="text-edge-2">/</span> {count}
        </span>
        <span className="hidden h-px flex-1 bg-edge md:block" />
        <span className="flex items-center gap-5 text-[0.7rem] text-sage-2">
          {(
            [
              ["done", "Done"],
              ["now", "You are here"],
              ["next", "Upcoming"],
            ] as const
          ).map(([phase, label]) => (
            <span key={phase} className="inline-flex items-center gap-2">
              <span
                className={cn(
                  "h-2 w-2 rounded-full border",
                  TONE[phase].dot,
                )}
              />
              {label}
            </span>
          ))}
        </span>
      </div>

      <div className="no-scrollbar -mx-5 overflow-x-auto px-5 pb-2 md:mx-0 md:overflow-visible md:px-0">
        <div className="group/rail relative flex min-w-[48rem] snap-x snap-mandatory md:min-w-0">
          {/* the track and its fill, pinned to the row of dots */}
          <div className="pointer-events-none absolute left-0 right-0 top-[4.1rem] h-px">
            <div className="absolute inset-0 bg-edge" />
            <div
              className="absolute inset-y-0 left-0 bg-lime transition-[width] duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)]"
              style={{ width: drawn ? `${fill}%` : "0%" }}
            />
            {/* travelling head of the fill */}
            <span
              className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-lime shadow-[0_0_14px_4px_rgba(159,232,112,0.5)] transition-[left] duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)]"
              style={{ left: drawn ? `${fill}%` : "0%" }}
            />
          </div>

          {yearFlow.map((step, i) => {
            const tone = TONE[step.phase];
            return (
              <div
                key={step.title}
                className={cn(
                  "group/step relative flex w-[15rem] shrink-0 snap-start flex-col px-3 md:w-auto md:flex-1",
                  "transition-opacity duration-500",
                  "md:group-hover/rail:opacity-45 md:hover:!opacity-100",
                )}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                {/* phase chip */}
                <span
                  className={cn(
                    "mono-label mb-4 inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/step:-translate-y-0.5",
                    tone.chip,
                  )}
                >
                  {step.phase === "done" && (
                    <Icon name="check" className="h-2.5 w-2.5" strokeWidth={2.6} />
                  )}
                  {step.phase === "now" && (
                    <Icon name="pin" className="h-2.5 w-2.5" strokeWidth={2.2} />
                  )}
                  {step.label}
                </span>

                {/* node */}
                <span className="relative mb-6 flex h-4 items-center">
                  <span
                    className={cn(
                      "relative z-10 grid h-4 w-4 place-items-center rounded-full border-2 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/step:scale-125",
                      tone.dot,
                      drawn ? "opacity-100" : "opacity-0",
                    )}
                    style={{ transitionDelay: `${300 + i * 160}ms` }}
                  >
                    {step.phase === "now" && (
                      <span className="anim-pulse-ring absolute inset-0 rounded-full bg-lime" />
                    )}
                  </span>
                  {/* tick down to the card */}
                  <span className="absolute left-[7px] top-4 h-5 w-px bg-gradient-to-b from-edge-2 to-transparent" />
                </span>

                <div className="pt-1">
                  <h3
                    className={cn(
                      "display-sm transition-colors duration-400",
                      step.phase === "now" ? "text-lime" : "text-cream",
                      "group-hover/step:text-lime",
                    )}
                  >
                    {step.title}
                  </h3>
                  <p className={cn("mt-2 text-sm leading-relaxed", tone.text)}>
                    {step.note}
                  </p>
                </div>

                {/* hairline divider between steps on desktop */}
                {i < count - 1 && (
                  <span className="absolute right-0 top-[5.5rem] hidden h-16 w-px bg-gradient-to-b from-edge/80 to-transparent md:block" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <p className="mono-label mt-6 flex items-center gap-2 text-sage-2 md:hidden">
        <Icon name="arrow" className="h-3 w-3" strokeWidth={2} />
        Swipe through the year
      </p>
    </div>
  );
}
