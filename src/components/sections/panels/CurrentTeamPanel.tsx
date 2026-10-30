import { team } from "@/data/copy";
import { leaders } from "@/data/team";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import { initials } from "@/components/ui/Avatar";
import StructureDiagram from "@/components/sections/StructureDiagram";

/**
 * Leader cards put the name over the portrait, so the grid reads as people
 * rather than as a table of roles.
 */
export default function CurrentTeamPanel() {
  return (
    <>
      <Section>
        <SectionHead
          label={team.currentLabel}
          title={team.currentTitle}
          note="The six students leading ShARE IIT Bombay this year."
        />

        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4">
          {leaders.map((leader, i) => (
            <Reveal key={leader.name} delay={(i % 3) * 100}>
              <article className="group relative overflow-hidden glass rounded-2xl">
                {/* portrait frame */}
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: "4 / 5" }}
                >
                  <span className="hatch absolute inset-0" />
                  

                  {/* initials stand in for the portrait */}
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="font-display text-5xl text-lime/25 transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110 group-hover:text-lime/40 md:text-6xl">
                      {initials(leader.name)}
                    </span>
                  </span>

                  <span className="mono-label absolute right-3 top-3 rounded-full border border-edge bg-ink/70 px-2 py-1 text-[0.55rem] text-sage-2">
                    portrait
                  </span>

                  {/* the name sits over the photo */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/85 to-transparent p-4 pt-12">
                    <h3 className="display-sm text-cream transition-colors duration-400 group-hover:text-lime">
                      {leader.name}
                    </h3>
                    <p className="mt-1 text-[0.72rem] leading-snug text-sage">
                      {leader.role}
                    </p>
                  </div>

                  {/* LinkedIn reveals on hover */}
                  <a
                    href={leader.linkedin ?? "#"}
                    onClick={(e) => {
                      if (!leader.linkedin) e.preventDefault();
                    }}
                    aria-label={`${leader.name} on LinkedIn`}
                    className="absolute left-3 top-3 grid h-9 w-9 translate-y-[-0.5rem] place-items-center rounded-full border border-edge bg-ink/80 text-sage opacity-0 backdrop-blur transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0 group-hover:opacity-100 hover:border-lime hover:text-lime"
                  >
                    <Icon name="arrowUpRight" className="h-3.5 w-3.5" strokeWidth={2} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section divide glow="soft">
        <SectionHead
          label={team.structureLabel}
          title={team.structureTitle}
          note={team.structureNote}
        />
        <div className="mt-14">
          <StructureDiagram />
        </div>
      </Section>
    </>
  );
}
