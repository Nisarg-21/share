/** Start-up and NGO work: featured case studies, the full client list, quotes. */

import { asset } from "@/lib/asset";

export type CaseStudy = {
  slug: string;
  client: string;
  sector: string;
  challenge: string;
  did: string;
  outcome: string | null;
};

export const cases: CaseStudy[] = [
  {
    slug: "living-things",
    client: "Living Things",
    sector: "Climate tech · IoT and AI",
    challenge:
      "Find the sectors and customers most likely to adopt an IoT-AI product that cuts air-conditioner energy use.",
    did: "Built a business development strategy, identified target sectors and approached prospects directly.",
    outcome:
      "Proof of Concept agreements signed with target customers, in the client’s own words.",
  },
  {
    slug: "falhari",
    client: "Falhari",
    sector: "Food & beverage",
    challenge:
      "Position Falhari as a healthy, fasting-friendly brand and improve repeat purchase.",
    did: "Developed the go-to-market strategy and optimized pricing, menu and distribution for better unit economics.",
    outcome: null,
  },
  {
    slug: "pace-robotics",
    client: "Pace Robotics",
    sector: "Construction tech",
    challenge: "Take construction robots to market as a service.",
    did: "Go-to-market and pricing strategy, plus proposals for multiple business models.",
    outcome: null,
  },
];

export type Project = {
  client: string;
  /** Path under public/ — when absent the card shows the client name as a wordmark. */
  logo?: string;
  url?: string;
  body: string;
};

/** Every start-up and NGO the chapter has worked with, newest first. */
export const projects: Project[] = [
  {
    client: "DigiGrain",
    logo: asset("images/clients/digigrain.jpg"),
    body: "Conducted an 8-week strategic consulting engagement for DigiGrain, performing a comprehensive current-state and macro analysis to reposition the company from a high-touch, relationship-dependent financing intermediary into a scalable, tech-driven decision support and behavioral data platform centered around its proprietary DigiScore architecture.",
  },
  {
    client: "Incrivelsoft",
    logo: asset("images/clients/incrivelsoft.png"),
    body: "Formulated a comprehensive growth strategy for Incrivelsoft's TummyTales platform, encompassing market opportunity mapping, unit economics modeling, dual-track AI product positioning, hospital and insurer GTM distribution frameworks, and government grant landscape analysis.",
  },
  {
    client: "Astrovibes (formerly Astrojini)",
    logo: asset("images/clients/astrovibes.png"),
    body: "Provided Astrovibes with a comprehensive 5-Tier Loyalty System—rewarding user engagement, driving repeat consultations through Karma Points, and building a two-sided viral loop with referral rewards.",
  },
  {
    client: "Zealopia",
    logo: asset("images/clients/zealopia.png"),
    body: "Provided Zealopia with student-led execution teams to drive user acquisition, design growth funnels, build corporate and campus partnerships (including MoU discussions and integration with IIT Bombay resources like hostels and student mentors), and structure marketing campaigns targeting specific user personas.",
  },
  {
    client: "Apli.ai",
    logo: asset("images/clients/apli-ai.webp"),
    url: "https://apli.ai/",
    body: "Market Sizing and Competitor Analysis for an IIT Bombay human resources start-up.",
  },
  {
    client: "Falhari",
    logo: asset("images/clients/falhari.webp"),
    body: "Developed a go-to-market strategy to position Falhari as a healthy, fasting-friendly brand. Optimized pricing, menu, and distribution to improve repeat consumption and unit economics.",
  },
  {
    client: "Life Bound Technologies Pvt Ltd",
    logo: asset("images/clients/life-bound.webp"),
    body: "Developed a growth strategy for healthcare solutions focusing on accessibility and impact. Mapped stakeholders and designed partnerships to scale adoption.",
  },
  {
    client: "SustLabs",
    logo: asset("images/clients/sustlabs.webp"),
    body: "Built a sustainability-driven business model with key ESG metrics. Developed partnerships and revenue streams aligned with circular economy goals.",
  },
  {
    client: "Pace Robotics",
    logo: asset("images/clients/pace-robotics.webp"),
    url: "https://www.pacerobotics.net/",
    body: "Go-to-market strategy, pricing strategy, and proposals of multiple business models for a start-up providing construction robots as a service.",
  },
  {
    client: "FitFire",
    logo: asset("images/clients/fitfire.webp"),
    body: "Modelled an ESG Rating System to facilitate sustainable investing for a sustainability consultancy firm.",
  },
  {
    client: "ProMeat",
    logo: asset("images/clients/promeat.webp"),
    body: "Designed a roadmap to scale plant-based protein adoption through segmentation and product-market fit. Identified partnerships, pricing, and branding levers to accelerate market penetration.",
  },
  {
    client: "Ayati Devices",
    logo: asset("images/clients/ayati-devices.webp"),
    body: "Created a commercialization strategy for life-saving medical devices in emerging markets. Identified regulatory pathways and optimized pricing for affordability and margins.",
  },
  {
    client: "TerraSustain",
    logo: asset("images/clients/terrasustain.webp"),
    url: "https://www.linkedin.com/company/terrasustain2021/",
    body: "Formulated a growth strategy using benchmarking and competitor analysis. Proposed scalable initiatives to strengthen market presence and revenue.",
  },
  {
    client: "Mahika Mishra Foundation",
    logo: asset("images/clients/mahika-mishra-foundation.webp"),
    body: "Developed fund-raising strategies and pitch-deck for a Mumbai based non-profit organization.",
  },
  {
    client: "Sense Qube",
    logo: asset("images/clients/sense-qube.webp"),
    body: "Developed fund-raising strategies and pitch-deck for a Mumbai based non-profit organization.",
  },
  {
    client: "Acuradyne Systems",
    logo: asset("images/clients/acuradyne.webp"),
    body: "Built a market entry strategy targeting high-growth industrial segments. Analyzed competition and recommended efficiencies to improve scalability and client acquisition.",
  },
  {
    client: "KIDiAREE",
    logo: asset("images/clients/kidiaree.webp"),
    body: "Designed a user acquisition strategy emphasizing trust and safety. Recommended branding and product enhancements to improve retention and adoption.",
  },
  {
    client: "Whizlabs",
    logo: asset("images/clients/whizlabs.webp"),
    body: "Optimized product and pricing strategy for certification programs. Recommended bundling, partnerships, and marketing to improve acquisition and retention.",
  },
  {
    client: "Living Things",
    logo: asset("images/clients/living-things.webp"),
    url: "https://www.livingthings.in/",
    body: "Business development strategy and identification of sectors with potential customers for a start-up using IoT-AI-based solutions to save energy usage for air conditioners.",
  },
];

