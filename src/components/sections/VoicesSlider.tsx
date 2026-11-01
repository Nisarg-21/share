import { useCallback, useEffect, useRef, useState } from "react";
import { voices } from "@/data/team";
import Avatar from "@/components/ui/Avatar";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const INTERVAL = 8000;

/**
 * All four alumni testimonials in a slider. Advances on its own, pauses while
 * the pointer is inside or focus is within, and re-mounts the quote on each
 * change so the type animates in.
 */
export default function VoicesSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = voices.length;

  const go = useCallback(
    (next: number) => setIndex(((next % total) + total) % total),
    [total],
  );

  const timer = useRef<number | null>(null);
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [index, paused, go]);

  const v = voices[index];

  return (
    <div
      className="relative grid gap-10 border-t border-edge pt-10 md:grid-cols-12 md:pt-14"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* who is speaking, as a list you can pick from */}
      <div
        className="order-2 flex flex-col md:order-1 md:col-span-4"
        role="tablist"
        aria-label="Alumni testimonials"
      >
        {voices.map((voice, i) => (
          <button
            key={voice.name}
            role="tab"
            aria-selected={i === index}
            onClick={() => go(i)}
            className={cn(
              "group/v relative border-b border-edge py-4 text-left transition-colors duration-300",
              i === index ? "text-cream" : "text-sage-2 hover:text-sage",
            )}
          >
            <span className="block font-semibold">{voice.name}</span>
            <span className="mt-0.5 block text-sm opacity-80">{voice.role}</span>
            {/* progress: fills while this quote is showing */}
            <span className="absolute -bottom-px left-0 h-[2px] w-full overflow-hidden">
              {i === index && (
                <span
                  key={`${index}-${paused}`}
                  className="block h-full origin-left bg-lime"
                  style={{
                    animation: paused
                      ? "none"
                      : `wipe-in ${INTERVAL}ms linear both`,
                    transform: paused ? "scaleX(1)" : undefined,
                  }}
                />
              )}
            </span>
          </button>
        ))}
      </div>

      <div className="order-1 md:order-2 md:col-span-7 md:col-start-6">
        <div className="relative min-h-[14rem] md:min-h-[16rem]">
          <blockquote key={index} className="anim-fade-up">
            <p className="text-[1.5rem] font-normal leading-[1.35] tracking-[-0.015em] text-cream text-pretty md:text-[2rem]">
              <span className="text-lime">“</span>
              {v.quote}
              <span className="text-lime">”</span>
            </p>
            <footer className="mt-8 flex items-center gap-4">
              <Avatar name={v.name} src={v.photo} size="lg" />
              <div>
                <div className="font-semibold text-cream">{v.name}</div>
                <div className="text-sm text-sage">{v.role}</div>
              </div>
            </footer>
          </blockquote>
        </div>

        <div className="mt-10 flex gap-2">
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              onClick={() => go(index + dir)}
              aria-label={dir === -1 ? "Previous testimonial" : "Next testimonial"}
              className="group grid h-11 w-11 place-items-center rounded border border-edge-2 text-cream transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-black"
            >
              <Icon
                name="arrow"
                className={cn("h-4 w-4", dir === -1 && "rotate-180")}
                strokeWidth={1.9}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
