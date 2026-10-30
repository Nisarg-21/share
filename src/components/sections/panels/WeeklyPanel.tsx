import { whatWeDo } from "@/data/copy";
import { luBattle, monthlyRecap } from "@/data/events";
import { weeklyLoad } from "@/data/site";
import { img } from "@/data/images";

import Section from "@/components/ui/Section";
import SectionHead, { Label } from "@/components/ui/SectionHead";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";

export default function WeeklyPanel() {
  return (
    <>
      {/* a typical week */}
      <Section>
        <SectionHead
          label={whatWeDo.weekly.label}
          title={whatWeDo.weekly.title}
          note={whatWeDo.weekly.note}
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {weeklyLoad.map((load, i) => (
            <Reveal key={load.on} delay={i * 110}>
              <Card className="group relative overflow-hidden p-7 md:p-8">
                <div className="font-display text-5xl text-cream md:text-6xl">
                  {load.amount}
                </div>
                <p className="mt-3 text-sage">{load.on}</p>
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-lime transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* battle of the learning units */}
      <Section divide glow="soft">
        <div className="relative overflow-hidden glass rounded-3xl">
          <div className="grid lg:grid-cols-[1.1fr_1fr]">
            <div className="relative min-w-0 p-8 md:p-12">
              <div className="dotgrid pointer-events-none absolute inset-0 opacity-25" />
              <div className="relative">
                <Reveal from="none">
                  <Label>{luBattle.year}</Label>
                </Reveal>
                <RevealLines
                  as="h2"
                  delay={90}
                  className="display-lg mt-6 text-cream"
                  lines={["The Battle of the", "Learning Units"]}
                />
                <Reveal delay={200}>
                  <p className="mt-6 font-display text-xl text-lime">
                    {luBattle.strapline}
                  </p>
                  <p className="prose-share mt-5">{luBattle.body}</p>
                </Reveal>

                <Reveal delay={280}>
                  <ol className="mt-9 space-y-0 divide-y divide-edge border-y border-edge">
                    {luBattle.rounds.map((round, i) => (
                      <li
                        key={round}
                        className="group flex items-center gap-4 py-4 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:translate-x-1.5"
                      >
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-edge font-mono text-[0.62rem] text-sage-2 transition-colors duration-400 group-hover:border-lime group-hover:text-lime">
                          {i + 1}
                        </span>
                        <span className="text-cream transition-colors duration-400 group-hover:text-lime">
                          {round}
                        </span>
                      </li>
                    ))}
                  </ol>
                </Reveal>

                <Reveal delay={340}>
                  <div className="mt-8 flex items-start gap-3 glass rounded-2xl border-l-[3px] !border-l-lime p-5">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lime text-ink">
                      <Icon name="lead" className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                    <span>
                      <span className="mono-label block text-lime">Winner:</span>
                      <span className="mt-1 block text-cream">
                        {luBattle.winner}
                      </span>
                    </span>
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="group relative min-h-[18rem] min-w-0 lg:min-h-0">
              <Figure
                img={img.teamMobility}
                rounded="rounded-none"
                fill
                className="border-0"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* a sample month */}
      <Section divide>
        <SectionHead
          label={whatWeDo.weekly.recapLabel}
          title={monthlyRecap.month}
          note={whatWeDo.weekly.recapNote}
        />

        <div className="mt-14">
          <div className="no-scrollbar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
            <div className="relative flex min-w-[42rem] md:min-w-0">
              {/* the month runs left to right */}
              <div className="pointer-events-none absolute inset-x-0 top-[1.45rem] h-px bg-edge" />

              {monthlyRecap.weeks.map((week, i) => (
                <Reveal
                  key={week.week}
                  delay={i * 110}
                  className="group/week relative flex-1 px-3"
                >
                  <span className="relative mb-7 flex h-3 items-center">
                    <span className="relative z-10 h-3 w-3 rounded-full border-2 border-edge-2 bg-ink transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/week:scale-150 group-hover/week:border-lime group-hover/week:bg-lime" />
                  </span>
                  <span className="mono-label block text-sage-2 transition-colors duration-400 group-hover/week:text-lime">
                    {week.week}
                  </span>
                  <span className="display-sm mt-2.5 block text-cream transition-colors duration-400 group-hover/week:text-lime">
                    {week.what}
                  </span>
                  {i < monthlyRecap.weeks.length - 1 && (
                    <span className="absolute right-0 top-10 hidden h-12 w-px bg-gradient-to-b from-edge to-transparent md:block" />
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
