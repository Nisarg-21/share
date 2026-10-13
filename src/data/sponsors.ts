export interface Sponsor {
  id: string;
  name: string;
  tier: "title" | "platinum" | "gold" | "silver" | "community";
  logoText: string;
  logoImage?: string;
  website: string;
  description?: string;
}

export const sponsors: Sponsor[] = [
  {
    id: "sp-1",
    name: "Lorem Title Sponsor Corp",
    tier: "title",
    logoText: "LOREM CORP",
    website: "https://example.com",
    description: "Lorem ipsum dolor sit amet title partner supporting innovation and student growth."
  },
  {
    id: "sp-2",
    name: "Lorem Global Capital",
    tier: "platinum",
    logoText: "LOREM CAPITAL",
    website: "https://example.com",
    description: "Consectetur adipiscing elit platinum sponsor."
  },
  {
    id: "sp-3",
    name: "Lorem Tech Ventures",
    tier: "platinum",
    logoText: "TECH VENTURES",
    website: "https://example.com",
    description: "Sed do eiusmod tempor incididunt ut labore."
  },
  {
    id: "sp-4",
    name: "Lorem Analytics Labs",
    tier: "gold",
    logoText: "ANALYTICS LABS",
    website: "https://example.com",
    description: "Ut enim ad minim veniam analytics partner."
  },
  {
    id: "sp-5",
    name: "Lorem Digital Group",
    tier: "gold",
    logoText: "DIGITAL GROUP",
    website: "https://example.com",
    description: "Duis aute irure dolor in reprehenderit."
  },
  {
    id: "sp-6",
    name: "Lorem Future Partners",
    tier: "silver",
    logoText: "FUTURE PARTNERS",
    website: "https://example.com",
    description: "Excepteur sint occaecat cupidatat non proident."
  },
  {
    id: "sp-7",
    name: "Lorem Media Network",
    tier: "community",
    logoText: "MEDIA NETWORK",
    website: "https://example.com",
    description: "Curabitur sodales ligula community partner."
  }
];

export interface SponsorshipTierBenefit {
  tierName: string;
  badge: string;
  perks: string[];
}

export const sponsorshipPerks: SponsorshipTierBenefit[] = [
  {
    tierName: "Title Partner",
    badge: "Tier 1",
    perks: [
      "Lorem naming rights for flagship annual competition",
      "Prominent logo on all digital banners, posters and merchandise",
      "Keynote address at major symposiums and ceremonies",
      "Direct CV access and pre-placement recruitment slot",
      "Dedicated custom social media & newsletter spotlight campaign"
    ]
  },
  {
    tierName: "Platinum Partner",
    badge: "Tier 2",
    perks: [
      "Exclusive co-branding on targeted track or competition round",
      "Logo on official website and event banners",
      "Host dedicated technical workshop or masterclass",
      "Resume book access of shortlisted finalists",
      "Social media promotions across club channels"
    ]
  },
  {
    tierName: "Gold Partner",
    badge: "Tier 3",
    perks: [
      "Logo inclusion on website and digital communications",
      "Branded problem statement or project sponsorship",
      "Networking dinner invitation with club leadership",
      "Event day promotional booth / virtual booth"
    ]
  }
];
