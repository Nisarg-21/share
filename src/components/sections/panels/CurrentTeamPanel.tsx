import { team } from "@/data/copy";
import { leaders } from "@/data/team";
import { img } from "@/data/images";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";
import Icon from "@/components/ui/Icon";
import { initials } from "@/components/ui/Avatar";

/**
 * Tab 1 as the content doc lists it: heading, the IIT Bombay Main Building
 * banner, then the six leaders — Presidents first, then Vice Presidents.
 */
export default function CurrentTeamPanel() {
  return (
    <Section>
      <SectionHead title={team.currentTitle} />

      <Reveal delay={100} className="mt-10 block">
        <Figure img={img.mainBuilding} rounded="rounded-2xl" />
      </Reveal>

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4">
        {leaders.map((leader, i) => (
          <Reveal key={leader.name} delay={(i % 3) * 100}>
            <article className="glass group relative overflow-hidden rounded-2xl">
              <div className="relative overflow-hidden" style={{ aspectRatio: "4 / 5" }}>
                {leader.photo ? (
                  <img
                    src={leader.photo}
                    alt={leader.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <>
                    <span className="hatch absolute inset-0" />
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="font-display text-5xl text-lime/25 transition-all duration-700 group-hover:scale-110 group-hover:text-lime/40 md:text-6xl">
                        {initials(leader.name)}
                      </span>
                    </span>
                  </>
                )}

                {/* the name sits over the photo */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/85 to-transparent p-4 pt-12">
                  <h3 className="display-sm text-cream transition-colors duration-300 group-hover:text-lime">
                    {leader.name}
                  </h3>
                  <p className="mt-1 text-[0.72rem] leading-snug text-sage">{leader.role}</p>
                </div>

                {leader.linkedin && (
                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${leader.name} on LinkedIn`}
                    className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-edge bg-ink/80 text-sage opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 hover:border-lime hover:text-lime"
                  >
                    <Icon name="arrowUpRight" className="h-3.5 w-3.5" strokeWidth={2} />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
