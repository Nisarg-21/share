import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Infinite horizontal ticker. The children are rendered twice and the track is
 * translated by exactly -50%, so the loop is seamless. Pauses on hover.
 */
export default function Marquee({
  items,
  duration = 38,
  className,
  renderItem,
}: {
  items: string[];
  duration?: number;
  className?: string;
  renderItem?: (item: string, i: number) => ReactNode;
}) {
  const row = [...items, ...items];
  return (
    <div
      className={cn(
        "marquee relative overflow-hidden",
        "[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className,
      )}
    >
      <div
        className="marquee-track"
        style={{ ["--mq-dur" as string]: `${duration}s` }}
      >
        {row.map((item, i) => (
          <div key={`${item}-${i}`} className="shrink-0">
            {renderItem ? (
              renderItem(item, i)
            ) : (
              <span className="group mx-1 flex items-center gap-4 px-4 py-3">
                <span className="h-1 w-1 rounded-full bg-lime/50" />
                <span className="display-sm whitespace-nowrap text-sage transition-colors duration-500 hover:text-cream">
                  {item}
                </span>
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
