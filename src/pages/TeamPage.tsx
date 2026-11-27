import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { team } from "@/data/copy";
import { leaders, teamYears } from "@/data/team";
import { img, teamYearPhotos } from "@/data/images";
import { dash } from "@/data/legacy";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";
import Modal from "@/components/ui/Modal";
import Icon from "@/components/ui/Icon";
import TeamHero from "@/components/sections/team/TeamHero";
import Portrait from "@/components/sections/team/Portrait";
import LegacyTimeline from "@/components/sections/team/LegacyTimeline";
import PeopleWall from "@/components/sections/team/PeopleWall";
import GlobalPathway from "@/components/sections/team/GlobalPathway";
import PhotoStrip from "@/components/sections/PhotoStrip";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "leadership", label: "Current Leadership" },
  { id: "timeline", label: "Legacy Timeline" },
  { id: "alumni", label: "Alumni" },
  { id: "global", label: "Global Leadership" },
  { id: "memories", label: "Team Memories" },
];

/** The old tab addresses still land on the right part of the page. */
const OLD_TABS: Record<string, string> = {
  current: "leadership",
  "through-the-years": "memories",
  alumni: "alumni",
};

/**
 * Team & Alumni as one continuous page: who leads now, the archive as a
 * timeline, the people behind it, the route to ShARE Global, and the group
 * photos.
 */
export default function TeamPage() {
  const { tab } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (tab) navigate(`/team#${OLD_TABS[tab] ?? "leadership"}`, { replace: true });
  }, [tab, navigate]);

  return (
    <div className="page-enter">
      <TeamHero />
      <SectionNav />

      {/* ─────────────────── current leadership ─────────────────── */}
      <section id="leadership" className="relative scroll-mt-32 overflow-hidden pb-20 pt-16 md:pb-28 md:pt-20">
        {/* the Main Building, quietly behind the heading */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[26rem]">
          <img src={img.mainBuilding.src ?? undefined} alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/80 to-ink" />
        </div>

        <div className="container-x relative">
          <SectionHead title={team.currentTitle} />

          <p className="mt-10 text-sm font-semibold text-sage">Presidents</p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {leaders
              .filter((l) => l.role === "President")
              .map((l, i) => (
                <Reveal as="li" key={l.name} delay={i * 100}>
                  <div className="glass overflow-hidden rounded-2xl">
                    <Portrait name={l.name} src={l.photo} eager className="aspect-[5/4]" />
                    <div className="flex items-end justify-between gap-4 p-6 md:p-7">
                      <div>
                        <p className="display-md text-cream">{l.name}</p>
                        <p className="mt-1 text-sage">{l.role}</p>
                      </div>
                      <span aria-hidden="true" className="mb-2 h-1.5 w-10 bg-lime" />
                    </div>
                  </div>
                </Reveal>
              ))}
          </ul>

          <p className="mt-12 text-sm font-semibold text-sage">Vice Presidents</p>
          <ul className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {leaders
              .filter((l) => l.role !== "President")
              .map((l, i) => (
                <Reveal as="li" key={l.name} delay={i * 80}>
                  <div className="glass h-full overflow-hidden rounded-2xl">
                    <Portrait name={l.name} src={l.photo} className="aspect-[4/5]" />
                    <div className="p-4 md:p-5">
                      <p className="font-display text-lg font-bold leading-tight text-cream">{l.name}</p>
                      <p className="mt-1 text-sm leading-snug text-sage">{l.role}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
          </ul>
        </div>
      </section>

      {/* ─────────────────── legacy timeline ─────────────────── */}
      <Section id="timeline" divide className="scroll-mt-32">
        <SectionHead title={team.timelineTitle} note={team.timelineNote} />
        <div className="mt-12">
          <LegacyTimeline />
        </div>
      </Section>

      {/* ─────────────────── people wall ─────────────────── */}
      <Section id="alumni" divide className="scroll-mt-32">
        <SectionHead title={team.peopleTitle} note={team.peopleNote} />
        <div className="mt-10">
          <PeopleWall />
        </div>
      </Section>

      {/* ─────────────────── global leadership ─────────────────── */}
      <Section id="global" divide className="scroll-mt-32">
        <SectionHead title={team.globalTitle} note={team.globalNote} />
        <Reveal className="mt-10 block">
          <GlobalPathway />
        </Reveal>
      </Section>

      {/* ─────────────────── team memories ─────────────────── */}
      <Section id="memories" divide className="scroll-mt-32">
        <SectionHead title={team.memoriesTitle} note={team.memoriesNote} />
        <div className="mt-10">
          <Memories />
        </div>
      </Section>
    </div>
  );
}

/**
 * Sticky links to each part of the page, with the part you are reading
 * marked. Sits just under the condensed header.
 */
function SectionNav() {
  const [active, setActive] = useState(SECTIONS[0].id);

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
        else if (els[0] && window.scrollY < els[0].offsetTop) setActive(els[0].id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="Team & Alumni sections" className="sticky top-16 z-30 mt-6 md:top-20">
      <div className="border-y border-edge bg-ink/90 backdrop-blur-md">
        <ul className="no-scrollbar container-x flex gap-1 overflow-x-auto py-2">
          {SECTIONS.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "location" : undefined}
                className={cn(
                  "block rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300",
                  active === s.id ? "bg-lime text-black" : "text-sage hover:text-cream",
                )}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

/** The group photos, each opening larger with its year. */
function Memories() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <>
      <PhotoStrip label="Team photos by year" count={teamYears.length} itemClassName="w-[88%] md:w-[60%]">
        {teamYears.map((year) => (
          <button
            key={year}
            type="button"
            onClick={() => setOpen(year)}
            className="group block w-full text-left"
          >
            <span className="relative block overflow-hidden rounded-2xl border border-edge">
              <Figure img={{ ...teamYearPhotos[year], ratio: "3 / 2" }} rounded="rounded-none" />
              <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Icon name="expand" className="h-4 w-4" strokeWidth={1.9} />
              </span>
            </span>
            <span className="mt-3 block font-display text-lg font-bold text-cream">ShARE Team {dash(year)}</span>
          </button>
        ))}
      </PhotoStrip>

      <Modal open={open !== null} onClose={() => setOpen(null)} label={open ? `ShARE Team ${dash(open)}` : "Team photo"}>
        {open && (
          <figure>
            <Figure img={teamYearPhotos[open]} rounded="rounded-2xl" zoom={false} />
            <figcaption className="display-md mt-6 text-cream">ShARE Team {dash(open)}</figcaption>
          </figure>
        )}
      </Modal>
    </>
  );
}
