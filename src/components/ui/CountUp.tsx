import { useCallback, useRef, useState } from "react";
import { useInView } from "@/lib/useInView";

/**
 * A number that counts up from zero the first time it scrolls into view,
 * keeping the text after the digits ("+"). The final value is laid out
 * invisibly underneath, so the width never jumps while it counts.
 */
export default function CountUp({
  value,
  display,
  duration = 1800,
}: {
  value: number;
  /** The finished text, e.g. "2,500+". */
  display: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  const suffix = display.replace(/^[\d,.]+/, "");

  const start = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(value);
      return;
    }
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setN(Math.round(value * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value, duration]);

  useInView(ref, start, { threshold: 0.4 });

  return (
    <span ref={ref} className="relative inline-block">
      <span aria-hidden="true" className="invisible">
        {display}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {n.toLocaleString("en-US")}
        {suffix}
      </span>
      <span className="sr-only">{display}</span>
    </span>
  );
}
