import { team } from "@/data/copy";
import { alumni, globalRoles, voices } from "@/data/team";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import Icon from "@/components/ui/Icon";
import { TextLink } from "@/components/ui/Button";

const scrollToYear = (year: string) => {
  document
    .getElementById(`year-${year}`)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function AlumniPanel() {
  const total = alumni.reduce((n, block) => n + block.people.length, 0);

  return (
    <>
      {/* ShARE Global roles held from IITB */}
      <Section>
        <SectionHead
          label={team.globalLabel}
          title="Chapter leaders who went global"
          note="Four ShARE IIT Bombay members have led the programme beyond the chapter."
        />

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {globalRoles.map((person, i) => (
            <Reveal key={person.name} delay={i * 100}>
              <Card className="group flex h-full flex-col p-6">
                <Avatar name={person.name} size="lg" />
                <h3 className="mt-5 font-semibold text-cream transition-colors duration-400 group-hover:text-lime">
                  {person.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sage">
                  {person.role}
                </p>
                <span className="mt-auto pt-6">
                  <Icon
                    name="world"
                    className="h-4 w-4 text-sage-2 transition-colors duration-400 group-hover:text-lime"
                  />
                </span>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* every leader, by year */}
      <Section divide glow="soft">
        <SectionHead
          label={team.alumniLabel}
          title={team.alumniTitle}
          note={team.alumniNote}
        />

        {/* year jump-nav */}
        <Reveal delay={100} className="mt-10 block">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mono-label mr-2 text-sage-2">
              {total} leaders · jump to
            </span>
            {alumni.map((block) => (
              <button
                key={block.year}
                onClick={() => scrollToYear(block.year)}
                className="chip"
              >
                {block.year}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 space-y-16">
          {alumni.map((block) => (
            <div
              key={block.year}
              id={`year-${block.year}`}
              className="scroll-mt-44"
            >
              <Reveal className="mb-8 block">
                <div className="flex items-baseline gap-5">
                  <h3 className="display-md text-cream">{block.year}</h3>
                  <span className="hairline flex-1" />
                  <span className="mono-label shrink-0 text-sage-2">
                    {block.people.length}{" "}
                    {block.people.length > 1 ? "leaders" : "leader"}
                  </span>
                </div>
              </Reveal>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {block.people.map((person, i) => (
                  <Reveal key={person.name} delay={(i % 3) * 80}>
                    <Card className="group flex h-full items-start gap-4 p-5">
                      <Avatar name={person.name} size="md" />
                      <div className="min-w-0 flex-1">
                        <h4 className="font-semibold leading-tight text-cream transition-colors duration-400 group-hover:text-lime">
                          {person.name}
                        </h4>
                        <p className="mt-1.5 text-[0.78rem] leading-snug text-sage">
                          {person.roles}
                        </p>
                      </div>
                      <span className="arrow-slide mt-1 text-sage-2 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                        <span className="inline-flex">
                          <Icon
                            name="arrowUpRight"
                            className="h-3.5 w-3.5"
                            strokeWidth={2}
                          />
                        </span>
                      </span>
                    </Card>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* one alumni voice, pulled out */}
      <Section divide>
        <Reveal>
          <figure className="relative overflow-hidden glass rounded-3xl p-8 md:p-14">
            <div className="dotgrid pointer-events-none absolute inset-0 opacity-25" />
            <blockquote className="relative mt-7">
              <p className="display-md max-w-3xl text-balance text-cream">
                “The perspective change I obtained as a part of ShARE has been
                phenomenal to my professional career.”
              </p>
            </blockquote>
            <figcaption className="relative mt-8 flex items-center gap-4">
              <Avatar name={voices[0].name} size="md" />
              <span className="text-sm">
                <span className="block font-semibold text-cream">
                  {voices[0].name}
                </span>
                <span className="text-sage">President 2020-21</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={120} className="mt-10 block">
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-dashed border-edge-2 px-6 py-5">
            <div>
              <h3 className="display-sm text-cream">{team.missingTitle}</h3>
              <p className="mt-1 text-sm text-sage">
                Tell us and we will correct the record.
              </p>
            </div>
            <TextLink to="/contact?type=alum">{team.missingCta}</TextLink>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
