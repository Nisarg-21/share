import { useEffect, useRef } from "react";

/**
 * Writes scroll progress (0 to 1) into `--p` on the element. Progress runs
 * from the moment the element's top enters the bottom of the viewport until
 * its top reaches `end` (a fraction of the viewport height from the top).
 * CSS does the rest, so a frame costs one rect read and one style write.
 */
export function useScrollVar<T extends HTMLElement>(end = 0.25) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (vh - top) / (vh - vh * end)));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [end]);

  return ref;
}
