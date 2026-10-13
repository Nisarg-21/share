export interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  type: "pdf" | "video" | "link" | "submission";
  link: string;
  tags?: string[];
  date?: string;
  author?: string;
}

export const resources: Resource[] = [
  {
    id: "res-1",
    title: "Lorem Comprehensive Starter Guide",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    category: "Guides",
    type: "pdf",
    link: "#",
    tags: ["Beginner", "Handbook", "Guide"],
    date: "2025-09-01"
  },
  {
    id: "res-2",
    title: "Lorem Workshop Series Recording & Slides",
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    category: "Workshops",
    type: "video",
    link: "#",
    tags: ["Workshop", "Video", "Session"],
    date: "2025-08-15"
  },
  {
    id: "res-3",
    title: "Lorem Project Framework & Template",
    description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    category: "Templates",
    type: "link",
    link: "#",
    tags: ["Template", "Project", "Framework"],
    date: "2025-07-20"
  },
  {
    id: "res-4",
    title: "Lorem Annual Research Compilation",
    description: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    category: "Research",
    type: "pdf",
    link: "#",
    tags: ["Report", "Annual", "Research"],
    date: "2025-06-10"
  },
  {
    id: "res-5",
    title: "Lorem Winning Competition Submissions",
    description: "Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.",
    category: "Case Studies",
    type: "submission",
    link: "#",
    tags: ["Archive", "Submissions", "Examples"],
    date: "2025-05-04"
  },
  {
    id: "res-6",
    title: "Lorem Curated Tooling & Resource Links",
    description: "Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam.",
    category: "Tools",
    type: "link",
    link: "#",
    tags: ["Tools", "Curated", "Web"],
    date: "2025-04-12"
  }
];

export interface RoadmapTrack {
  id: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  steps: {
    title: string;
    description: string;
    resourcesCount: number;
  }[];
}

export const roadmapTracks: RoadmapTrack[] = [
  {
    id: "track-1",
    title: "Lorem Track 1: Foundations",
    level: "Beginner",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.",
    steps: [
      { title: "Lorem Step 1.1: Core Concepts", description: "Lorem ipsum dolor sit amet basics", resourcesCount: 3 },
      { title: "Lorem Step 1.2: Fundamental Tools", description: "Consectetur adipiscing elit tools setup", resourcesCount: 2 },
      { title: "Lorem Step 1.3: Introductory Case", description: "Sed do eiusmod tempor hands-on practice", resourcesCount: 4 }
    ]
  },
  {
    id: "track-2",
    title: "Lorem Track 2: Intermediate Applications",
    level: "Intermediate",
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    steps: [
      { title: "Lorem Step 2.1: Analytical Methods", description: "Duis aute irure dolor in reprehenderit", resourcesCount: 3 },
      { title: "Lorem Step 2.2: Applied Project Work", description: "Excepteur sint occaecat cupidatat", resourcesCount: 5 }
    ]
  },
  {
    id: "track-3",
    title: "Lorem Track 3: Advanced Mastery",
    level: "Advanced",
    description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
    steps: [
      { title: "Lorem Step 3.1: Specialised Research", description: "Curabitur sodales ligula in libero", resourcesCount: 4 },
      { title: "Lorem Step 3.2: Flagship Challenge", description: "Morbi in sem quis dui placerat ornare", resourcesCount: 2 }
    ]
  }
];
