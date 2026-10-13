export interface ClubConfig {
  name: string;
  shortName: string;
  acronym: string;
  institution: string;
  tagline: string;
  description: string;
  email: string;
  socials: {
    instagram: string;
    linkedin: string;
    twitter?: string;
    github?: string;
    youtube?: string;
  };
  stats: {
    label: string;
    value: string;
  }[];
  memes: {
    heroBg: string;
    aboutBg: string;
    eventsBg: string;
    teamBg: string;
    blogsBg: string;
    sponsorsBg: string;
    ctaBg: string;
  };
}

export const clubConfig: ClubConfig = {
  name: "Lorem Club Name",
  shortName: "Lorem Club",
  acronym: "LCN",
  institution: "Lorem University / Institute",
  tagline: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod.",
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  email: "contact@loremclub.org",
  socials: {
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
    github: "https://github.com",
    youtube: "https://youtube.com",
  },
  stats: [
    { value: "15+", label: "Lorem Events" },
    { value: "2,500+", label: "Lorem Attendees" },
    { value: "40+", label: "Lorem Projects" },
    { value: "12+", label: "Lorem Partners" },
  ],
  memes: {
    heroBg: "/images/memes/chill-guy.jpg",
    aboutBg: "/images/memes/mewing-cat.jpg",
    eventsBg: "/images/memes/pedro-raccoon.jpg",
    teamBg: "/images/memes/gigachad.jpg",
    blogsBg: "/images/memes/chill-guy.jpg",
    sponsorsBg: "/images/memes/gigachad.jpg",
    ctaBg: "/images/memes/pedro-raccoon.jpg",
  },
};
