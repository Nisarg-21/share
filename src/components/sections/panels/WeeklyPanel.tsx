import { whatWeDo } from "@/data/copy";
import { deliverables, meetFormat, meets } from "@/data/events";
import { weeklyStats } from "@/data/site";
import { photoFor } from "@/data/images";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";
import Card from "@/components/ui/Card";
import StatStrip from "@/components/sections/StatStrip";

const copy = whatWeDo.weekly;

export default function WeeklyPanel() {
  return (
    <>
      {/* heading, intro and this year's numbers */}
      <Section>
        <RevealLines as="h2" className="display-lg max-w-4xl text-cream" lines={[copy.title]} />
        <Reveal delay={140}>
          <p className="prose-share mt-7 max-w-3xl text-lg">{copy.intro}</p>
        </Reveal>

        <div className="mt-14">
          <StatStrip stats={weeklyStats} />
          <p className="mt-3 text-xs text-sage-2">{copy.statsNote}</p>
        </div>
      </Section>

      {/* how the meets work */}
      <Section divide>
        <SectionHead title={copy.howLabel} />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {meetFormat.map((card, i) => (
            <Reveal key={card.title} delay={i * 110}>
              <Card className="flex h-full flex-col p-7">
                <span className="font-display text-sm font-bold text-lime">0{i + 1}</span>
                <h3 className="display-sm mt-6 text-cream">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-sage">{card.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* this year's meets, newest first */}
      <Section divide>
        <SectionHead label={copy.meetsLabel} title={copy.meetsTitle} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {meets.map((meet, i) => (
            <Reveal key={meet.title} delay={(i % 3) * 100} className="h-full">
              <Card className="group flex h-full flex-col overflow-hidden p-0">
                <Figure
                  img={photoFor(meet.image, meet.title, meet.title, "4 / 3")}
                  rounded="rounded-none"
                  className="border-0"
                />
                <div className="flex flex-1 flex-col p-6">
                  <span className="w-fit rounded-full bg-lime px-2.5 py-1 text-[0.7rem] font-semibold text-black">
                    {meet.tag}
                  </span>
                  <h3 className="display-sm mt-4 text-cream">{meet.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-sage">{meet.body}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* the three individual deliverables */}
      <Section divide>
        <SectionHead
          label={copy.deliverablesLabel}
          title={copy.deliverablesTitle}
          note={copy.deliverablesNote}
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {deliverables.map((d, i) => (
            <Reveal key={d.title} delay={i * 110}>
              <Card className="flex h-full flex-col p-7">
                <span className="font-display text-sm font-bold text-lime">0{i + 1}</span>
                <h3 className="display-sm mt-6 text-cream">{d.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-sage">{d.does}</p>
                <div className="mt-auto border-t border-edge pt-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-lime">Skills built</span>
                  <p className="mt-2 text-sm leading-relaxed text-cream/85">{d.builds}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-12 max-w-3xl border-l-[3px] border-lime pl-5 text-lg leading-relaxed text-cream">
            {copy.closing}
          </p>
        </Reveal>
      </Section>
    </>
  );
}
