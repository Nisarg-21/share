import { useState } from "react";
import { Link } from "react-router-dom";

import { about, blairQuote } from "@/data/copy";
import { globalStats } from "@/data/site";
import { expertise, type Expertise } from "@/data/programme";
import { img } from "@/data/images";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";
import Icon from "@/components/ui/Icon";
import ImpactBand from "@/components/sections/ImpactBand";
import { cn } from "@/lib/utils";

/** Order follows the approved page: introduction, numbers, mission, Expertise Networks. */
export default function AboutPage() {
  return (
    <div className="page-enter">
      {/* ───────────────────────── introduction ───────────────────────── */}
      <section className="pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-14">
          <div className="flex flex-col">
            <RevealLines
              as="h1"
              className="font-display text-[clamp(2.6rem,5.4vw,4.75rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-cream"
              lines={["About ShARE", "IIT Bombay"]}
            />
            <Reveal delay={200}>
              <div className="prose-share mt-8 max-w-[62ch] md:text-lg">
                {about.body.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={150} className="block aspect-[4/3] lg:aspect-auto">
            <Figure
              img={img.aboutLeadership}
              rounded="rounded-2xl"
              zoom={false}
              priority
              fill
              className="border border-edge"
            />
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────── numbers ───────────────────────── */}
      <Section divide>
        <ImpactBand stats={globalStats} />
      </Section>

      {/* ───────────────────────── mission ───────────────────────── */}
      <Section divide>
        <h2 className="text-sm font-semibold text-sage">{about.mission.label}</h2>
        <RevealLines
          as="p"
          className="display-lg mt-4 max-w-4xl text-cream"
          lines={["ShARE’s mission is to reconcile", "the Do Well world and the Do Good world."]}
        />

        {/* two equal halves that meet at the shared outcome */}
        <div className="relative mt-12 grid gap-3 md:grid-cols-2 md:gap-0">
          {about.mission.split.map((side, i) => (
            <Reveal key={side.kind} delay={i * 120}>
              <div
                className={cn(
                  "glass flex h-full min-h-[14rem] flex-col justify-end p-7 md:p-10",
                  i === 0
                    ? "rounded-2xl md:rounded-r-none md:border-r-0 md:pr-16"
                    : "rounded-2xl md:rounded-l-none md:pl-16",
                )}
              >
                <span aria-hidden="true" className="mb-auto block h-1.5 w-12 bg-lime" />
                <h3 className="display-lg mt-10 text-cream">{side.kind}</h3>
                <p className="mt-3 max-w-sm text-sage md:text-lg">{side.body}</p>
              </div>
            </Reveal>
          ))}

          {/* the connector: where the two worlds meet */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-edge md:block"
          />
          <div className="relative -my-1 flex justify-center md:absolute md:left-1/2 md:top-1/2 md:my-0 md:-translate-x-1/2 md:-translate-y-1/2">
            <span className="grid h-24 w-24 place-items-center rounded-full border-[6px] border-ink bg-lime text-center font-display text-[0.8rem] font-bold leading-tight text-black md:h-28 md:w-28 md:text-sm">
              Do Well
              <br />
              Do Good
            </span>
          </div>
        </div>

        {/* the longer explanation, full width */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <Reveal>
            <div className="prose-share max-w-[68ch] md:text-lg">
              {about.mission.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <figure className="border-l-[3px] border-lime py-1 pl-6">
              <blockquote>
                <p className="display-sm text-balance text-cream">“{blairQuote.quote}”</p>
              </blockquote>
              <figcaption className="mt-4 text-sm text-sage">
                <span className="font-semibold text-cream">{blairQuote.name}</span>, {blairQuote.role}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Section>

      {/* ──────────────────── expertise networks ──────────────────── */}
      <Section divide>
        <SectionHead title={about.expertise.title} note={about.expertise.note} />
        <ul className="mt-12 grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
          {expertise.map((area, i) => (
            <Reveal as="li" key={area.title} delay={(i % 3) * 90}>
              <NetworkCard area={area} />
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* ───────────────────────── page ending ───────────────────────── */}
      <section className="container-x pb-16 md:pb-20">
        <Link
          to="/join"
          className="group flex items-center justify-between gap-6 border-y border-edge py-7 transition-colors duration-300 hover:border-lime"
        >
          <span className="display-md text-cream">{about.closing.title}</span>
          <span className="inline-flex items-center gap-3 text-sm font-semibold text-cream">
            Join ShARE
            <span className="grid h-11 w-11 place-items-center rounded-full bg-lime text-black transition-transform duration-300 group-hover:translate-x-1">
              <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
            </span>
          </span>
        </Link>
      </section>
    </div>
  );
}

/**
 * One Expertise Network: icon, name and a short preview, opening in place to
 * the full description. A real button, so it works by click, tap and keyboard.
 */
function NetworkCard({ area }: { area: Expertise }) {
  const [open, setOpen] = useState(false);
  const id = `en-${area.title.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <div
      className={cn(
        "glass card-glow overflow-hidden rounded-2xl",
        open && "!border-lime",
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full flex-col p-6 text-left md:p-7"
      >
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-lime text-black">
          <Icon name={area.icon} className="h-5 w-5" strokeWidth={1.8} />
        </span>
        <span className="display-sm mt-6 text-cream">{area.title}</span>
        <span className="mt-2 text-sm leading-relaxed text-sage">{area.preview}</span>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cream">
          {open ? "Close" : "Explore"}
          <Icon
            name="plus"
            className={cn("h-4 w-4 transition-transform duration-300", open && "rotate-45")}
            strokeWidth={2}
          />
        </span>
      </button>

      <div
        id={id}
        role="region"
        aria-label={area.title}
        hidden={!open}
        className="border-t border-edge bg-panel-2 px-6 py-6 md:px-7"
      >
        <p className="text-sm leading-relaxed text-cream md:text-[0.95rem]">{area.body}</p>
      </div>
    </div>
  );
}
