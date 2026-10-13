export interface Division {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  focusAreas: string[];
  keyDeliverables: string[];
  teamLead: string;
}

export const divisions: Division[] = [
  {
    id: "div-1",
    name: "Lorem Division One: Fundamental Research",
    shortDesc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.",
    fullDesc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    focusAreas: [
      "Lorem Focus Area A: Fundamental Modeling",
      "Lorem Focus Area B: Industry Landscape Reports",
      "Lorem Focus Area C: Valuation & Equity Research"
    ],
    keyDeliverables: [
      "Quarterly Sector Coverage Reports",
      "Annual Research Symposium Publications",
      "Deep-dive Initiation Notes"
    ],
    teamLead: "Lorem Research Lead"
  },
  {
    id: "div-2",
    name: "Lorem Division Two: Quantitative & Algorithmic",
    shortDesc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.",
    fullDesc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    focusAreas: [
      "Lorem Focus Area A: Statistical Arbitrage",
      "Lorem Focus Area B: Machine Learning Strategies",
      "Lorem Focus Area C: Backtesting & Execution Systems"
    ],
    keyDeliverables: [
      "Algorithmic Trading Strategies",
      "Statistical Risk Models",
      "Open Source Research Codebases"
    ],
    teamLead: "Lorem Quant Lead"
  },
  {
    id: "div-3",
    name: "Lorem Division Three: Innovation & Venture",
    shortDesc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
    fullDesc: "Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis. Sed convallis tristique sem.",
    focusAreas: [
      "Lorem Focus Area A: Early-Stage Venture Sizing",
      "Lorem Focus Area B: Market Disruption Thesis",
      "Lorem Focus Area C: Founder Mentorship & Pitch Decks"
    ],
    keyDeliverables: [
      "Venture Landscape Briefs",
      "Demo Day Evaluations",
      "Startup Pitch Booklets"
    ],
    teamLead: "Lorem Venture Lead"
  }
];
