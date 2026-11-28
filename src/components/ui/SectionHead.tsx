import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Reveal, { RevealLines } from "./Reveal";

/**
 * A short label in the ShARE green. Used sparingly where a block needs
 * naming that its heading does not already give.
 */
export function Label({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-sm font-medium text-accent",
        className,
      )}
    >
      <span aria-hidden="true" className="h-2 w-2 bg-lime" />
      {children}
    </span>
  );
}

/**
 * Section opening: a green label, the heading and an optional note, centred
 * across the page by default (the team asked for no left-heavy blocks), and
 * an optional link set opposite on wide screens.
 */
export default function SectionHead({
  label,
  title,
  note,
  align = "center",
  className,
  aside,
}: {
  label?: ReactNode;
  title: ReactNode;
  note?: ReactNode;
  align?: "left" | "center";
  className?: string;
  aside?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        aside && "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn(centered ? "mx-auto max-w-5xl text-center" : "max-w-3xl")}>
        {label && (
          <Reveal from="none" className="mb-5 block">
            <Label>{label}</Label>
          </Reveal>
        )}
        <RevealLines
          as="h2"
          className="display-lg text-balance text-cream"
          lines={Array.isArray(title) ? title : [title]}
        />
        {note && (
          <Reveal delay={120}>
            <p className={cn("prose-share mt-5 text-pretty md:text-lg", centered ? "mx-auto max-w-4xl" : "max-w-xl")}>{note}</p>
          </Reveal>
        )}
      </div>
      {aside && (
        <Reveal delay={160} className="shrink-0">
          {aside}
        </Reveal>
      )}
    </div>
  );
}
