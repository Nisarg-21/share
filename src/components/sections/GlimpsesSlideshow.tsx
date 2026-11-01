import { useCallback, useEffect, useState } from "react";
import type { Figure } from "@/data/images";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const INTERVAL = 5000;

/**
 * The Home "Glimpses" slideshow from the content doc: each photo shown whole
 * over a blurred, enlarged copy of itself, crossfading on a timer, with the
 * "Growing change makers" line across the bottom.
 */
export default function GlimpsesSlideshow({ slides, line }: { slides: Figure[]; line: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = slides.length;

  const go = useCallback((n: number) => setIndex(((n % total) + total) % total), [total]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [index, paused, go]);

  return (
    <div
      className="relative overflow-hidden rounded-3xl bg-black"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Glimpses of Learning in Action"
    >
      <div className="relative aspect-[4/5] sm:aspect-[16/9]">
        {slides.map((s, i) => (
          <div
            key={s.file}
            aria-hidden={i !== index}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000 ease-out",
              i === index ? "opacity-100" : "opacity-0",
            )}
          >
            {/* blurred copy fills the frame */}
            <img
              src={s.src ?? undefined}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
            />
            {/* the photo itself, whole */}
            <img
              src={s.src ?? undefined}
              alt={s.alt}
              decoding="async"
              className={cn(
                "relative mx-auto h-full w-auto max-w-full object-contain transition-transform duration-[6000ms] ease-linear",
                i === index ? "scale-[1.04]" : "scale-100",
              )}
            />
          </div>
        ))}

        {/* the line */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-6 pb-16 pt-24 text-center md:pb-20">
          <p className="font-display text-3xl font-extrabold uppercase tracking-[0.08em] text-cream md:text-5xl">
            {line}
          </p>
        </div>
      </div>

      {/* controls */}
      <div className="absolute inset-x-0 bottom-5 flex items-center justify-between px-5 md:px-8">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose a photo">
          {slides.map((s, i) => (
            <button
              key={s.file}
              role="tab"
              aria-selected={i === index}
              aria-label={`Photo ${i + 1} of ${total}`}
              onClick={() => go(i)}
              className="py-2"
            >
              <span
                className={cn(
                  "block h-[3px] rounded-full transition-all duration-500",
                  i === index ? "w-9 bg-lime" : "w-4 bg-white/40 hover:bg-white/70",
                )}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              onClick={() => go(index + dir)}
              aria-label={dir === -1 ? "Previous photo" : "Next photo"}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-black/40 text-cream backdrop-blur transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-black"
            >
              <Icon name="arrow" className={cn("h-4 w-4", dir === -1 && "rotate-180")} strokeWidth={1.9} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
