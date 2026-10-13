export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: "manager" | "convener" | "coordinator" | "advisor";
  subTeam?: string;
  email: string;
  phone?: string;
  linkedin: string;
  photo: string;
  bio?: string;
}

export const teamMembers: TeamMember[] = [
  // Leadership / Managers
  {
    id: "lead-1",
    name: "Lorem Manager One",
    role: "Overall Coordinator / Lead",
    category: "manager",
    subTeam: "Executive",
    email: "lead1@loremclub.org",
    phone: "+91 98765 43210",
    linkedin: "https://linkedin.com",
    photo: "/images/memes/chill-guy.jpg",
    bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore."
  },
  {
    id: "lead-2",
    name: "Lorem Manager Two",
    role: "Co-Coordinator / Operations Lead",
    category: "manager",
    subTeam: "Operations",
    email: "lead2@loremclub.org",
    phone: "+91 98765 43211",
    linkedin: "https://linkedin.com",
    photo: "/images/memes/mewing-cat.jpg",
    bio: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo."
  },

  // Core / Conveners
  {
    id: "core-1",
    name: "Lorem Convener One",
    role: "Events & Competitions Convener",
    category: "convener",
    subTeam: "Events",
    email: "convener1@loremclub.org",
    phone: "+91 98765 43212",
    linkedin: "https://linkedin.com",
    photo: "/images/memes/pedro-raccoon.jpg",
    bio: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat."
  },
  {
    id: "core-2",
    name: "Lorem Convener Two",
    role: "Projects & Research Convener",
    category: "convener",
    subTeam: "Projects",
    email: "convener2@loremclub.org",
    phone: "+91 98765 43213",
    linkedin: "https://linkedin.com",
    photo: "/images/memes/gigachad.jpg",
    bio: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."
  },
  {
    id: "core-3",
    name: "Lorem Convener Three",
    role: "Public Relations & Media Convener",
    category: "convener",
    subTeam: "Media",
    email: "convener3@loremclub.org",
    phone: "+91 98765 43214",
    linkedin: "https://linkedin.com",
    photo: "/images/memes/chill-guy.jpg",
    bio: "Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi."
  },
  {
    id: "core-4",
    name: "Lorem Convener Four",
    role: "Design & Technology Convener",
    category: "convener",
    subTeam: "Tech",
    email: "convener4@loremclub.org",
    phone: "+91 98765 43215",
    linkedin: "https://linkedin.com",
    photo: "/images/memes/mewing-cat.jpg",
    bio: "Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor."
  },
  {
    id: "core-5",
    name: "Lorem Convener Five",
    role: "Corporate Relations Convener",
    category: "convener",
    subTeam: "Corporate",
    email: "convener5@loremclub.org",
    phone: "+91 98765 43216",
    linkedin: "https://linkedin.com",
    photo: "/images/memes/pedro-raccoon.jpg",
    bio: "Morbi in sem quis dui placerat ornare. Pellentesque odio nisi, euismod in."
  },
  {
    id: "core-6",
    name: "Lorem Convener Six",
    role: "Alumni & Mentorship Convener",
    category: "convener",
    subTeam: "Alumni",
    email: "convener6@loremclub.org",
    phone: "+91 98765 43217",
    linkedin: "https://linkedin.com",
    photo: "/images/memes/gigachad.jpg",
    bio: "Donec porta diam eu massa. Quisque diam lorem, interdum vitae, dapibus ac."
  },

  // Coordinators / Executives
  {
    id: "coord-1",
    name: "Lorem Coordinator One",
    role: "Logistics Coordinator",
    category: "coordinator",
    subTeam: "Operations",
    email: "coord1@loremclub.org",
    linkedin: "https://linkedin.com",
    photo: "/images/memes/chill-guy.jpg"
  },
  {
    id: "coord-2",
    name: "Lorem Coordinator Two",
    role: "Web & Content Coordinator",
    category: "coordinator",
    subTeam: "Tech",
    email: "coord2@loremclub.org",
    linkedin: "https://linkedin.com",
    photo: "/images/memes/mewing-cat.jpg"
  },
  {
    id: "coord-3",
    name: "Lorem Coordinator Three",
    role: "Design Coordinator",
    category: "coordinator",
    subTeam: "Media",
    email: "coord3@loremclub.org",
    linkedin: "https://linkedin.com",
    photo: "/images/memes/pedro-raccoon.jpg"
  },
  {
    id: "coord-4",
    name: "Lorem Coordinator Four",
    role: "Sponsorship Coordinator",
    category: "coordinator",
    subTeam: "Corporate",
    email: "coord4@loremclub.org",
    linkedin: "https://linkedin.com",
    photo: "/images/memes/gigachad.jpg"
  }
];
