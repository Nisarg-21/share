import { useMemo, useState } from "react";
import { whatWeDo } from "@/data/copy";
import { events, eventYears, worldSeminar, yearFlow, type EventItem } from "@/data/events";
import { img, photoFor } from "@/data/images";
import { dash } from "@/data/legacy";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";
import Chips from "@/components/ui/Chips";
import Icon from "@/components/ui/Icon";
import ArticleModal, { type Article } from "@/components/sections/ArticleModal";
import { cn } from "@/lib/utils";

const upcoming = yearFlow.filter((s) => s.phase !== "done");
const completed = yearFlow.filter((s) => s.phase === "done");

const toArticle = (e: EventItem): Article => ({
  eyebrow: e.date,
  title: e.title,
  meta: e.who,
  body: e.body,
  figure: e.image ? photoFor(e.image, e.title, e.photo, "auto") : undefined,
  footer: e.instagram ? (
    <a
      href={e.instagram}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm font-semibold text-cream underline decoration-lime decoration-2 underline-offset-4"
    >
      View the post on Instagram
      <Icon name="arrowUpRight" className="h-3.5 w-3.5" strokeWidth={2} />
    </a>
  ) : undefined,
});

/**
 * Events in two clear groups. Upcoming: what is still ahead this year, in
 * order, Startup Projects last. Then the World Seminar on its own, and Past
 * events: this year's finished steps and the archive, newest first, with a
 * year filter.
 */
export default function EventsPanel() {
  const [year, setYear] = useState(eventYears[0]);
  const [article, setArticle] = useState<Article | null>(null);

  const shown = useMemo(() => events.filter((e) => year === "All" || e.year === year), [year]);

  return (
    <>
      {/* ───────────── upcoming ───────────── */}
      <Section>
        <SectionHead title="Upcoming events" note="What is still ahead in the 2026–27 ShARE year, in order." />
        <ol className="mt-10 grid gap-4 md:grid-cols-2">
          {upcoming.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 90}>
              <div className="glass flex h-full items-start gap-5 rounded-2xl p-6 md:p-8">
                <span className="mt-1 font-display text-sm font-bold text-sage-2">{i + 1}</span>
                <div className="flex-1">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
                      step.phase === "now" ? "bg-lime text-black" : "border border-edge-2 text-sage",
                    )}
                  >
                    {step.phase === "now" && <span className="h-1.5 w-1.5 rounded-full bg-black" />}
                    {step.label}
                  </span>
                  <h3 className="display-sm mt-4 text-cream">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sage">{step.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* ───────────── World Seminar ───────────── */}
      <Section divide>
        <Reveal className="block">
          <article className="glass overflow-hidden rounded-3xl">
            <div className="grid lg:grid-cols-[1.05fr_1fr]">
              <div className="min-w-0 p-8 md:p-12">
                <p className="text-sm font-semibold text-sage">{worldSeminar.eyebrow}</p>
                <h2 className="display-lg mt-3 text-cream">{worldSeminar.title}</h2>
                <div className="prose-share mt-6 max-w-[62ch]">
                  {worldSeminar.body.map((p) => (
                    <p key={p.slice(0, 20)}>{p}</p>
                  ))}
                </div>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {worldSeminar.cities.map((city) => (
                    <li key={city} className="rounded-full border border-edge-2 px-3 py-1.5 text-xs text-sage">
                      {city}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative min-h-[16rem] min-w-0 lg:min-h-0">
                <Figure img={img.worldSeminar} rounded="rounded-none" fill zoom={false} />
              </div>
            </div>
          </article>
        </Reveal>
      </Section>

      {/* ───────────── past ───────────── */}
      <Section divide>
        <SectionHead title={whatWeDo.events.archiveTitle} note={whatWeDo.events.archiveNote} />

        {/* this year's finished steps */}
        <div className="mt-10 rounded-2xl border border-edge bg-panel-2 p-6 md:p-7">
          <p className="text-sm font-semibold text-cream">Completed this year, 2026–27</p>
          <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {completed.map((step) => (
              <li key={step.title} className="flex gap-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime text-black">
                  <Icon name="check" className="h-3 w-3" strokeWidth={2.6} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-cream">{step.title}</span>
                  <span className="block text-xs leading-snug text-sage">{step.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <Chips
            options={eventYears.map((y) => (dash(y)))}
            value={dash(year)}
            onChange={(v) => setYear(eventYears.find((y) => y === v || dash(y) === v) ?? "All")}
            ariaLabel="Filter past events by year"
          />
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((event, i) => (
            <Reveal as="li" key={event.title} delay={(i % 3) * 80} className="h-full">
              <button
                type="button"
                onClick={() => setArticle(toArticle(event))}
                className="glass card-glow group flex h-full w-full flex-col overflow-hidden rounded-2xl text-left"
              >
                <Figure
                  img={photoFor(event.image, event.title, event.photo)}
                  rounded="rounded-none"
                  zoom={false}
                  imgClassName="object-contain bg-panel-2"
                />
                <span className="flex flex-1 flex-col p-6">
                  <span className="flex items-center gap-2 text-xs font-semibold text-sage">
                    <span className="rounded-full border border-edge-2 px-2 py-0.5">Completed</span>
                    {event.date && <span>{event.date}</span>}
                  </span>
                  <span className="display-sm mt-3 block text-cream">{event.title}</span>
                  <span className="mt-2 block text-sm font-medium text-cream/80">{event.who}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-sage">{event.line}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-cream">
                    Read more
                    <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </Section>

      <ArticleModal article={article} onClose={() => setArticle(null)} />
    </>
  );
}
