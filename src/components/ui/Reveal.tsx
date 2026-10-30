import { useCallback, useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/lib/useInView";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Stagger, in ms. */
  delay?: number;
  /** Where the motion starts from. */
  from?: "up" | "down" | "left" | "right" | "none";
  /** Fraction of the element that must be visible. */
  threshold?: number;
};

const OFFSETS = {
  up: { x: "0px", y: "26px" },
  down: { x: "0px", y: "-26px" },
  left: { x: "28px", y: "0px" },
  right: { x: "-28px", y: "0px" },
  none: { x: "0px", y: "0px" },
} as const;

/**
 * Fades and lifts its children into place the first time they scroll into
 * view. The motion is a CSS transition toggled by one class, so nothing runs
 * on the main thread per frame.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  className,
  delay = 0,
  from = "up",
  threshold = 0.14,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const enter = useCallback(() => ref.current?.classList.add("is-in"), []);
  useInView(ref, enter, { threshold, rootMargin: "0px 0px -8% 0px" });

  const o = OFFSETS[from];

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={cn(className)}
      style={{
        ["--rd" as string]: `${delay}ms`,
        ["--rx" as string]: o.x,
        ["--ry" as string]: o.y,
      }}
    >
      {children}
    </Tag>
  );
}

/**
 * Display type that rises line by line out of a mask. Pass the lines as an
 * array so each one gets its own overflow clip.
 */
export function RevealLines({
  lines,
  as: Tag = "h2",
  className,
  delay = 0,
  step = 110,
}: {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  delay?: number;
  step?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const enter = useCallback(() => ref.current?.classList.add("is-in"), []);
  useInView(ref, enter, { threshold: 0.2 });

  return (
    <Tag ref={ref} className={cn(className)}>
      {lines.map((line, i) => (
        <span
          className="line-mask"
          key={i}
          style={{ ["--rd" as string]: `${delay + i * step}ms` }}
        >
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
