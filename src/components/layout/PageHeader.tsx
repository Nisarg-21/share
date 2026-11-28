import type { ReactNode } from "react";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/**
 * The opening block of the tabbed and contact pages: a wide display title,
 * an optional small label and standfirst, and anything pinned alongside.
 */
export default function PageHeader({
  label,
  title,
  standfirst,
  children,
  aside,
  className,
}: {
  label?: string;
  title: string | string[];
  standfirst?: string;
  children?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  const lines = Array.isArray(title) ? title : [title];

  return (
    <header
      className={cn(
        "relative border-b border-edge pb-14 pt-32 md:pb-20 md:pt-44",
        className,
      )}
    >
      <div className="container-x relative">
        <div className={cn("grid gap-10", aside && "lg:grid-cols-[1.25fr_1fr] lg:items-end")}>
          {/* without anything alongside, the title is centred across the page */}
          <div className={cn(!aside && "text-center")}>
            {label && (
              <Reveal from="none">
                <p className={cn("flex items-center gap-2.5 text-sm font-medium text-accent", !aside && "justify-center")}>
                  <span aria-hidden="true" className="h-[3px] w-6 bg-lime" />
                  {label}
                </p>
              </Reveal>
            )}

            <RevealLines
              as="h1"
              delay={80}
              className={cn(label && "mt-6", "text-cream", aside ? "display-lg" : "display-xl")}
              lines={lines}
            />

            {standfirst && (
              <Reveal delay={260}>
                <p className={cn("prose-share mt-8 max-w-2xl text-pretty md:text-lg", !aside && "mx-auto")}>
                  {standfirst}
                </p>
              </Reveal>
            )}

            {children && <Reveal delay={340}>{children}</Reveal>}
          </div>

          {aside && (
            <Reveal delay={300} from="left">
              {aside}
            </Reveal>
          )}
        </div>
      </div>
    </header>
  );
}
