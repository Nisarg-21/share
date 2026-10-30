import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/lib/useInView";

type Node = { title: string; text: string };

const LEVELS: Node[][] = [
  [{ title: "Presidents", text: "Mridul Gopalia · Shreyas Kamble" }],
  [
    { title: "VP Internal Affairs", text: "Ishika Rawat" },
    { title: "VP Communications", text: "Shreya Agrawal" },
    { title: "VP Corporate Relations & RAW", text: "Ryan D’Souza" },
    { title: "VP Events", text: "Ritesh Srivastava" },
  ],
  [{ title: "Learning Units", text: "6 teams, each with a Learning Unit Manager" }],
  [{ title: "Junior Members", text: "About 24 recruited each year" }],
];

/**
 * How the chapter is organised, top to bottom. A green line runs down the
 * centre and draws itself when the diagram comes into view; each level
 * lights up as the line reaches it.
 */
export default function StructureDiagram() {
  const root = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);
  useInView(root, useCallback(() => setDrawn(true), []), { threshold: 0.2 });
  const step = 260;

  return (
    <div ref={root} className="glass rounded-3xl px-5 py-10 md:px-10 md:py-14">
      <div className="mx-auto flex max-w-5xl flex-col items-center">
        {LEVELS.map((level, l) => (
          <div key={l} className="flex w-full flex-col items-center">
            <div
              className={cn(
                "grid w-full gap-3",
                level.length === 1 ? "max-w-md grid-cols-1" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
              )}
            >
              {level.map((node, i) => (
                <div
                  key={node.title}
                  className={cn(
                    "glass card-glow rounded-xl px-5 py-4 text-center transition-[opacity,translate] duration-700",
                    l === 0 && "!border-lime/50",
                    drawn ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                  )}
                  style={{ transitionDelay: `${l * step + i * 70}ms` }}
                >
                  <b className="block font-display text-[0.95rem] font-bold text-lime">
                    {node.title}
                  </b>
                  <span className="mt-1 block text-sm text-cream">{node.text}</span>
                </div>
              ))}
            </div>

            {l < LEVELS.length - 1 && (
              /* connector: a line that draws down, ending in an arrowhead */
              <div aria-hidden="true" className="relative flex h-12 w-4 justify-center">
                <span className="absolute inset-y-0 w-px bg-edge-2" />
                <span
                  className="absolute inset-y-0 w-px origin-top bg-lime"
                  style={{
                    transform: drawn ? "scaleY(1)" : "scaleY(0)",
                    transition: `transform ${step}ms ease-out ${l * step + 180}ms`,
                  }}
                />
                <span
                  className={cn(
                    "absolute bottom-0 h-2 w-2 rotate-45 border-b border-r transition-colors duration-300",
                    drawn ? "border-lime" : "border-edge-2",
                  )}
                  style={{ transitionDelay: `${l * step + 400}ms` }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
