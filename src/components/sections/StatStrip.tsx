import Odometer from "@/components/ui/Odometer";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type Stat = { value: number; display: string; label: string; plain?: boolean };

/**
 * Numbers on glass tiles. Each figure is a set of mechanical reels that spin
 * into place as the row scrolls into view, and spin again on hover.
 */
export default function StatStrip({
  stats,
  className,
  size = "md",
}: {
  stats: Stat[];
  className?: string;
  size?: "md" | "lg";
}) {
  return (
    <div
      className={cn(
        "grid gap-3",
        stats.length >= 5
          ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
          : stats.length === 4
            ? "grid-cols-2 lg:grid-cols-4"
            : "grid-cols-1 sm:grid-cols-3",
        className,
      )}
    >
      {stats.map((stat, i) => (
        <Reveal key={stat.label} delay={i * 80}>
          <div className="glass card-glow group flex h-full flex-col justify-between gap-8 rounded-2xl p-5 md:p-6">
            <span className="text-sm text-sage">
              {stat.label}
            </span>
            <Odometer
              value={stat.display}
              className={cn(
                "font-display font-extrabold tracking-[-0.04em] text-cream tabular-nums",
                size === "lg" ? "text-6xl md:text-7xl" : "text-5xl md:text-[3.5rem]",
              )}
            />
          </div>
        </Reveal>
      ))}
    </div>
  );
}
