import { team } from "@/data/copy";
import { alumni, globalRoles } from "@/data/team";
import { alumniRowBackground } from "@/data/images";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import Icon from "@/components/ui/Icon";

const scrollToYear = (year: string) => {
  document.getElementById(`year-${year}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

/**
 * Tab 3 as the content doc lists it: "The people who led ShARE IIT Bombay",
 * year chips that jump to each year, each leader with portrait, name and
 * role(s), then a short "From IITB to ShARE Global" strip.
 */
export default function AlumniPanel() {
  return (
    <>
      <Section>
        <SectionHead title={team.alumniTitle} />

        {/* year chips */}
        <Reveal delay={100} className="mt-10 block">
          <div className="flex flex-wrap gap-2">
            {alumni.map((block) => (
              <button key={block.year} onClick={() => scrollToYear(block.year)} className="chip">
                {block.year}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 space-y-16">
          {alumni.map((block) => (
            <div key={block.year} id={`year-${block.year}`} className="scroll-mt-44">
              {/* the year sits on the doc's decorative campus background */}
              <Reveal className="mb-6 block">
                <div className="relative overflow-hidden rounded-2xl px-6 py-5">
                  <img
                    src={alumniRowBackground}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full scale-110 object-cover blur-[2px]"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/55" />
                  <h3 className="display-md relative text-cream">{block.year}</h3>
                </div>
              </Reveal>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {block.people.map((person, i) => (
                  <Reveal key={person.name} delay={(i % 3) * 80}>
                    <Card className="group flex h-full items-start gap-4 p-5">
                      <Avatar name={person.name} src={person.photo} size="md" />
                      <div className="min-w-0 flex-1">
                        <h4 className="font-semibold leading-tight text-cream">{person.name}</h4>
                        <p className="mt-1.5 text-[0.78rem] leading-snug text-sage">{person.roles}</p>
                        {person.linkedin && (
                          <a
                            href={person.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-lime"
                          >
                            LinkedIn <Icon name="arrowUpRight" className="h-3 w-3" strokeWidth={2} />
                          </a>
                        )}
                      </div>
                    </Card>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* From IIT Bombay to ShARE Global */}
      <Section divide>
        <SectionHead title={team.globalLabel} />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {globalRoles.map((person, i) => (
            <Reveal key={person.name} delay={i * 100}>
              <Card className="group flex h-full flex-col p-6">
                <Avatar name={person.name} src={"photo" in person ? person.photo : undefined} size="lg" />
                <h3 className="mt-5 font-semibold text-cream">{person.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sage">{person.role}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
