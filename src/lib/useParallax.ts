import { useEffect, useRef } from "react";

/**
 * Translates an element against the scroll by `strength` px for every viewport
 * scrolled. One passive listener, one rAF, one transform write — no layout
 * reads per frame beyond the element's own offset.
 */
export function useParallax<T extends HTMLElement>(strength = 60) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      /* -1 when the element is below the fold, 1 when it is above. */
      const k = (window.innerHeight / 2 - (r.top + r.height / 2)) / window.innerHeight;
      el.style.transform = `translate3d(0, ${(k * strength).toFixed(2)}px, 0)`;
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
  }, [strength]);

  return ref;
}

/**
 * Writes the pointer position into `--px` / `--py` (0–1) on the element, for
 * spotlight and tilt effects driven entirely by CSS.
 */
export function usePointerVars<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--px", String((e.clientX - r.left) / r.width));
      el.style.setProperty("--py", String((e.clientY - r.top) / r.height));
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  return ref;
}
