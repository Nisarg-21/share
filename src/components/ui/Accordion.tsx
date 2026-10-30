import { useState } from "react";
import Icon from "./Icon";
import { cn } from "@/lib/utils";

/**
 * One-at-a-time accordion. Height animates with a grid-rows trick so the panel
 * can hold any amount of text without a measured pixel height.
 */
export default function Accordion({
  items,
  className,
}: {
  items: { q: string; a: string; after?: string }[];
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className={cn("divide-y divide-edge border-y border-edge", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="group">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-start gap-5 py-6 text-left"
            >
              <span
                className={cn(
                  "display-sm flex-1 transition-colors duration-300",
                  isOpen ? "text-cream" : "text-sage group-hover:text-cream",
                )}
              >
                {item.q}
              </span>
              <span
                className={cn(
                  "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded border transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)]",
                  isOpen
                    ? "rotate-45 border-lime bg-lime text-ink"
                    : "border-edge text-sage group-hover:border-edge-2 group-hover:text-cream",
                )}
              >
                <Icon name="plus" className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </button>

            <div
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)]",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="prose-share max-w-2xl pb-7">
                  {item.a}
                  {item.after && <> {item.after}</>}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
