import { useState } from "react";
import { Link } from "react-router-dom";

import { home } from "@/data/copy";
import { heroStats, site } from "@/data/site";
import { img } from "@/data/images";
import { pillars } from "@/data/programme";
import { cases } from "@/data/projects";

import Section from "@/components/ui/Section";
import SectionHead, { Label } from "@/components/ui/SectionHead";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import Button, { TextLink } from "@/components/ui/Button";

import StatStrip from "@/components/sections/StatStrip";
import YearFlow from "@/components/sections/YearFlow";
import VoicesSlider from "@/components/sections/VoicesSlider";
import CaseCard from "@/components/sections/CaseCard";
import CaseModal from "@/components/sections/CaseModal";
import ClosingBanner from "@/components/sections/ClosingBanner";

import { useScrollVar } from "@/lib/useScrollVar";

const WHAT_WE_DO = [
  {
    title: "Projects",
    body: "Consulting for start-ups and NGOs, from market sizing to go-to-market.",
    to: "/what-we-do/projects",
    figure: img.doProjects,
  },
  {
    title: "Events",
    body: "Industry sessions, strategy games and the global World Seminar.",
    to: "/what-we-do/events",
    figure: img.doEvents,
  },
  {
    title: "Networking",
    body: "ShARE chapters across India and top universities worldwide.",
    to: "/what-we-do/networking",
    figure: img.doNetworking,
  },
  {
    title: "Weekly Sessions",
    body: "Learning Units meet every week and compete through the year.",
    to: "/what-we-do/weekly-sessions",
    figure: img.doWeekly,
  },
];

const GLIMPSES = [
  img.glimpseSession,
  img.glimpseCase,
  img.glimpseInterLU,
  img.glimpseGroup,
];