export const clientQuotes = [
  {
    name: "Srinivas Pai",
    photo: asset("images/clients/srinivas-pai.webp"),
    role: "Co-Founder",
    quote:
      "We had engaged ShARE IITB students for a GTM and Pricing strategy project. The students were passionate and highly committed to the project. They did thorough research, spoke to customers, and made sure they understood the problem and customer pain points very well before starting to work on recommendations. Their insights have helped us understand the customer and market better and will serve us well as we are preparing to take our product to market. We would be happy to collaborate with ShARE IITB again in the future whenever an opportunity arises.",
  },
  {
    name: "Salil Rana",
    photo: asset("images/clients/salil-rana.webp"),
    role: "CMO & Co-Founder, Living Things",
    quote:
      "ShARE IIT Bombay is a team custom-made for what a startup needs. They like challenges and they prefer going hands-on and all out on projects. Living Things saw them understanding the product and requirements well, approaching prospects, scoring Proof of Concept agreements from Target Customers, and overall being an enthusiastically proactive and professional team.",
  },
];

/** A published Strategic Presentation, linked from Projects and Stories. */
export const strategicPresentation = {
  kind: "Strategic Presentation",
  title: "Carbon Capture and Storage: a lever for net zero",
  summary:
    "A data-driven deep dive into Carbon Capture and Storage (CCS) as a critical lever for achieving global net-zero targets. The presentation combines market insights, technological analysis, and strategic recommendations, showcasing a structured consulting approach to solving real-world climate challenges. It further explores the economic viability and scalability of CCS, identifying key cost drivers, policy enablers, and innovation pathways.",
  long: [
    "A data-driven deep dive into Carbon Capture and Storage (CCS) as a critical lever for achieving global net-zero targets. The presentation combines market insights, technological analysis, and strategic recommendations, showcasing a structured consulting approach to solving real-world climate challenges.",
    "It further explores the economic viability and scalability of CCS, identifying key cost drivers, policy enablers, and innovation pathways. By focusing on hard-to-abate sectors and emerging global trends, the presentation outlines actionable strategies to accelerate large-scale deployment and drive meaningful climate impact.",
  ],
  pdf: "https://www.shareiitb.org/_files/ugd/4fbebc_1b12a3b5791143fa878a3edf675f0dce.pdf",
};
