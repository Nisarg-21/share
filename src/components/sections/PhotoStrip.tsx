import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/**
 * A horizontal strip of photos that you move by hand: swipe or scroll on
 * touch, arrows on desktop. Every item keeps the same crop. Nothing moves
 * on its own.
 */
export default function PhotoStrip({
  label,
  children,
  itemClassName = "w-[82%] sm:w-[46%] lg:w-[31%]",
  count,
}: {
  label: string;
  children: ReactNode[];
  itemClassName?: string;
  count: number;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const step = (dir: -1 | 1) => {
    const el = track.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const by = first ? first.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * by, behavior: "smooth" });
  };

  return (
    <div role="region" aria-label={label}>
      <div
        ref={track}
        onScroll={measure}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 md:mx-0 md:scroll-px-0 md:px-0"
      >
        {children.map((child, i) => (
          <div key={i} className={cn("shrink-0 snap-start", itemClassName)}>
            {child}
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm text-sage-2">
          {count} photos<span className="md:hidden">, swipe for more</span>
        </p>
        <div className="flex gap-2">
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => step(dir)}
              disabled={dir === -1 ? edges.start : edges.end}
              aria-label={dir === -1 ? "Previous photos" : "Next photos"}
              className="grid h-11 w-11 place-items-center rounded-full border border-edge-2 text-cream transition-colors duration-300 enabled:hover:border-lime enabled:hover:bg-lime enabled:hover:text-black disabled:opacity-35"
            >
              <Icon name="arrow" className={cn("h-4 w-4", dir === -1 && "rotate-180")} strokeWidth={1.9} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
