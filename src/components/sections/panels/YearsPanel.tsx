import { team } from "@/data/copy";
import { teamYears } from "@/data/team";
import { teamYearPhotos } from "@/data/images";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";

/** Tab 2 as the content doc lists it: one captioned photo per team, newest first. */
export default function YearsPanel() {
  return (
    <Section>
      <SectionHead title={team.yearsTitle} />

      <div className="mt-12 space-y-14">
        {teamYears.map((year) => (
          <Reveal key={year}>
            <figure className="group">
              <Figure img={teamYearPhotos[year]} rounded="rounded-2xl" />
              <figcaption className="mt-5 font-display text-2xl font-bold text-cream md:text-3xl">
                ShARE Team {year}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
