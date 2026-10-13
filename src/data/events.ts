export interface EventTimelineItem {
  phase: string;
  date: string;
  description: string;
}

export interface EventFAQItem {
  question: string;
  answer: string;
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: "active" | "upcoming" | "past";
  date: string;
  venue: string;
  prizePool?: string;
  allowTeams: boolean;
  maxTeamSize: number;
  shortDesc: string;
  fullDesc: string[];
  timeline: EventTimelineItem[];
  rules: string[];
  eligibility: string[];
  faqs: EventFAQItem[];
  registrationUrl?: string;
  bannerImage: string;
}

export const eventsData: EventItem[] = [
  {
    id: "event-1",
    slug: "lorem-flagship-competition-2025",
    title: "Lorem Flagship Competition 2025",
    category: "Competition",
    status: "active",
    date: "November 2025",
    venue: "Lorem Auditorium / Online",
    prizePool: "Lorem 50,000",
    allowTeams: true,
    maxTeamSize: 4,
    shortDesc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.",
    fullDesc: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      "Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis. Sed convallis tristique sem."
    ],
    timeline: [
      { phase: "Lorem Phase 1: Registration", date: "Oct 15 - Nov 05, 2025", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
      { phase: "Lorem Phase 2: Preliminary Round", date: "Nov 08 - Nov 12, 2025", description: "Ut enim ad minim veniam, quis nostrud exercitation." },
      { phase: "Lorem Phase 3: Grand Finale", date: "Nov 20, 2025", description: "Duis aute irure dolor in reprehenderit in voluptate velit esse." },
    ],
    rules: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum."
    ],
    eligibility: [
      "Lorem ipsum dolor sit amet, all undergraduate & postgraduate students.",
      "Teams can consist of 1 to 4 members.",
      "Cross-institutional teams are permitted."
    ],
    faqs: [
      {
        question: "Lorem ipsum dolor sit amet?",
        answer: "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
      },
      {
        question: "Ut enim ad minim veniam quis nostrud?",
        answer: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
      }
    ],
    registrationUrl: "#",
    bannerImage: "/images/memes/chill-guy.jpg"
  },
  {
    id: "event-2",
    slug: "lorem-annual-hackathon-2025",
    title: "Lorem Annual Hackathon 2025",
    category: "Hackathon",
    status: "upcoming",
    date: "December 2025",
    venue: "Main Campus Hall",
    prizePool: "Lorem 100,000",
    allowTeams: true,
    maxTeamSize: 3,
    shortDesc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    fullDesc: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum vestibulum. Cras venenatis euismod malesuada.",
      "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Proin pharetra nonummy pede."
    ],
    timeline: [
      { phase: "Lorem Registration Opens", date: "Dec 01, 2025", description: "Lorem ipsum dolor sit amet." },
      { phase: "Lorem 36-Hour Hackathon", date: "Dec 15-17, 2025", description: "Consectetur adipiscing elit sed do eiusmod." },
      { phase: "Lorem Final Pitch & Awards", date: "Dec 17, 2025", description: "Ut enim ad minim veniam quis nostrud." },
    ],
    rules: [
      "Lorem ipsum rule number one regarding submissions and originality.",
      "Lorem ipsum rule number two regarding hardware and tool usage.",
      "Lorem ipsum rule number three regarding code repository submission."
    ],
    eligibility: [
      "Open to all enrolled students.",
      "Teams of 2 to 3 members."
    ],
    faqs: [
      {
        question: "Lorem ipsum dolor sit amet question?",
        answer: "Lorem ipsum answer explaining the requirement in detail."
      }
    ],
    registrationUrl: "#",
    bannerImage: "/images/memes/mewing-cat.jpg"
  },
  {
    id: "event-3",
    slug: "lorem-winter-workshop-series",
    title: "Lorem Winter Workshop Series",
    category: "Workshop",
    status: "upcoming",
    date: "January 2026",
    venue: "Online / Hybrid",
    prizePool: "Certificate & Goodies",
    allowTeams: false,
    maxTeamSize: 1,
    shortDesc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    fullDesc: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
    ],
    timeline: [
      { phase: "Session 1", date: "Jan 10, 2026", description: "Lorem ipsum intro session" },
      { phase: "Session 2", date: "Jan 17, 2026", description: "Lorem ipsum advanced session" }
    ],
    rules: [
      "Lorem attendance requirement rule.",
      "Lorem assignment completion requirement."
    ],
    eligibility: ["Open to all members and students."],
    faqs: [
      { question: "Is prior experience required?", answer: "Lorem ipsum dolor sit amet, no prerequisites required." }
    ],
    registrationUrl: "#",
    bannerImage: "/images/memes/pedro-raccoon.jpg"
  },
  {
    id: "event-4",
    slug: "lorem-case-challenge-2024",
    title: "Lorem Case Challenge 2024",
    category: "Case Study",
    status: "past",
    date: "March 2024",
    venue: "Main Auditorium",
    prizePool: "Lorem 30,000",
    allowTeams: true,
    maxTeamSize: 3,
    shortDesc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras elementum ultrices diam. Maecenas ligula massa.",
    fullDesc: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi.",
      "Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat."
    ],
    timeline: [
      { phase: "Round 1", date: "Mar 01, 2024", description: "Lorem case release" },
      { phase: "Finals", date: "Mar 15, 2024", description: "Lorem presentation round" }
    ],
    rules: ["Lorem case submission guidelines."],
    eligibility: ["Open to university students."],
    faqs: [{ question: "Lorem FAQ", answer: "Lorem FAQ answer." }],
    bannerImage: "/images/memes/gigachad.jpg"
  }
];

// Alias for compatibility if imported as competitions
export const competitions = eventsData;
