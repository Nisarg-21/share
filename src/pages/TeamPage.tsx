import type { ComponentType } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { team } from "@/data/copy";
import PageHeader from "@/components/layout/PageHeader";
import { TabRail } from "@/components/ui/Section";
import ClosingBanner from "@/components/sections/ClosingBanner";

import CurrentTeamPanel from "@/components/sections/panels/CurrentTeamPanel";
import YearsPanel from "@/components/sections/panels/YearsPanel";
import AlumniPanel from "@/components/sections/panels/AlumniPanel";

const TABS = [
  { key: "current", label: "Current Team" },
  { key: "through-the-years", label: "Through the Years" },
  { key: "alumni", label: "Alumni" },
];

const PANELS: Record<string, ComponentType> = {
  current: CurrentTeamPanel,
  "through-the-years": YearsPanel,
  alumni: AlumniPanel,
};

export default function TeamPage() {
  const { tab } = useParams();
  const navigate = useNavigate();
  const active = tab && PANELS[tab] ? tab : "current";
  const Panel = PANELS[active];

  return (
    <div className="page-enter">
      <PageHeader
        label={team.label}
        title={["The people of", "ShARE IIT Bombay"]}
        standfirst={team.standfirst}
      />

      <div className="sticky top-[4rem] z-30 py-3">
        <div className="container-x">
          <TabRail
            tabs={TABS}
            value={active}
            onChange={(key) => navigate(`/team/${key}`)}
          />
        </div>
      </div>

      <div key={active} className="page-enter">
        <Panel />
      </div>

      <ClosingBanner
        title="There is room for twenty-four more"
        note="Junior members are recruited once a year. The next cycle is coming up."
        primary={{ label: "Join ShARE", to: "/join" }}
        secondary={{ label: "Read the stories", to: "/stories" }}
      />
    </div>
  );
}
