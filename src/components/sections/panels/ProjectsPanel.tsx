import { useState } from "react";

import { whatWeDo } from "@/data/copy";
import { clientQuotes, projects, type Project } from "@/data/projects";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Modal from "@/components/ui/Modal";
import Avatar from "@/components/ui/Avatar";
import Icon from "@/components/ui/Icon";
import PartnerButton from "@/components/sections/PartnerDialog";
import { cn } from "@/lib/utils";

/** The first sentence of a description, for the card preview. */
const firstSentence = (text: string) => {
  const m = text.match(/^.*?[.!?](\s|$)/);
  return m ? m[0].trim() : text;
};

/** Every logo sits on the same white tile at the same size. */
function LogoTile({ project, className }: { project: Project; className?: string }) {
  return (
    <span className={cn("grid shrink-0 place-items-center rounded-xl border border-edge bg-white p-2.5", className)}>
      {project.logo ? (
        <img src={project.logo} alt={`${project.client} logo`} loading="lazy" className="max-h-full max-w-full object-contain" />
      ) : (
        <span className="text-center text-xs font-bold text-black">{project.client}</span>
      )}
    </span>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <li key={t} className="rounded-full border border-edge-2 px-2.5 py-0.5 text-xs text-sage">
          {t}
        </li>
      ))}
    </ul>
  );
}

/** A slight, fixed tilt per tile, so the logos read as a collage. */
const TILTS = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-0", "-rotate-[1.5deg]", "rotate-[1.5deg]"];

/**
 * Projects as a collage of client logos. Hovering a logo (or tapping it on a
 * touch screen) lifts it, straightens it and shows the client and the first
 * lines of the project; clicking it (a second tap on touch) opens the full
 * approved description. Client testimonials follow, then the call for new
 * partners.
 */
