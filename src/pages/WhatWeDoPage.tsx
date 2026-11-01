import type { ComponentType } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { whatWeDo } from "@/data/copy";
import PageHeader from "@/components/layout/PageHeader";
import { TabRail } from "@/components/ui/Section";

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
      <PageHeader label={whatWeDo.label} title={whatWeDo.title} />

      {/* tab rail sits just under the header and sticks while you read */}
      <div className="sticky top-16 z-30 py-3 md:top-20">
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
    </div>
  );
}
