import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Items that scroll sideways on their own, in a loop, edge to edge. The list
 * is rendered twice so the loop has no seam; the copy is hidden from screen
 * readers. Pauses while the pointer is over it. With reduced motion it stops
 * and becomes a strip you can scroll by hand.
 */
export default function Marquee({
  label,
  children,
  itemClassName = "w-[78vw] sm:w-[44vw] lg:w-[30vw] xl:w-[26rem]",
  seconds = 50,
  className,
}: {
  label: string;
  children: ReactNode[];
  itemClassName?: string;
  /** Time for one full loop. */
  seconds?: number;
  className?: string;
}) {
  const row = (copy: boolean) =>
    children.map((child, i) => (
      <div key={`${copy}-${i}`} aria-hidden={copy || undefined} className={cn("shrink-0 pr-4", itemClassName)}>
        {child}
      </div>
    ));

  return (
    <div role="region" aria-label={label} className={cn("marquee", className)}>
      <div className="marquee-track" style={{ ["--marquee-duration" as string]: `${seconds}s` }}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
