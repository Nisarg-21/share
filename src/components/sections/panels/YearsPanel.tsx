import { useState } from "react";
import { team } from "@/data/copy";
import { teamYears } from "@/data/team";
import { teamYearPhotos } from "@/data/images";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";
import Chips from "@/components/ui/Chips";

export default function YearsPanel() {
  const [year, setYear] = useState(teamYears[0]);

  return (
    <Section>
      <SectionHead
        label={team.yearsLabel}
        title={team.yearsTitle}
        note={team.yearsNote}
        aside={
          <Chips
            options={teamYears}
            value={year}
            onChange={setYear}
            ariaLabel="Choose a team year"
          />
        }
      />

      <Reveal delay={120} className="mt-14 block">
        {/* keyed so the frame fades in on each year change */}
        <div key={year} className="group anim-scale-in">
          <Figure img={teamYearPhotos[year]} rounded="rounded-3xl" />
        </div>

        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
          <p className="display-sm text-cream">Team photoshoot {year}</p>
          <p className="mono-label text-sage-2">{year}</p>
        </div>
      </Reveal>
    </Section>
  );
}
