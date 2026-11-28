import Reveal from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";
import { cn } from "@/lib/utils";

type Stat = { value: number; display: string; label: string };

/**
 * The global numbers as one band: big figures that count up as the band
 * comes into view, with short labels under them. Used on Home and About.
 */
export default function ImpactBand({ stats, className }: { stats: Stat[]; className?: string }) {
  return (
    <Reveal className={cn("block", className)}>
      <div className="glass overflow-hidden rounded-3xl">
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={cn(
                "flex flex-col-reverse items-center gap-2 border-edge px-3 py-9 text-center sm:px-5 md:px-9 md:py-14",
                i % 2 === 1 && "border-l",
                i >= 2 && "border-t lg:border-t-0",
                i === 2 && "lg:border-l",
              )}
            >
              <dt className="text-sm font-medium text-sage md:text-base">{stat.label}</dt>
              <dd className="font-display text-[clamp(1.9rem,9.5vw,2.6rem)] font-extrabold leading-none tracking-[-0.045em] text-accent md:text-7xl">
                <CountUp value={stat.value} display={stat.display} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}
