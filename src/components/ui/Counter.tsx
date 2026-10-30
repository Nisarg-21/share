import { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "@/lib/useInView";

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Counts up to `value` once, the first time it scrolls into view, then swaps in
 * the exact display string (so "10,000+" keeps its plus sign).
 */
export default function Counter({
  value,
  display,
  plain = false,
  duration = 1100,
}: {
  value: number;
  display: string;
  /** Skip thousands separators — used for years. */
  plain?: boolean;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const raf = useRef(0);
  const [text, setText] = useState(() =>
    reduced() ? display : plain ? String(Math.max(0, value - 40)) : "0",
  );

  const run = useCallback(() => {
    if (reduced()) {
      setText(display);
      return;
    }
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / duration);
      const n = Math.round(value * (1 - Math.pow(1 - k, 3)));
      if (k < 1) {
        setText(plain ? String(Math.max(n, value - 40)) : n.toLocaleString("en-IN"));
        raf.current = requestAnimationFrame(tick);
      } else {
        setText(display);
      }
    };
    raf.current = requestAnimationFrame(tick);
  }, [value, display, plain, duration]);

  useInView(ref, run, { threshold: 0.5 });
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return (
    <span ref={ref} className="tabular-nums">
      {text}
    </span>
  );
}
