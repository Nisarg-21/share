import { useCallback, useState, type KeyboardEvent } from "react";
import { voices } from "@/data/team";
import Icon from "@/components/ui/Icon";
import { initials } from "@/components/ui/Avatar";
import { cn } from "@/lib/utils";

/**
 * Alumni testimonials as an editorial feature: one voice at a time, the
 * portrait on one side and the quote, name and role on the other. Moves only
 * when asked, by the arrows, the dots, or the left/right keys.
 */
export default function VoicesSlider() {
  const [index, setIndex] = useState(0);
  const total = voices.length;
  const go = useCallback((n: number) => setIndex(((n % total) + total) % total), [total]);
  const v = voices[index];

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Alumni testimonials"
      onKeyDown={onKey}
      className="grid gap-8 md:grid-cols-[15rem_minmax(0,1fr)] md:items-center md:gap-12 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14"
    >
      {/* portrait, about as tall as the testimonial beside it */}
      <div key={`p-${index}`} className="anim-fade-up mx-auto w-56 md:w-full">
        <div className="portrait-stage relative isolate aspect-[4/5] overflow-hidden rounded-2xl border border-edge">
          {v.photo ? (
            <img
              src={v.photo}
              alt={`Portrait of ${v.name}`}
              className="absolute inset-x-0 bottom-0 z-[1] mx-auto h-[92%] w-auto max-w-none object-contain object-bottom"
            />
          ) : (
            <span className="absolute inset-0 grid place-items-center font-display text-6xl font-bold text-sage-2">
              {initials(v.name)}
            </span>
          )}
          <span aria-hidden="true" className="absolute left-0 top-0 z-[2] h-1.5 w-16 bg-lime" />
        </div>
      </div>

      {/* quote */}
      <div className="flex flex-col">
        <div aria-live="polite" className="min-h-[16rem] md:min-h-[20rem]">
          <blockquote key={`q-${index}`} className="anim-fade-up">
            <p className="text-[1.35rem] leading-[1.4] tracking-[-0.01em] text-cream text-pretty md:text-[1.85rem]">
              “{v.quote}”
            </p>
            <footer className="mt-8 border-t border-edge pt-5">
              <p className="font-display text-lg font-bold text-cream">{v.name}</p>
              <p className="mt-1 text-sm text-sage">{v.role}</p>
            </footer>
          </blockquote>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 md:mt-auto">
          <div className="flex items-center gap-1" role="group" aria-label="Choose a testimonial">
            {voices.map((voice, i) => (
              <button
                key={voice.name}
                type="button"
                aria-label={`${voice.name}, testimonial ${i + 1} of ${total}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className="grid h-8 w-8 place-items-center"
              >
                <span
                  className={cn(
                    "block h-2 rounded-full transition-all duration-300",
                    i === index ? "w-6 bg-lime" : "w-2 bg-edge-2 hover:bg-sage-2",
                  )}
                />
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => go(index + dir)}
                aria-label={dir === -1 ? "Previous testimonial" : "Next testimonial"}
                className="grid h-11 w-11 place-items-center rounded-full border border-edge-2 text-cream transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-black"
              >
                <Icon name="arrow" className={cn("h-4 w-4", dir === -1 && "rotate-180")} strokeWidth={1.9} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
