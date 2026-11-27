import { useMemo } from "react";
import { worldDots, shareCountries } from "@/data/worldDots";
import { cn } from "@/lib/utils";

/** One path of round dots: each dot is a zero-length line with a round cap. */
const dotsPath = (ids: number[]) => {
  const { cols, step } = worldDots;
  return ids
    .map((id) => {
      const x = ((id % cols) + 0.5) * step;
      const y = (Math.floor(id / cols) + 0.5) * step;
      return `M${x.toFixed(2)} ${y.toFixed(2)}h0`;
    })
    .join("");
};

const decode = (s: string) => s.split(",").map((n) => parseInt(n, 36));

/**
 * The world as a field of dots, with every country that has a ShARE chapter
 * in green. Drawn from Natural Earth outlines (see data/worldDots.ts), so the
 * highlighted countries are exactly the team's list. The land colour comes
 * from the theme; the green is the brand token.
 */
export default function WorldMap({ className }: { className?: string }) {
  const { land, on } = useMemo(() => {
    const onIds = new Set(decode(worldDots.on));
    return {
      land: dotsPath(decode(worldDots.land).filter((id) => !onIds.has(id))),
      on: dotsPath([...onIds]),
    };
  }, []);

  const r = worldDots.step * 0.62;

  return (
    <svg
      viewBox={`0 0 ${worldDots.width} ${worldDots.height}`}
      role="img"
      aria-label={`World map with the ${shareCountries.length} countries where ShARE runs its programme highlighted: ${shareCountries.join(", ")}.`}
      className={cn("block h-auto w-full", className)}
    >
      <path d={land} stroke="var(--color-edge-2)" strokeWidth={r} strokeLinecap="round" />
      <path d={on} stroke="var(--color-lime)" strokeWidth={r} strokeLinecap="round" />
    </svg>
  );
}
