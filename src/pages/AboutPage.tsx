import { about } from "@/data/copy";
import { globalStats } from "@/data/site";
import { img } from "@/data/images";
import { expertise } from "@/data/programme";

import PageHeader from "@/components/layout/PageHeader";
import Section from "@/components/ui/Section";
import SectionHead, { Label } from "@/components/ui/SectionHead";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import Marquee from "@/components/ui/Marquee";
import Avatar from "@/components/ui/Avatar";

import StatStrip from "@/components/sections/StatStrip";
import MilestoneRail from "@/components/sections/MilestoneRail";
import ClosingBanner from "@/components/sections/ClosingBanner";

export default function AboutPage() {
  return (
    <div className="page-enter">
      <PageHeader
        label={about.label}
        title={["About ShARE", "IIT Bombay"]}
        standfirst={about.standfirst}
      />

      {/* ───────────────────── the chapter ───────────────────── */}
      <Section glow="soft">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-start lg:gap-20">
          <Reveal>
            <div className="prose-share max-w-xl">
              {about.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal from="left" delay={120} className="group lg:sticky lg:top-28">
            <Figure img={img.aboutLeadership} rounded="rounded-3xl" />
          </Reveal>
        </div>
      </Section>

      {/* ───────────────────── global network ───────────────────── */}
      <Section divide>
        <SectionHead
          label={about.network.label}
          title={about.network.title}
          note={about.network.body}
        />

        <div className="mt-14">
          <StatStrip stats={globalStats} size="lg" />
        </div>

        <Reveal delay={120} className="mt-12 block">
          <Marquee items={about.network.universities} duration={44} />
        </Reveal>
      </Section>

      {/* ───────────────────────── mission ───────────────────────── */}
      <Section divide glow="edge">
        <Reveal from="none" className="mb-6 block">
          <Label>{about.mission.label}</Label>
        </Reveal>
        <RevealLines
          as="h2"
          className="display-lg max-w-4xl text-cream"
          lines={[
            "ShARE’s mission is to reconcile",
            <span key="2">
              the Do Well world and the Do Good world.
            </span>,
          ]}
        />

        {/* the two careers, and the bridge between them */}
        <div className="relative mt-16 grid gap-4 md:grid-cols-2">
          {about.mission.split.map((side, i) => (
            <Reveal key={side.kind} delay={i * 130}>
              {/* the corporate side in black, the social side in green:
                  the two halves ShARE sets out to join */}
              <div
                className={`flex h-full min-h-[15rem] flex-col justify-end rounded-lg p-7 md:p-9 ${
                  i === 0
                    ? "border border-edge-2 bg-black text-cream"
                    : "bg-lime text-black"
                }`}
              >
                <span className={`text-sm ${i === 0 ? "text-sage" : "text-black/70"}`}>
                  {side.kind}
                </span>
                <h3 className="display-md mt-2">{side.where}</h3>
                <p className={`mt-3 ${i === 0 ? "text-sage" : "text-black/75"}`}>
                  {side.body}
                </p>
              </div>
            </Reveal>
          ))}

        </div>

        <Reveal delay={120}>
          <div className="prose-share mt-14 max-w-3xl">
            {about.mission.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>

        {/* Tony Blair */}
        <Reveal delay={160} className="mt-14 block">
          <figure className="relative border-l-[3px] border-lime py-2 pl-6 md:pl-10">
            <blockquote className="relative">
              <p className="display-md max-w-3xl text-balance text-cream">
                “{about.mission.quote}”
              </p>
            </blockquote>
            <figcaption className="relative mt-8 flex items-center gap-4">
              <Avatar name={about.mission.attribution.name} size="md" />
              <span className="text-sm">
                <span className="block font-semibold text-cream">
                  {about.mission.attribution.name}
                </span>
                <span className="text-sage">
                  {about.mission.attribution.role}
                </span>
              </span>
            </figcaption>
          </figure>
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
                <h3 className="display-sm mt-8 text-cream">
                  {area.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-sage">
                  {area.body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ───────────────────────── milestones ───────────────────────── */}
      <Section id="milestones" divide glow="soft">
        <SectionHead
          label={about.milestones.label}
          title={about.milestones.title}
        />
        <div className="mt-16">
          <MilestoneRail />
        </div>
      </Section>

      <ClosingBanner
        title={about.closing.title}
        primary={{ label: "Join ShARE", to: "/join" }}
        secondary={{ label: "What we do", to: "/what-we-do" }}
      />
    </div>
  );
}
