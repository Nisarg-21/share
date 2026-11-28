import { useState } from "react";
import { Link } from "react-router-dom";

import { about } from "@/data/copy";
import { globalStats } from "@/data/site";
import { expertise, type Expertise } from "@/data/programme";
import { img } from "@/data/images";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";
import Icon from "@/components/ui/Icon";
import ImpactBand from "@/components/sections/ImpactBand";
import BlairQuote from "@/components/sections/BlairQuote";
import { cn } from "@/lib/utils";

const mission = about.mission.split;
/** The mission text: the explanation, then its last line set apart in bold. */
const lead = about.mission.body.slice(0, -1);
const closing = about.mission.body[about.mission.body.length - 1];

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
        <h2 className="text-center text-sm font-semibold text-sage">{about.mission.label}</h2>
        <RevealLines
          as="p"
          className="display-lg mx-auto mt-4 max-w-5xl text-balance text-center text-cream"
          lines={["ShARE’s mission is to reconcile", "the Do Well world and the Do Good world."]}
        />

        {/* two equal halves, each centred, its green rule drawing in from the left */}
        <div className="mt-12 grid gap-3 md:grid-cols-2 md:gap-0">
          {mission.map((side, i) => (
            <Reveal key={side.kind} delay={i * 120} className="h-full">
              <div
                className={cn(
                  "glass flex h-full min-h-[15rem] flex-col items-center justify-center p-8 text-center md:p-12",
                  i === 0 ? "rounded-2xl md:rounded-r-none" : "rounded-2xl md:rounded-l-none md:border-l-0",
                )}
              >
                <span
                  aria-hidden="true"
                  className="grow-line block h-1.5 w-20 bg-lime"
                  style={{ ["--gd" as string]: `${300 + i * 250}ms` }}
                />
                <h3 className="display-lg mt-8 text-cream">{side.kind}</h3>
                <p className="mt-3 max-w-md text-sage md:text-lg">{side.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* the longer explanation, across the page */}
        <Reveal className="mt-16 block">
          <div className="prose-share grid gap-6 md:text-lg lg:grid-cols-2 lg:gap-14 [&_p+p]:mt-0">
            {lead.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={100} className="mt-12 block">
          <p className="display-sm mx-auto max-w-4xl text-balance text-center font-bold text-cream">{closing}</p>
        </Reveal>

        <BlairQuote className="mt-20" />
      </Section>

      {/* ──────────────────── expertise networks ──────────────────── */}
      <Section divide>
        <SectionHead title={about.expertise.title} note={about.expertise.note} />
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {expertise.map((area, i) => (
            <Reveal as="li" key={area.title} delay={(i % 3) * 90} className="h-full">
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
 * One Expertise Network: icon, name and a short preview. Opening it swaps the
 * preview for the full description in the same place. Both texts share one
 * grid cell, so every card keeps the same height whether it is open or not
 * and the cards in a row stay aligned. A real button, so it works by click,
 * tap and keyboard.
 */
function NetworkCard({ area }: { area: Expertise }) {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={() => setOpen((v) => !v)}
      className={cn(
        "glass card-glow flex h-full w-full flex-col rounded-2xl p-6 text-left md:p-7",
        open && "!border-lime",
      )}
    >
      <span className="flex items-center gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-lime text-black">
          <Icon name={area.icon} className="h-5 w-5" strokeWidth={1.8} />
        </span>
        <span className="display-sm text-cream">{area.title}</span>
      </span>

      <span className="mt-5 grid flex-1 [grid-template-areas:'text'] [&>*]:[grid-area:text]">
        <span
          aria-hidden={open}
          className={cn(
            "text-sm leading-relaxed text-sage transition-all duration-500 md:text-[0.95rem]",
            open ? "pointer-events-none -translate-y-1 opacity-0" : "opacity-100",
          )}
        >
          {area.preview}
        </span>
        <span
          aria-hidden={!open}
          className={cn(
            "text-sm leading-relaxed text-cream transition-all duration-500 md:text-[0.95rem]",
            open ? "opacity-100" : "pointer-events-none translate-y-1 opacity-0",
          )}
        >
          {area.body}
        </span>
      </span>

      <span className="mt-6 inline-flex items-center gap-2 border-t border-edge pt-4 text-sm font-semibold text-cream">
        {open ? "Show less" : "Read more"}
        <Icon
          name="plus"
          className={cn("h-4 w-4 transition-transform duration-300", open && "rotate-45")}
          strokeWidth={2}
        />
      </span>
    </button>
  );
}