export default function HomePage() {
  const [openCase, setOpenCase] = useState<number | null>(null);
  const heroPhoto = useScrollVar<HTMLDivElement>(0.35);

  return (
    <div className="page-enter">
      {/* ───────────────────────── hero ───────────────────────── */}
      <section className="relative overflow-hidden pt-32 md:pt-40">
        <div className="container-x">
          <p className="hero-after mb-8" style={{ ["--d" as string]: "0ms" }}>
            <Label>{site.kicker}</Label>
          </p>
          <h1 className="display-xl text-cream">
            <span className="hero-line">
              <span style={{ ["--d" as string]: "80ms" }}>{home.headline[0]}</span>
            </span>
            <span className="hero-line mt-[0.06em] pb-[0.04em]">
              <span
                className="relative px-[0.08em] text-black"
                style={{ ["--d" as string]: "260ms" }}
              >
                <span
                  aria-hidden="true"
                  className="hero-band"
                  style={{ ["--d" as string]: "520ms" }}
                />
                <span className="relative">{home.headline[1]}</span>
              </span>
            </span>
          </h1>

          <div className="mt-12 grid gap-8 border-t border-edge pt-8 md:mt-16 md:grid-cols-12 md:gap-10">
            <p
              className="hero-after text-lg leading-relaxed text-sage md:col-span-6 md:text-xl"
              style={{ ["--d" as string]: "900ms" }}
            >
              {home.intro}
            </p>
            <div
              className="hero-after flex flex-wrap items-start gap-3 md:col-span-5 md:col-start-8 md:justify-end"
              style={{ ["--d" as string]: "1000ms" }}
            >
              <a
                href="#what-is-share"
                className="group inline-flex items-center gap-3 text-base font-semibold text-cream"
              >
                <span className="link-line !text-cream">{home.cta}</span>
                <span className="grid h-11 w-11 place-items-center rounded-full border border-edge-2 transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-black">
                  <Icon name="arrowDown" className="h-4 w-4" strokeWidth={1.9} />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* the team photo opens out to the full width as it scrolls in */}
        <div
          ref={heroPhoto}
          className="relative mt-14 md:mt-20"
          style={{ ["--p" as string]: "0" }}
        >
          <div
            className="group mx-auto max-w-[110rem] overflow-hidden"
            style={{
              clipPath:
                "inset(0 calc((1 - var(--p)) * max(1.25rem, (100vw - 80rem) / 2 + 3rem)) round calc((1 - var(--p)) * 10px))",
            }}
          >
            <div
              style={{
                transform: "scale(calc(1.06 - var(--p) * 0.06))",
                transformOrigin: "50% 30%",
              }}
            >
              <Figure img={img.heroTeam} rounded="rounded-none" priority />
            </div>
          </div>
        </div>

        <div className="container-x mt-16 md:mt-24">
          <StatStrip stats={heroStats} />
        </div>
      </section>

      {/* ───────────────────── what is ShARE ───────────────────── */}
      <Section id="what-is-share">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-20">
          <div>
            <Reveal from="none" className="mb-5 block">
              <Label>{home.whatIsShare.label}</Label>
            </Reveal>
            <RevealLines
              as="h2"
              className="display-lg text-cream"
              lines={[home.whatIsShare.title]}
            />
            <Reveal delay={180}>
              <div className="prose-share mt-7 max-w-xl">
                {home.whatIsShare.body.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={280}>
              <div className="mt-9">
                <TextLink to="/about">{home.whatIsShare.link}</TextLink>
              </div>
            </Reveal>
          </div>

          <Reveal from="left" delay={120} className="group">
            <Figure img={img.whatIsShare} rounded="rounded-lg" />
          </Reveal>
        </div>
      </Section>

      {/* ───────────────────────── pillars ───────────────────────── */}
      <Section divide>
        <SectionHead
          label={home.pillars.label}
          title={home.pillars.title}
          note={home.pillars.note}
          aside={<TextLink to="/join">{home.pillars.link}</TextLink>}
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 110}>
              <Card className="group flex h-full flex-col p-6 md:p-8">
                <Icon name={pillar.icon} className="h-6 w-6 text-lime" strokeWidth={1.6} />
                <h3 className="display-sm mt-10 text-cream">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-sage">
                  {pillar.short}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ───────────────── this year at ShARE ───────────────── */}
      <Section divide >
        <SectionHead
          label={home.year.label}
          title={home.year.title}
          note={home.year.note}
          aside={<TextLink to="/what-we-do/events">See all events</TextLink>}
        />
        <div className="mt-16">
          <YearFlow />
        </div>
      </Section>

      {/* ───────────────────── what we do ───────────────────── */}
      <Section divide>
        <SectionHead label={home.whatWeDo.label} title={home.whatWeDo.title} />

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {WHAT_WE_DO.map((item, i) => (
            <Reveal key={item.title} delay={i * 110}>
              <Card
                as={Link}
                to={item.to}
                className="group flex h-full flex-col overflow-hidden p-0"
              >
                <Figure
                  img={item.figure}
                  rounded="rounded-none"
                  className="border-0"
                />
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <h3 className="display-sm text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-sage">
                    {item.body}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-lime">
                    <span className="link-line">Learn more</span>
                  </span>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ───────────────────────── impact ───────────────────────── */}
      <Section divide >
        <SectionHead
          label={home.impact.label}
          title={home.impact.title}
          note={home.impact.note}
          aside={
            <TextLink to="/what-we-do/projects">{home.impact.link}</TextLink>
          }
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

      {/* ──────────────────── alumni voices ──────────────────── */}
      <Section id="voices" divide>
        <SectionHead label={home.voices.label} title={home.voices.title} />
        <div className="mt-12">
          <VoicesSlider />
        </div>
      </Section>

      {/* ───────────────────────── glimpses ───────────────────────── */}
      <Section divide>
        <SectionHead
          label={home.glimpses.label}
          title={home.glimpses.title}
          note={home.glimpses.note}
        />

        <div className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {GLIMPSES.map((figure, i) => (
            <Reveal key={figure.file} delay={i * 90} className="group">
              <Figure img={figure} rounded="rounded-md" />
            </Reveal>
          ))}
        </div>
      </Section>

      <ClosingBanner
        label={home.closing.label}
        title={home.closing.title}
        note={home.closing.note}
        primary={{ label: "Join ShARE", to: "/join" }}
        secondary={{ label: "Partner with us", to: "/contact?type=partner" }}
      />

      <CaseModal
        index={openCase}
        onClose={() => setOpenCase(null)}
      />
    </div>
  );
}
