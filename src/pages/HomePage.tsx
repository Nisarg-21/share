import { Link } from "react-router-dom";

import { blairQuote, home } from "@/data/copy";
import { heroStats } from "@/data/site";
import { glimpses, img } from "@/data/images";
import { pillars } from "@/data/programme";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";

import StatStrip from "@/components/sections/StatStrip";
import VoicesSlider from "@/components/sections/VoicesSlider";
import GlimpsesSlideshow from "@/components/sections/GlimpsesSlideshow";
import ClosingBanner from "@/components/sections/ClosingBanner";

/** 5. What we do — four cards, each linking to its tab on What We Do. */
const WHAT_WE_DO = [
  { title: "Projects", body: "Consulting for startups and NGOs.", to: "/what-we-do/projects" },
  { title: "Events", body: "Sessions, competitions and the World Seminar.", to: "/what-we-do/events" },
  { title: "Networking", body: "ShARE chapters across India and the world.", to: "/what-we-do/networking" },
  { title: "Weekly Sessions", body: "Learning Unit meetings and competitions.", to: "/what-we-do/weekly-sessions" },
];

/**
 * Home, section for section as the content doc lists it:
 * 1 Hero · 2 Global Network · 3 What is ShARE? · 5 What we do ·
 * 7 Alumni voices · 8 Glimpses · 9 Closing banner.
 */
export default function HomePage() {
  return (
    <div className="page-enter">
      {/* ─────────────────────── 1. Hero ─────────────────────── */}
      <section className="relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-48">
        <div className="container-x">
          <h1 className="display-xl text-cream">
            <span className="hero-line">
              <span style={{ ["--d" as string]: "80ms" }}>{home.headline[0]}</span>
            </span>
            <span className="hero-line mt-[0.06em] pb-[0.04em]">
              <span className="relative px-[0.08em] text-black" style={{ ["--d" as string]: "260ms" }}>
                <span aria-hidden="true" className="hero-band" style={{ ["--d" as string]: "520ms" }} />
                <span className="relative">{home.headline[1]}</span>
              </span>
            </span>
          </h1>

          <p
            className="hero-after mt-12 max-w-2xl border-t border-edge pt-8 text-lg leading-relaxed text-sage md:mt-16 md:text-2xl"
            style={{ ["--d" as string]: "900ms" }}
          >
            {home.intro}
          </p>
        </div>
      </section>

      {/* ─────────────────── 2. Global Network ─────────────────── */}
      <Section id="global-network" divide>
        <SectionHead title={home.network.title} note={home.network.body} />

        {/* Mission: the map and Tony Blair's line */}
        <div className="mt-16">
          <RevealLines as="h3" className="display-md text-cream" lines={["Mission"]} />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14">
            <Reveal>
              <div className="overflow-hidden rounded-2xl bg-white p-4 md:p-6">
                <img
                  src={img.globalMap.src ?? undefined}
                  alt={img.globalMap.alt}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </div>
            </Reveal>
            <Reveal from="left" delay={120}>
              <figure className="border-l-[3px] border-lime py-2 pl-6 md:pl-8">
                <blockquote>
                  <p className="display-md text-balance text-cream">“{blairQuote.quote}”</p>
                </blockquote>
                <figcaption className="mt-6 text-sm text-sage">
                  <span className="font-semibold text-cream">{blairQuote.name}</span>, {blairQuote.role}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        <div className="mt-16">
          <StatStrip stats={heroStats} />
        </div>
      </Section>

      {/* ─────────────────── 3. What is ShARE? ─────────────────── */}
      <Section id="what-is-share" divide>
        <SectionHead title={home.whatIsShare.title} />
        <Reveal delay={120}>
          <div className="prose-share mt-7 max-w-3xl">
            {home.whatIsShare.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>

        {/* Four pillars: the programme's own graphic, then a line on each */}
        <div className="mt-20">
          <RevealLines as="h3" className="display-md text-cream" lines={[home.pillars.title]} />

          <Reveal delay={100} className="mt-8 block">
            <div className="overflow-hidden rounded-2xl bg-white px-4 py-5 md:px-10 md:py-8">
              <img
                src={img.fourPillars.src ?? undefined}
                alt={img.fourPillars.alt}
                loading="lazy"
                className="mx-auto h-auto w-full max-w-4xl"
              />
            </div>
          </Reveal>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 110}>
                <Card className="group flex h-full flex-col p-6 md:p-7">
                  <Icon name={pillar.icon} className="h-6 w-6 text-lime" strokeWidth={1.6} />
                  <h4 className="display-sm mt-8 text-cream">{pillar.title}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-sage">{pillar.short}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ─────────────────── 5. What we do ─────────────────── */}
      <Section divide>
        <SectionHead title={home.whatWeDo.title} />

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {WHAT_WE_DO.map((item, i) => (
            <Reveal key={item.title} delay={i * 110}>
              <Card as={Link} to={item.to} className="group flex h-full min-h-[13rem] flex-col p-7 md:p-9">
                <span className="font-display text-sm font-bold text-lime">0{i + 1}</span>
                <h3 className="display-md mt-auto pt-10 text-cream transition-colors duration-300 group-hover:text-lime">
                  {item.title}
                </h3>
                <p className="mt-3 text-sage">{item.body}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-lime">
                  <span className="link-line">Learn more</span>
                  <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
                </span>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ─────────────────── 7. Alumni voices ─────────────────── */}
      <Section id="voices" divide>
        <SectionHead title={home.voices.title} />
        <div className="mt-12">
          <VoicesSlider />
        </div>
      </Section>

      {/* ─────────────────── 8. Glimpses ─────────────────── */}
      <Section divide>
        <SectionHead title={home.glimpses.title} />
        <Reveal delay={120} className="mt-12 block">
          <GlimpsesSlideshow slides={glimpses} line={home.glimpses.note} />
        </Reveal>
      </Section>

      {/* ─────────────────── 9. Closing banner ─────────────────── */}
      <ClosingBanner
        title={home.closing.title}
        note={home.closing.note}
        primary={{ label: "Join ShARE", to: "/join" }}
        secondary={{ label: "Partner with us", to: "/contact?type=partner" }}
      />
    </div>
  );
}
