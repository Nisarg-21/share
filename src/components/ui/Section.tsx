import type { ReactNode } from "react";
import Backdrop from "./Backdrop";
import { cn } from "@/lib/utils";

/** Consistent vertical rhythm, with an optional glow behind the content. */
export default function Section({
  children,
  id,
  className,
  inner,
  glow,
  divide = false,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  inner?: string;
  glow?: "soft" | "hero" | "edge";
  divide?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-28 py-20 md:py-28",
        divide && "border-t border-edge",
        className,
      )}
    >
      {glow && <Backdrop variant={glow} />}
      <div className={cn("container-x relative", inner)}>{children}</div>
    </section>
  );
}

/** Route-level tabs: a centred glass segmented control with a green pill
 *  that slides to the active tab. */
export function TabRail({
  tabs,
  value,
  onChange,
  className,
}: {
  tabs: { key: string; label: string }[];
  value: string;
  onChange: (key: string) => void;
  className?: string;
}) {
  const index = Math.max(
    0,
    tabs.findIndex((t) => t.key === value),
  );

  return (
    <div className={cn("no-scrollbar -mx-5 flex overflow-x-auto px-5 md:mx-0 md:justify-center md:px-0", className)}>
      <div
        role="tablist"
        aria-label="Sections"
        className="glass relative mx-auto grid shrink-0 rounded-full !bg-black/85 p-1"
        style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}
      >
        <span
          aria-hidden="true"
          className="absolute bottom-1 top-1 rounded-full bg-lime shadow-[0_0_24px_-4px_rgba(32,168,102,0.8)] transition-[left] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
          style={{
            left: `calc(0.25rem + ${index} * (100% - 0.5rem) / ${tabs.length})`,
            width: `calc((100% - 0.5rem) / ${tabs.length})`,
          }}
        />
        {tabs.map((tab) => (
          <button
            key={tab.key}
            role="tab"
            aria-selected={tab.key === value}
            onClick={() => onChange(tab.key)}
            className={cn(
              "relative z-10 whitespace-nowrap rounded-full px-3 py-2.5 text-center text-[0.8rem] font-semibold sm:px-5 sm:text-sm transition-colors duration-300 md:px-7",
              tab.key === value ? "text-black" : "text-sage hover:text-cream",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
