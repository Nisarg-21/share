import { whatWeDo } from "@/data/copy";
import { clientQuotes, projects } from "@/data/projects";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import Button, { TextLink } from "@/components/ui/Button";

const copy = whatWeDo.projects;

export default function ProjectsPanel() {
  return (
    <>
      <Section inner="max-w-3xl">
        <Reveal>
          <div className="prose-share text-lg md:text-xl">
            <p>{whatWeDo.standfirst}</p>
            <p>{copy.intro}</p>
          </div>
        </Reveal>
      </Section>

      {/* every client, newest first */}
      <Section divide>
        <SectionHead label={copy.startupLabel} title={copy.startupTitle} note={copy.startupNote} />

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.client} delay={(i % 3) * 90}>
              <Card className="group flex h-full flex-col p-5 md:p-6">
                {/* logo on a white tile when we have it, the name as a wordmark when we don't */}
                <div className="mb-5 grid h-20 place-items-center overflow-hidden rounded-lg bg-white px-4">
                  {project.logo ? (
                    <img
                      src={project.logo}
                      alt={`${project.client} logo`}
                      loading="lazy"
                      className="max-h-16 w-auto max-w-full object-contain"
                    />
                  ) : (
                    <span className="text-center font-display text-lg font-bold leading-tight tracking-tight text-black">
                      {project.client}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-semibold text-cream">{project.client}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-sage">{project.body}</p>

                {project.url && (
                  <span className="mt-auto pt-5">
                    <TextLink href={project.url} icon="arrowUpRight">
                      Visit
                    </TextLink>
                  </span>
                )}
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* client testimonials */}
      <Section divide>
        <SectionHead label={copy.quotesLabel} title={copy.quotesTitle} />

        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {clientQuotes.map((quote, i) => (
            <Reveal key={quote.name} delay={i * 130}>
              <Card className="group flex h-full flex-col p-7 md:p-9">
                <blockquote className="flex-1 leading-relaxed text-cream/90">“{quote.quote}”</blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-edge pt-6">
                  <Avatar name={quote.name} src={quote.photo} size="md" />
                  <span className="text-sm">
                    <span className="block font-semibold text-cream">{quote.name}</span>
                    <span className="text-sage-2">{quote.role}</span>
                  </span>
                </figcaption>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* partner with us */}
      <Section divide>
        <div className="glass relative overflow-hidden rounded-3xl p-8 md:p-14">
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <SectionHead label={copy.partnerLabel} title={copy.partnerTitle} note={copy.partnerNote} />
            <Reveal delay={200} className="lg:text-right">
              <Button to="/contact?type=partner" icon="arrow">
                {copy.partnerCta}
              </Button>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
