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

/**
 * Projects as a consulting portfolio: a grid of short cards, each opening
 * the full approved description. No project is featured until the team
 * decides on one. Client testimonials follow, then the call for new partners.
 */
export default function ProjectsPanel() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <>
      <Section>
        <SectionHead title={whatWeDo.projects.startupTitle} note={whatWeDo.projects.intro} />
        <p className="prose-share mt-4 max-w-[65ch]">{whatWeDo.projects.startupNote}</p>

        {/* the portfolio */}
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.client} delay={(i % 3) * 80} className="h-full">
              <button
                type="button"
                onClick={() => setOpen(p)}
                className="glass card-glow group flex h-full w-full flex-col rounded-2xl p-6 text-left"
              >
                <span className="flex items-center gap-4">
                  <LogoTile project={p} className="h-14 w-14" />
                  <span className="min-w-0">
                    <span className="block font-display font-bold leading-tight text-cream">{p.client}</span>
                    <span className="mt-0.5 block text-sm text-sage">{p.focus}</span>
                  </span>
                </span>
                <span className="mt-4 line-clamp-3 text-sm leading-relaxed text-sage">{firstSentence(p.body)}</span>
                <span className="mt-auto flex items-end justify-between gap-3 pt-5">
                  <Tags tags={p.tags} />
                  <Icon name="arrow" className="h-4 w-4 shrink-0 text-sage transition-transform duration-300 group-hover:translate-x-1 group-hover:text-cream" strokeWidth={2} />
                </span>
              </button>
            </Reveal>
          ))}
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
        <div className="glass grid gap-8 rounded-3xl p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
          <div>
            <h2 className="display-lg text-cream">Have a challenge for us?</h2>
            <p className="prose-share mt-4 max-w-[60ch]">{whatWeDo.projects.partnerNote}</p>
          </div>
          <PartnerButton className="btn btn-primary">{whatWeDo.projects.partnerCta}</PartnerButton>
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