export default function ProjectsPanel() {
  const [open, setOpen] = useState<Project | null>(null);
  const [active, setActive] = useState<string | null>(null);

  const choose = (p: Project) => {
    const canHover = window.matchMedia("(hover: hover)").matches;
    if (canHover || active === p.client) setOpen(p);
    else setActive(p.client);
  };

  return (
    <>
      <Section>
        <SectionHead title={whatWeDo.projects.startupTitle} note={whatWeDo.projects.intro} />
        <Reveal delay={160}>
          <p className="prose-share mx-auto mt-4 max-w-4xl text-center text-pretty md:text-lg">{whatWeDo.projects.startupNote}</p>
        </Reveal>

        {/* the portfolio, as a collage of logos */}
        <p className="mt-12 text-center text-sm text-sage">Hover over or tap a logo; click it for the full project.</p>
        <ul className="mx-auto mt-8 flex max-w-6xl flex-wrap justify-center gap-4 md:gap-5">
          {projects.map((p, i) => {
            const on = active === p.client;
            return (
              <Reveal as="li" key={p.client} delay={(i % 6) * 60} className="w-[calc(50%-0.5rem)] sm:w-[11rem] lg:w-[12.5rem]">
                <button
                  type="button"
                  onClick={() => choose(p)}
                  onBlur={() => setActive((a) => (a === p.client ? null : a))}
                  data-active={on}
                  aria-label={`${p.client}: ${p.focus}. Open the project`}
                  className={cn(
                    "group relative block aspect-square w-full overflow-hidden rounded-2xl bg-white text-left ring-1 ring-black/10 transition-[rotate,scale,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
                    "shadow-[0_14px_30px_-20px_rgba(0,0,0,0.55)]",
                    "hover:z-10 hover:rotate-0 hover:scale-[1.08] hover:shadow-[0_28px_50px_-22px_rgba(0,0,0,0.6)] hover:ring-2 hover:ring-lime",
                    "focus-visible:z-10 focus-visible:rotate-0 focus-visible:scale-[1.08]",
                    "data-[active=true]:z-10 data-[active=true]:rotate-0 data-[active=true]:scale-[1.08] data-[active=true]:ring-2 data-[active=true]:ring-lime",
                    TILTS[i % TILTS.length],
                  )}
                >
                  {/* the logo: fills the tile, then shrinks into the top half
                      to make room. The image always fills its box and is
                      scaled to fit inside it, so square and tall logos shrink
                      as much as wide ones and never reach the text. */}
                  <span
                    className={cn(
                      "absolute inset-x-5 bottom-5 top-5 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
                      "group-hover:inset-x-8 group-hover:bottom-[62%] group-hover:top-3 sm:group-hover:bottom-[56%]",
                      "group-focus-visible:inset-x-8 group-focus-visible:bottom-[62%] group-focus-visible:top-3 sm:group-focus-visible:bottom-[56%]",
                      "group-data-[active=true]:inset-x-8 group-data-[active=true]:bottom-[62%] group-data-[active=true]:top-3 sm:group-data-[active=true]:bottom-[56%]",
                    )}
                  >
                    {p.logo ? (
                      <img src={p.logo} alt="" loading="lazy" className="h-full w-full object-contain" />
                    ) : (
                      <span className="text-center font-display font-bold text-black">{p.client}</span>
                    )}
                  </span>
                  {/* the 2-3 lines, on their own white band below the logo */}
                  <span
                    className={cn(
                      "absolute inset-x-0 bottom-0 top-[40%] bg-white px-2.5 pb-2 pt-1.5 translate-y-3 sm:top-[46%] sm:px-3 sm:pb-3 sm:pt-2 opacity-0 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
                      "group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100",
                      "group-data-[active=true]:translate-y-0 group-data-[active=true]:opacity-100",
                    )}
                  >
                    <span className="line-clamp-2 font-display text-[0.8rem] font-bold leading-tight text-black md:text-sm">{p.client}</span>
                    <span className="mt-1 line-clamp-2 text-xs leading-snug text-black/70 sm:line-clamp-3">
                      {firstSentence(p.body)}
                    </span>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </ul>
      </Section>

      {/* testimonials */}
      <Section divide>
        <SectionHead title={whatWeDo.projects.quotesTitle} />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {clientQuotes.map((q, i) => (
            <Reveal key={q.name} delay={i * 100} className="h-full">
              <figure className="glass flex h-full flex-col rounded-2xl p-7 md:p-9">
                <span aria-hidden="true" className="block h-1.5 w-10 bg-lime" />
                <blockquote className="mt-6 flex-1">
                  <p className="text-lg leading-relaxed text-cream">“{q.quote}”</p>
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4 border-t border-edge pt-5">
                  <Avatar name={q.name} src={q.photo} size="lg" />
                  <span>
                    <span className="block font-semibold text-cream">{q.name}</span>
                    <span className="block text-sm text-sage">{q.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* partner call */}
      <Section divide>
        <div className="glass flex flex-col items-center rounded-3xl p-8 text-center md:p-14">
          <h2 className="display-lg text-balance text-cream">Have a challenge for us?</h2>
          <p className="prose-share mt-4 max-w-3xl text-pretty md:text-lg">{whatWeDo.projects.partnerNote}</p>
          <PartnerButton className="btn btn-primary mt-8">{whatWeDo.projects.partnerCta}</PartnerButton>
        </div>
      </Section>

      <Modal open={open !== null} onClose={() => setOpen(null)} label={open?.client ?? "Project"}>
        {open && (
          <article>
            <LogoTile project={open} className="h-24 w-24" />
            <h2 className="display-md mt-6 text-cream">{open.client}</h2>
            <p className="mt-1 text-lg text-sage">{open.focus}</p>
            <div className="mt-4">
              <Tags tags={open.tags} />
            </div>
            <p className="prose-share mt-8">{open.body}</p>
            {open.url && (
              <a
                href={open.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cream underline decoration-lime decoration-2 underline-offset-4"
              >
                Visit {open.client}
                <Icon name="arrowUpRight" className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            )}
          </article>
        )}
      </Modal>
    </>
  );
}
