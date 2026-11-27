import { Link } from "react-router-dom";

import { blairQuote, home } from "@/data/copy";
import { heroStats } from "@/data/site";
import { glimpses, img, pillarIcons } from "@/data/images";
import { pillars } from "@/data/programme";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";
import Icon from "@/components/ui/Icon";

import ImpactBand from "@/components/sections/ImpactBand";
import VoicesSlider from "@/components/sections/VoicesSlider";
import PhotoStrip from "@/components/sections/PhotoStrip";

/** What we do: one photo and one line per tab, each linking to it. */
const WHAT_WE_DO = [
  { title: "Projects", body: "Consulting for startups and NGOs.", to: "/what-we-do/projects", photo: img.doProjects },
  { title: "Events", body: "Sessions, competitions and the World Seminar.", to: "/what-we-do/events", photo: img.doEvents },
  { title: "Networking", body: "ShARE chapters across India and the world.", to: "/what-we-do/networking", photo: img.doNetworking },
  { title: "Weekly Sessions", body: "Expertise Network meets and inter-EN competitions.", to: "/what-we-do/weekly-sessions", photo: img.doWeekly },
];

/**
 * Home, in the approved order: hero, global network and its numbers,
 * What is ShARE? with the four pillars, What we do, alumni voices and the
 * glimpses. The closing call to action is part of the shared footer.
 */
export default function HomePage() {
  return (
    <div className="page-enter">
      {/* ─────────────────────── hero ─────────────────────── */}
      <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <h1 className="font-display text-[clamp(2.4rem,4.5vw,4.6rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-cream">
              <span className="hero-line">
                <span style={{ ["--d" as string]: "80ms" }}>{home.headline[0]}</span>
              </span>
              <span className="hero-line mt-[0.08em] pb-[0.04em]">
                <span className="relative px-[0.08em] text-black" style={{ ["--d" as string]: "240ms" }}>
                  <span aria-hidden="true" className="hero-band" style={{ ["--d" as string]: "480ms" }} />
                  <span className="relative">{home.headline[1]}</span>
                </span>
              </span>
            </h1>

            <p
              className="hero-after mt-8 max-w-xl text-lg leading-relaxed text-sage md:mt-10 md:text-xl"
              style={{ ["--d" as string]: "800ms" }}
            >
              {home.intro}
            </p>

            <div className="hero-after mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: "900ms" }}>
              <Link to="/about" className="btn btn-primary">
                <span>{home.cta}</span>
              </Link>
              <Link to="/join" className="btn btn-ghost">
                <span>Join ShARE</span>
              </Link>
            </div>
          </div>

          {/* the team: one large, real photograph */}
          <figure className="hero-after" style={{ ["--d" as string]: "350ms" }}>
            <Figure img={img.heroTeam} rounded="rounded-2xl" zoom={false} priority className="border border-edge" />
            <figcaption className="mt-3 text-right text-xs text-sage-2 sm:pr-1">The ShARE IIT Bombay team, 2025–26</figcaption>
          </figure>
        </div>
      </section>

      {/* ─────────────────── global network ─────────────────── */}
      <Section id="global-network" divide>
        <SectionHead title={home.network.title} note={home.network.body} />

        <ImpactBand stats={heroStats} className="mt-12" />

        <Reveal className="mt-16 block">
          <figure className="max-w-4xl border-l-[3px] border-lime py-1 pl-6 md:pl-8">
            <blockquote>
              <p className="display-md text-balance text-cream">“{blairQuote.quote}”</p>
            </blockquote>
            <figcaption className="mt-5 text-sm text-sage">
              <span className="font-semibold text-cream">{blairQuote.name}</span>, {blairQuote.role}
            </figcaption>
          </figure>
        </Reveal>
      </Section>

      {/* ─────────────────── What is ShARE? ─────────────────── */}
      <Section id="what-is-share" divide>
        <SectionHead title={home.whatIsShare.title} />
        <Reveal delay={100}>
          <div className="prose-share mt-7 max-w-[65ch] md:text-lg">
            {home.whatIsShare.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>

        <h3 className="display-md mt-20 text-cream">{home.pillars.title}</h3>
        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {pillars.map((pillar, i) => (
            <Reveal as="li" key={pillar.title} delay={i * 90}>
              <div className="glass flex h-full flex-col items-center rounded-2xl px-4 pb-6 pt-7 text-center md:pb-8 md:pt-9">
                <img
                  src={pillarIcons[pillar.title]}
                  alt=""
                  loading="lazy"
                  className="h-24 w-24 object-contain md:h-32 md:w-32"
                />
                <span className="mt-5 font-display text-base font-bold leading-tight text-cream md:text-lg">
                  {pillar.title}
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* ─────────────────── what we do ─────────────────── */}
      <Section divide>
        <SectionHead title={home.whatWeDo.title} />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {WHAT_WE_DO.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 100}>
              <Link
                to={item.to}
                className="group relative block overflow-hidden rounded-2xl border border-edge"
              >
                <Figure img={item.photo} rounded="rounded-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/5" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-8">
                  <div>
                    <h3 className="font-display text-3xl font-bold tracking-[-0.03em] text-white md:text-4xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-white/80">{item.body}</p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lime text-black transition-transform duration-300 group-hover:translate-x-1">
                    <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ─────────────────── alumni voices ─────────────────── */}
      <Section id="voices" divide>
        <SectionHead title={home.voices.title} />
        <div className="mt-12">
          <VoicesSlider />
        </div>
      </Section>

      {/* ─────────────────── glimpses ─────────────────── */}
      <Section divide>
        <SectionHead title={home.glimpses.title} note={home.glimpses.note} />
        <div className="mt-10">
          <PhotoStrip label={home.glimpses.title} count={glimpses.length}>
            {glimpses.map((g) => (
              <Figure key={g.file} img={g} rounded="rounded-2xl" zoom={false} className="border border-edge" />
            ))}
          </PhotoStrip>
        </div>
      </Section>
    </div>
  );
}
