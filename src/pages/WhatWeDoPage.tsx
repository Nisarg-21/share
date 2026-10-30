import type { ComponentType } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { whatWeDo } from "@/data/copy";
import PageHeader from "@/components/layout/PageHeader";
import Section, { TabRail } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import ClosingBanner from "@/components/sections/ClosingBanner";

import ProjectsPanel from "@/components/sections/panels/ProjectsPanel";
import EventsPanel from "@/components/sections/panels/EventsPanel";
import NetworkingPanel from "@/components/sections/panels/NetworkingPanel";
import WeeklyPanel from "@/components/sections/panels/WeeklyPanel";

const TABS = [
  { key: "projects", label: "Projects" },
  { key: "events", label: "Events" },
  { key: "networking", label: "Networking" },
  { key: "weekly-sessions", label: "Weekly Sessions" },
];

const PANELS: Record<string, ComponentType> = {
  projects: ProjectsPanel,
  events: EventsPanel,
  networking: NetworkingPanel,
  "weekly-sessions": WeeklyPanel,
};

export default function WhatWeDoPage() {
  const { tab } = useParams();
  const navigate = useNavigate();
  const active = tab && PANELS[tab] ? tab : "projects";
  const Panel = PANELS[active];

  return (
    <div className="page-enter">
      <PageHeader
        label={whatWeDo.label}
        title={["Projects, events", "and people"]}
        standfirst={whatWeDo.standfirst}
      />

      {/* tab rail sits just under the header and sticks while you read */}
      <div className="sticky top-[4rem] z-30 py-3">
        <div className="container-x">
          <TabRail
            tabs={TABS}
            value={active}
            onChange={(key) => navigate(`/what-we-do/${key}`)}
          />
        </div>
      </div>

      {/* `key` remounts the panel so its reveals replay on every tab change */}
      <div key={active} className="page-enter">
        <Panel />
      </div>

      <Section divide inner="max-w-3xl">
        <Reveal>
          <p className="display-sm text-balance text-sage">
            {whatWeDo.footnote}
          </p>
        </Reveal>
      </Section>

      <ClosingBanner
        title="Work with us, or join us"
        note="Start-ups can bring a problem to our teams. Students can apply in the next recruitment cycle."
        primary={{ label: "Join ShARE", to: "/join" }}
        secondary={{ label: "Partner with us", to: "/contact?type=partner" }}
      />
    </div>
  );
}
