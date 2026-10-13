export interface Announcement {
  id: string;
  title: string;
  category: "competition" | "event" | "resource" | "general";
  date: string;
  content: string;
  image?: string;
  link?: string;
  important?: boolean;
}

export const announcements: Announcement[] = [
  {
    id: "ann-1",
    title: "Lorem Important Notice: Flagship Registrations Open",
    category: "competition",
    date: "2025-10-18",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    image: "/images/memes/chill-guy.jpg",
    link: "/competitions/lorem-flagship-competition-2025",
    important: true
  },
  {
    id: "ann-2",
    title: "Lorem General Update: Autumn Term Orientation",
    category: "event",
    date: "2025-10-10",
    content: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
    image: "/images/memes/mewing-cat.jpg",
    link: "/about"
  },
  {
    id: "ann-3",
    title: "Lorem Resource Release: New Learning Handbook Available",
    category: "resource",
    date: "2025-09-25",
    content: "Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor.",
    image: "/images/memes/pedro-raccoon.jpg",
    link: "/resources"
  },
  {
    id: "ann-4",
    title: "Lorem Induction Results & New Member Onboarding",
    category: "general",
    date: "2025-09-12",
    content: "Morbi in sem quis dui placerat ornare. Pellentesque odio nisi, euismod in, pharetra a, ultricies in, diam. Sed arcu. Cras consequat.",
    image: "/images/memes/gigachad.jpg",
    link: "/team"
  }
];
