import { useState } from "react";
import { whatWeDo } from "@/data/copy";
import { cases, clientQuotes, projects, strategicPresentation } from "@/data/projects";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import Avatar from "@/components/ui/Avatar";
import Button, { TextLink } from "@/components/ui/Button";
import CaseCard from "@/components/sections/CaseCard";
import CaseModal from "@/components/sections/CaseModal";
import ArticleModal, { type Article } from "@/components/sections/ArticleModal";

const copy = whatWeDo.projects;

export default function ProjectsPanel() {
  const [openCase, setOpenCase] = useState<number | null>(null);
  const [article, setArticle] = useState<Article | null>(null);

  return (
    <>
      <Section inner="max-w-3xl">
        <Reveal>
          <p className="prose-share text-lg md:text-xl">{copy.intro}</p>
        </Reveal>
      </Section>

      {/* featured case studies */}
      <Section divide>
        <SectionHead
          label={copy.casesLabel}
          title={copy.casesTitle}
          note={copy.casesNote}
        />
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {cases.map((study, i) => (
            <Reveal key={study.slug} delay={i * 110} className="h-full">
              <CaseCard
                study={study}
                onOpen={() => setOpenCase(i)}
                className="h-full"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* every client */}
      <Section divide glow="soft">
        <SectionHead
          label={copy.allLabel}
          title={copy.allTitle}
          note={`${projects.length} start-ups, NGOs and organisations our teams have worked with.`}
        />

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.client} delay={(i % 3) * 90}>
              <Card className="group flex h-full flex-col p-5 md:p-6">
                {/* logo tile stands in until a client logo is supplied */}
                <div className="mb-5 grid h-14 place-items-center rounded border border-dashed border-edge-2 text-xs text-sage-2">
                  {project.client} logo
                </div>

                <div className="flex items-start justify-between gap-3">
                  <span className="mono-label text-sage-2">{project.sector}</span>
                  {project.unnamed && (
                    <span
                      className="mt-0.5 shrink-0 rounded-sm bg-panel-2 px-1.5 py-0.5 text-[0.7rem] text-sage-2"
                      title="The client has not been named publicly"
                    >
                      Unnamed
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-base font-semibold text-cream transition-colors duration-400 group-hover:text-lime">
                  {project.client}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-sage">
                  {project.body}
                </p>

                {project.url && (
                  <span className="mt-5 pt-1">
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

      {/* a published strategic presentation */}
      <Section divide>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
          <Reveal>
            <SectionHead
              label={strategicPresentation.kind}
              title="Published work"
              note="Members present their own research as full strategic decks."
            />
          </Reveal>

          <Reveal from="left" delay={120}>
            <Card className="group p-7 md:p-9">
              <span className="grid h-8 w-8 place-items-center text-lime">
                <Icon name="deck" className="h-5 w-5" />
              </span>
              <h3 className="display-sm mt-6 text-cream transition-colors duration-400 group-hover:text-lime">
                {strategicPresentation.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-sage">
                {strategicPresentation.summary}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={strategicPresentation.pdf} icon="arrowUpRight">
                  Open PDF
                </Button>
                <Button
                  variant="ghost"
                  onClick={() =>
                    setArticle({
                      eyebrow: strategicPresentation.kind,
                      title: strategicPresentation.title,
                      body: strategicPresentation.long,
                      footer: (
                        <Button
                          href={strategicPresentation.pdf}
                          icon="arrowUpRight"
                        >
                          Open the PDF
                        </Button>
                      ),
                    })
                  }
                >
                  Read the summary
                </Button>
              </div>
            </Card>
          </Reveal>
        </div>
      </Section>

      {/* client testimonials */}
      <Section divide glow="edge">
        <SectionHead label={copy.quotesLabel} title={copy.quotesTitle} />

        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {clientQuotes.map((quote, i) => (
            <Reveal key={quote.name} delay={i * 130}>
              <Card className="group flex h-full flex-col p-7 md:p-9">
                <blockquote className="mt-6 flex-1 leading-relaxed text-cream/90">
                  “{quote.quote}”
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-edge pt-6">
                  <Avatar name={quote.name} size="sm" />
                  <span className="text-sm">
                    <span className="block font-semibold text-cream">
                      {quote.name}
                    </span>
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
        <div className="relative overflow-hidden glass rounded-3xl p-8 md:p-14">
          <div className="dotgrid pointer-events-none absolute inset-0 opacity-30" />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <SectionHead
                label={copy.partnerLabel}
                title={copy.partnerTitle}
                note={copy.partnerNote}
              />
            </div>
            <Reveal delay={200} className="lg:text-right">
              <Button to="/contact?type=partner" icon="arrow">
                {copy.partnerCta}
              </Button>
            </Reveal>
          </div>
        </div>
      </Section>

      <CaseModal index={openCase} onClose={() => setOpenCase(null)} />
      <ArticleModal article={article} onClose={() => setArticle(null)} />
    </>
  );
}
