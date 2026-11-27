/**
 * Chapter-level facts, navigation and the numbers that appear in the
 * stat strips. Everything here is copy — no layout decisions.
 */

export const site = {
  name: "ShARE",
  chapter: "IIT Bombay",
  tagline: "Do Well. Do Good.",
  since: 2011,
  kicker: "ShARE IIT Bombay · since 2011",
  email: "president.share.iitb@gmail.com",
  programme: "Do Well Do Good (DWDG) Future Leaders Programme",
  /** Presidents' numbers, shown in the footer and on Contact. */
  phones: [
    { name: "Mridul Gopalia", number: "+91 9079725995" },
    { name: "Shreyas Kamble", number: "+91 8591126693" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/share-iit-bombay/" },
    { label: "Instagram", href: "https://www.instagram.com/share.iitb/" },
    { label: "Facebook", href: "https://www.facebook.com/ShAREIITBombay/" },
  ],
} as const;

export type NavChild = { label: string; note: string; to: string };
export type NavItem = { label: string; to: string; children?: NavChild[] };

/** Order follows the content doc's header list; the tabs match the pages. */
export const nav: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  {
    label: "What We Do",
    to: "/what-we-do",
    children: [
      { label: "Projects", note: "Consulting for startups and NGOs", to: "/what-we-do/projects" },
      { label: "Events", note: "Sessions, competitions, World Seminar", to: "/what-we-do/events" },
      { label: "Networking", note: "ShARE chapters across India and the world", to: "/what-we-do/networking" },
      { label: "Weekly Sessions", note: "Expertise Network meets", to: "/what-we-do/weekly-sessions" },
    ],
  },
  {
    label: "Team & Alumni",
    to: "/team",
    children: [
      { label: "Current Leadership", note: "The 2026–27 team", to: "/team#leadership" },
      { label: "Legacy Timeline", note: "Every year since 2011", to: "/team#timeline" },
      { label: "Alumni", note: "The people who shaped ShARE", to: "/team#alumni" },
      { label: "Global Leadership", note: "From IIT Bombay to ShARE Global", to: "/team#global" },
      { label: "Team Memories", note: "Group photos through the years", to: "/team#memories" },
    ],
  },
];

/** The global numbers, shown on Home and About. */
export const heroStats = [
  { value: 2500, display: "2,500+", label: "Students globally" },
  { value: 130, display: "130+", label: "Top universities" },
  { value: 3000, display: "3,000+", label: "Alumni" },
  { value: 50, display: "50+", label: "Countries" },
];

export const globalStats = heroStats;

/**
 * Weekly Sessions numbers strip, 2026-27 as of October. The number of
 * inter-EN competitions changes every year, so it is deliberately not here.
 */
export const weeklyStats = [
  { value: 30, display: "30", label: "Junior Members" },
  { value: 6, display: "6", label: "Expertise Networks" },
];
