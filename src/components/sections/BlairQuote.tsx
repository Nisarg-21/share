import { blairQuote } from "@/data/copy";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/**
 * Tony Blair's line as a centred pull quote across the page: a green rule
 * draws in, then the quote and its source. Used on Home and About.
 */
export default function BlairQuote({ className }: { className?: string }) {
  return (
    <Reveal className={cn("block", className)}>
      <figure className="mx-auto max-w-5xl text-center">
        <span aria-hidden="true" className="grow-line mx-auto block h-1 w-24 bg-lime" />
        <blockquote className="mt-8">
          <p className="display-lg text-balance text-cream">“{blairQuote.quote}”</p>
        </blockquote>
        <figcaption className="mt-6 text-sage md:text-lg">
          <span className="font-semibold text-cream">{blairQuote.name}</span>, {blairQuote.role}
        </figcaption>
      </figure>
    </Reveal>
  );
}
