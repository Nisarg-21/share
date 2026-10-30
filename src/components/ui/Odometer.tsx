import { useCallback, useRef, useState } from "react";
import { useInView } from "@/lib/useInView";
import { cn } from "@/lib/utils";

const DIGITS = Array.from({ length: 20 }, (_, i) => i % 10);

/**
 * A mechanical counter: each digit is a reel that spins into place when the
 * number scrolls into view, the reels settling one after another from the
 * left. Hovering spins them once more. Non-digits ("," "+" "~") stay put.
 */
export default function Odometer({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [spins, setSpins] = useState(0);
  useInView(ref, useCallback(() => setSpins(1), []), { threshold: 0.4 });

  let digitIndex = 0;
  return (
    <span
      ref={ref}
      className={cn("inline-flex leading-none", className)}
      aria-label={value}
      onPointerEnter={() => spins > 0 && setSpins((s) => s + 1)}
    >
      {value.split("").map((ch, i) => {
        if (!/\d/.test(ch)) {
          return (
            <span
              key={i}
              aria-hidden="true"
              className={cn("inline-block", ch === "," && "-mx-[0.05em]")}
            >
              {ch}
            </span>
          );
        }
        const d = Number(ch);
        const k = digitIndex++;
        /* alternate between the two copies of 0-9 so every spin is a full turn */
        const pos = spins === 0 ? 0 : (spins % 2 === 1 ? 10 : 0) + d;
        return (
          <span
            key={i}
            aria-hidden="true"
            className="relative inline-block h-[1em] overflow-hidden"
          >
            <span
              className="flex flex-col"
              style={{
                transform: `translateY(-${pos}em)`,
                transition:
                  spins === 0
                    ? "none"
                    : `transform ${1.1 + k * 0.18}s cubic-bezier(.2,.9,.25,1)`,
              }}
            >
              {DIGITS.map((n, j) => (
                <span key={j} className="block h-[1em] text-center">
                  {n}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
