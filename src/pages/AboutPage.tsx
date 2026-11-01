import { about, blairQuote } from "@/data/copy";
import { globalStats } from "@/data/site";
import { expertise } from "@/data/programme";

import PageHeader from "@/components/layout/PageHeader";
import Section from "@/components/ui/Section";
import SectionHead, { Label } from "@/components/ui/SectionHead";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";

import StatStrip from "@/components/sections/StatStrip";
import ClosingBanner from "@/components/sections/ClosingBanner";

/** Order follows the content doc: intro, numbers, mission, expertise networks. */
export default function AboutPage() {
  return (
    <div className="page-enter">
      {/* 1. Intro */}
      <PageHeader label={about.label} title={["About ShARE", "IIT Bombay"]} />

      <Section>
        <Reveal>
          <div className="prose-share max-w-3xl text-lg">
            {about.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* ───────────────────────── numbers ───────────────────────── */}
      <Section divide>
        <StatStrip stats={globalStats} size="lg" />
      </Section>

      {/* ───────────────────────── mission ───────────────────────── */}
      <Section divide>
        <Reveal from="none" className="mb-6 block">
          <Label>{about.mission.label}</Label>
        </Reveal>

        {/* Tony Blair */}
        <Reveal>
          <figure className="relative border-l-[3px] border-lime py-2 pl-6 md:pl-10">
            <blockquote>
              <p className="display-md max-w-3xl text-balance text-cream">“{blairQuote.quote}”</p>
            </blockquote>
            <figcaption className="mt-6 text-sm text-sage">
              <span className="font-semibold text-cream">{blairQuote.name}</span>, {blairQuote.role}
            </figcaption>
          </figure>
        </Reveal>

        <RevealLines
          as="h2"
          className="display-lg mt-16 max-w-4xl text-cream"
          lines={["ShARE’s mission is to reconcile", "the Do Well world and the Do Good world."]}
        />

        {/* the two careers as two cards that meet in the middle */}
        <div className="relative mt-14 grid md:grid-cols-2">
          {about.mission.split.map((side, i) => (
            <Reveal key={side.kind} delay={i * 130} from={i === 0 ? "right" : "left"}>
              <div
                className={`flex h-full min-h-[15rem] flex-col justify-end p-7 md:p-10 ${
                  i === 0
                    ? "rounded-t-2xl border border-edge-2 bg-black text-cream md:rounded-l-2xl md:rounded-tr-none md:text-right"
                    : "rounded-b-2xl bg-lime text-black md:rounded-r-2xl md:rounded-bl-none"
                }`}
              >
                <h3 className="display-lg uppercase">{side.kind}</h3>
                <span className={`mt-1 text-lg font-semibold ${i === 0 ? "text-sage" : "text-black/70"}`}>
                  {side.where}
                </span>
                <p className={`mt-4 ${i === 0 ? "text-sage" : "text-black/75"}`}>{side.body}</p>
              </div>
            </Reveal>
          ))}

          {/* the meeting point */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-ink bg-cream text-black"
          >
            <Icon name="plus" className="h-6 w-6" strokeWidth={2.4} />
          </span>
        </div>

        <Reveal delay={120}>
          <div className="prose-share mt-14 max-w-3xl">
            {about.mission.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* ──────────────────── expertise networks ──────────────────── */}
      <Section divide>
        <SectionHead
          label={about.expertise.label}
          title={about.expertise.title}
          note={about.expertise.note}
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((area, i) => (
            <Reveal key={area.title} delay={(i % 3) * 110}>
              <Card className="group flex h-full flex-col p-6 md:p-7">
                <Icon name={area.icon} className="h-6 w-6 text-lime" strokeWidth={1.6} />
                <h3 className="display-sm mt-8 text-cream">{area.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-sage">{area.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 5. Closing: how the programme works → Join ShARE */}
      <ClosingBanner title={about.closing.title} primary={{ label: "Join ShARE", to: "/join" }} />
    </div>
  );
}
