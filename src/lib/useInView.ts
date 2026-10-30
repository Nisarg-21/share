import { useEffect, type RefObject } from "react";

/**
 * Calls `onEnter` the first time the element is in view.
 *
 * IntersectionObserver callbacks are only delivered while the page is actually
 * rendering, so a tab that loads in the background can leave every reveal
 * stuck at opacity 0 until it is focused. The timer below is the safety net:
 * once it fires we measure the element ourselves and reveal it if it is on
 * screen, then keep observing for anything still below the fold.
 */
export function useInView(
  ref: RefObject<HTMLElement | null>,
  onEnter: () => void,
  {
    threshold = 0.15,
    rootMargin = "0px",
    fallbackAfter = 1200,
  }: { threshold?: number; rootMargin?: string; fallbackAfter?: number } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let done = false;
    const enter = () => {
      if (done) return;
      done = true;
      onEnter();
      io.disconnect();
      window.clearTimeout(timer);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) enter();
      },
      { threshold, rootMargin },
    );
    io.observe(el);

    const timer = window.setTimeout(() => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) enter();
    }, fallbackAfter);

    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, threshold, rootMargin, fallbackAfter]);
}
