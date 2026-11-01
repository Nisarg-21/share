import { useMemo, useState } from "react";
import { whatWeDo } from "@/data/copy";
import { events, eventYears, worldSeminar } from "@/data/events";
import { img, photoFor } from "@/data/images";

import Section from "@/components/ui/Section";
import SectionHead, { Label } from "@/components/ui/SectionHead";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";
import Card from "@/components/ui/Card";
import Chips from "@/components/ui/Chips";
import { TextLink } from "@/components/ui/Button";
import YearFlow from "@/components/sections/YearFlow";
import ArticleModal, { type Article } from "@/components/sections/ArticleModal";

export default function EventsPanel() {
  const [year, setYear] = useState(eventYears[0]);
  const [article, setArticle] = useState<Article | null>(null);

  const shown = useMemo(
    () => events.filter((e) => year === "All" || e.year === year),
    [year],
  );

  return (
    <>
      {/* the year, in order */}
      <Section>
        <SectionHead
          label={whatWeDo.events.upcomingLabel}
          title={whatWeDo.events.upcomingTitle}
          note={whatWeDo.events.upcomingNote}
        />
        <div className="mt-16">
          <YearFlow />
        </div>
      </Section>

      {/* World Seminar */}
      <Section divide glow="soft">
        <div className="relative overflow-hidden glass rounded-3xl">
          <div className="grid lg:grid-cols-[1.05fr_1fr]">
            <div className="relative min-w-0 p-8 md:p-12">
              <div className="dotgrid pointer-events-none absolute inset-0 opacity-30" />
              <div className="relative">
                <Reveal from="none">
                  <Label>{worldSeminar.eyebrow}</Label>
                </Reveal>
                <RevealLines
                  as="h2"
                  delay={90}
                  className="display-lg mt-6 text-cream"
                  lines={[worldSeminar.title]}
                />
                <Reveal delay={200}>
                  <div className="prose-share mt-6">
                    {worldSeminar.body.map((p) => (
                      <p key={p.slice(0, 20)}>{p}</p>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={300}>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {worldSeminar.cities.map((city) => (
                      <li
                        key={city}
                        className="group rounded-full border border-edge bg-ink/60 px-3 py-1.5 text-xs text-sage transition-all duration-400 hover:-translate-y-0.5 hover:border-lime/50 hover:text-lime"
                      >
                        <span className="mr-1.5 inline-block h-1 w-1 rounded-full bg-edge-2 align-middle transition-colors duration-400 group-hover:bg-lime" />
                        {city}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>

            <div className="group relative min-h-[16rem] min-w-0 lg:min-h-0">
              <Figure
                img={img.worldSeminar}
                rounded="rounded-none"
                fill
                className="border-0"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-2 via-transparent to-transparent lg:block" />
            </div>
          </div>
        </div>
      </Section>

      {/* archive */}
      <Section divide>
        <SectionHead
          label={whatWeDo.events.archiveLabel}
          title={whatWeDo.events.archiveTitle}
          note={whatWeDo.events.archiveNote}
          aside={
            <Chips
              options={eventYears}
              value={year}
              onChange={setYear}
              ariaLabel="Filter events by year"
            />
          }
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((event, i) => (
            <Reveal key={event.title} delay={(i % 3) * 100} className="h-full">
              <Card
                as="button"
                onClick={() =>
                  setArticle({
                    eyebrow: event.date,
                    title: event.title,
                    meta: event.who,
                    body: event.body,
                    figure: event.image ? photoFor(event.image, event.title, event.photo, "auto") : undefined,
                    footer: event.instagram ? (
                      <TextLink href={event.instagram} icon="arrowUpRight">
                        View the post on Instagram
                      </TextLink>
                    ) : undefined,
                  })
                }
                className="group flex h-full w-full flex-col overflow-hidden p-0 text-left"
              >
                <Figure
                  img={photoFor(event.image, event.title, event.photo)}
                  rounded="rounded-none"
                  className="border-0"
                  imgClassName="object-contain bg-black"
                />
                <div className="flex flex-1 flex-col p-6">
                  {/* the date only where the write-up states one */}
                  {event.date && <span className="mono-label mb-3 text-lime/80">{event.date}</span>}
                  <h3 className="display-sm text-cream transition-colors duration-400 group-hover:text-lime">
                    {event.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-medium text-cream/80">{event.who}</p>
                  <p className="mt-2 text-sm leading-relaxed text-sage">{event.line}</p>
                  <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-lime">
                    <span className="link-line">Read more</span>
                  </span>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

      </Section>

      <ArticleModal article={article} onClose={() => setArticle(null)} />
    </>
  );
}
