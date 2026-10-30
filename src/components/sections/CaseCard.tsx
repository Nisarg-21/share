import type { CaseStudy } from "@/data/projects";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const ROWS = [
  { key: "challenge", label: "Challenge" },
  { key: "did", label: "What we did" },
  { key: "outcome", label: "Outcome" },
] as const;

/**
 * Case study as Challenge / What we did / Outcome. The three rows reveal their
 * left rule on hover, so the card reads as a sheet of findings rather than a
 * tile.
 */
export default function CaseCard({
  study,
  onOpen,
  className,
}: {
  study: CaseStudy;
  onOpen: () => void;
  className?: string;
}) {
  return (
    <Card
      as="button"
      onClick={onOpen}
      className={cn("group flex w-full flex-col p-6 text-left md:p-7", className)}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="mono-label text-sage-2">{study.sector}</span>
          <h3 className="display-sm mt-2 text-cream transition-colors duration-400 group-hover:text-lime">
            {study.client}
          </h3>
        </div>
        <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-edge text-sage-2 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:border-lime group-hover:text-lime">
          <span className="arrow-slide">
            <span className="inline-flex">
              <Icon name="arrowUpRight" className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
          </span>
        </span>
      </div>

      <dl className="mt-6 space-y-4">
        {ROWS.map(({ key, label }) => {
          const value = study[key];
          return (
            <div key={key} className="relative pl-4">
              <span className="absolute left-0 top-1 h-[calc(100%-0.5rem)] w-px origin-top scale-y-0 bg-lime/60 transition-transform duration-600 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100" />
              <span className="absolute left-0 top-1 h-[calc(100%-0.5rem)] w-px bg-edge" />
              <dt className="mono-label text-sage-2">{label}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-sage">
                {value ?? (
                  <span className="text-sage-2 italic">
                    Outcome to be added by the project team.
                  </span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </Card>
  );
}
