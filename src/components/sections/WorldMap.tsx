import type { CSSProperties } from "react";
import { worldMap } from "@/data/images";
import { cn } from "@/lib/utils";

/**
 * The team's world map, with every country where ShARE runs its programme in
 * green. Drawn from two masks of the supplied image (see `worldMap` in
 * data/images.ts), so the land and the green follow the theme.
 */
export default function WorldMap({ className }: { className?: string }) {
  const style = {
    "--land": `url("${worldMap.land}")`,
    "--share": `url("${worldMap.share}")`,
  } as CSSProperties;

  return (
    <div
      role="img"
      aria-label="World map with the 40+ countries where ShARE runs its programme highlighted in green"
      className={cn("world-map w-full", className)}
      style={style}
    >
      <span className="map-land" />
      <span className="map-share" />
    </div>
  );
}
