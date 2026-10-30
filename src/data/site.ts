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
  /**
   * TODO(ShARE): the concept file linked the social icons to "#", so these
   * three URLs are best guesses from the handle pattern. Check each one opens
   * the right page before launch — see CONTENT-TODO.md.
   */
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/share-iit-bombay/" },
    { label: "Instagram", href: "https://www.instagram.com/share.iitb/" },
    { label: "Facebook", href: "https://www.facebook.com/ShAREIITBombay/" },
  ],
} as const;

export type NavChild = { label: string; note: string; to: string };
export type NavItem = { label: string; to: string; children?: NavChild[] };

export const nav: NavItem[] = [
  { label: "About", to: "/about" },
  {
    label: "What We Do",
    to: "/what-we-do",
    children: [
      {
        label: "Projects",
        note: "Consulting for startups and NGOs",
        to: "/what-we-do/projects",
      },
      {
        label: "Events",
        note: "Sessions, games, World Seminar",
        to: "/what-we-do/events",
      },
      {
        label: "Networking",
        note: "ShARE chapters across India",
        to: "/what-we-do/networking",
      },
      {
        label: "Weekly Sessions",
        note: "Learning Units at work",
        to: "/what-we-do/weekly-sessions",
      },
    ],
  },
  {
    label: "Team & Alumni",
    to: "/team",
    children: [
      { label: "Current Team", note: "Leadership 2026-27", to: "/team/current" },
      { label: "Through the Years", note: "Team photoshoots", to: "/team/through-the-years" },
      { label: "Alumni", note: "Leaders since 2011", to: "/team/alumni" },
    ],
  },
  { label: "Stories", to: "/stories" },
];

/** Hero counter strip. `plain` numbers animate without thousands separators. */
export const heroStats = [
  { value: 2011, display: "2011", label: "Founded at IIT Bombay", plain: true },
  { value: 10000, display: "10,000+", label: "Students in the global network" },
  { value: 130, display: "130+", label: "Top universities" },
  { value: 50, display: "50+", label: "Countries" },
  { value: 24, display: "~24", label: "New IITB junior members a year" },
];

export const globalStats = [
  { value: 10000, display: "10,000+", label: "Students" },
  { value: 130, display: "130+", label: "Top universities" },
  { value: 50, display: "50+", label: "Countries" },
];

export const weeklyLoad = [
  { amount: "2-3 h", on: "on e-learning" },
  { amount: "4-5 h", on: "on assignments" },
  { amount: "2 h", on: "in local team meetings" },
];
