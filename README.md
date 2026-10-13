# Club Website Template & Starter Kit

A production-ready, modular, and unstyled frontend starter kit designed for student clubs, technical teams, and university societies. Built with **React 19, Vite, TypeScript, and Tailwind CSS**, this template provides a standardized architectural baseline that allows any organization to rapidly build, brand, and deploy a modern web presence.

---

## Tech Stack

| Layer | Technology | Description |
|---|---|---|
| **Framework** | [React 19](https://react.dev/) | Modern UI library with functional components & hooks |
| **Tooling & Bundler** | [Vite 6](https://vite.dev/) | Sub-millisecond HMR and optimized production builds |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) | End-to-end type safety and structured data interfaces |
| **Routing** | [React Router DOM v6](https://reactrouter.com/) | Client-side routing with automatic route scroll restoration |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling powered by `@tailwindcss/vite` |
| **Icons** | [Lucide React](https://lucide.dev/) | Lightweight, consistent iconography |

---

## Included Pages & Modules

- **Home (`/`)**: High-impact hero section, live metrics counter, organization overview, 6-pillar focus areas grid, featured initiatives, partner directory, latest publications, and call-to-action banner.
- **About (`/about`)**: Organization background, mission & vision statements, core activities bento grid, and historical milestones timeline.
- **Events & Competitions (`/competitions` & `/competitions/:slug`)**: Filterable events catalog (Open Now, Upcoming, Past), featured event spotlight, and detailed dynamic event pages complete with stage timelines, rules, eligibility, FAQs, and registration CTAs.
- **Team Directory (`/team`)**: Categorized team roster with interactive tabs for Executive Leadership, Core Team, and Coordinators with contact links.
- **Specialized Divisions (`/investment-team` / Divisions)**: Dedicated module for research wings, project divisions, focus areas, key deliverables, and downloadable whitepapers.
- **Resource Repository (`/resources`)**: Searchable, category-filtered hub for guides, toolkits, templates, and structured learning pathways.
- **Blog & Publications (`/blogs` & `/blogs/:slug`)**: Tag-filtered editorial articles with estimated reading times, author biographies, and related post suggestions.
- **Announcements & Notice Board (`/announcements`)**: Timestamped bulletin board with category pills and priority flags.
- **Partners & Sponsors (`/sponsors`)**: Tiered sponsor showcase, value proposition highlights, tier comparison matrix, and an interactive partnership inquiry form.

---

## Project Structure

```text
ClubWebsiteTemplate/
├── public/
│   └── images/
│       └── memes/              # Placeholder background imagery
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx      # Responsive header with mobile drawer
│   │   │   └── Footer.tsx      # Multi-column footer with social links
│   │   └── ScrollToTop.tsx     # Route-change scroll reset utility
│   ├── data/
│   │   ├── clubConfig.ts       # Global organization metadata & configuration
│   │   ├── events.ts           # Events & competitions dataset & interfaces
│   │   ├── blogs.ts            # Blog articles dataset & interfaces
│   │   ├── team.ts             # Team members dataset & role categorization
│   │   ├── resources.ts        # Resource repository items & learning roadmaps
│   │   ├── announcements.ts    # Notice board items dataset
│   │   ├── sponsors.ts         # Sponsors tiers & perk comparisons
│   │   └── divisions.ts        # Specialized divisions & project initiatives
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── TeamPage.tsx
│   │   ├── CompetitionsPage.tsx
│   │   ├── CompetitionDetailPage.tsx
│   │   ├── BlogsPage.tsx
│   │   ├── BlogDetailPage.tsx
│   │   ├── ResourcesPage.tsx
│   │   ├── AnnouncementsPage.tsx
│   │   ├── SponsorsPage.tsx
│   │   └── InvestmentTeamPage.tsx
│   ├── lib/
│   │   └── utils.ts            # Class merging utility (clsx + tailwind-merge)
│   ├── App.tsx                 # Route declarations & root layout
│   ├── main.tsx                # Application bootstrap
│   └── index.css               # Design tokens, wireframe utilities & Tailwind imports
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (version 18.0.0 or later) and `npm` installed.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ugac-iitb/ClubWebsiteTemplate.git
   cd ClubWebsiteTemplate
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Customization Guide

### 1. General Organization Configuration
Update [`src/data/clubConfig.ts`](file:///c:/Users/naiks/OneDrive/Desktop/FinClub%20website/Skeleton/src/data/clubConfig.ts) to define your organization's core details:
```typescript
export const clubConfig = {
  name: "Robotics Club",
  shortName: "Robotics Club",
  acronym: "RC",
  institution: "IIT Bombay",
  tagline: "Building the next generation of autonomous systems.",
  description: "Official student robotics society...",
  email: "contact@roboticsclub.org",
  socials: {
    instagram: "https://instagram.com/...",
    linkedin: "https://linkedin.com/company/...",
    github: "https://github.com/...",
  },
  stats: [
    { value: "20+", label: "Projects Completed" },
    { value: "1,500+", label: "Active Members" },
  ],
  memes: {
    heroBg: "/images/your-hero-bg.jpg",
    // ...
  },
};
```

### 2. Updating Content & Datasets
Modify the strongly-typed files in `src/data/`:
- **`events.ts`**: Add or edit workshops, hackathons, and competitions.
- **`team.ts`**: Update current council members, conveners, and faculty advisors.
- **`blogs.ts`**: Publish new articles, guides, and technical tutorials.
- **`resources.ts`**: Curate learning roadmaps, cheatsheets, and repository links.
- **`sponsors.ts`**: Manage corporate partners, sponsor tiers, and benefit matrices.
- **`divisions.ts`**: Detail special interest groups (SIGs), research labs, or project teams.

### 3. Branding & Styling
Customize the color palette and typography in [`src/index.css`](file:///c:/Users/naiks/OneDrive/Desktop/FinClub%20website/Skeleton/src/index.css):
- Update CSS variables (`--background`, `--foreground`, `--card-bg`, `--card-border`) to match your club's brand identity.
- Apply custom fonts via Google Fonts or standard system font stacks.

### 4. Background Imagery & Assets
Place your organization's event photos and banners in `public/images/` and update references in `src/data/clubConfig.ts` or page components.

---

## Available Scripts

- `npm run dev`: Starts the Vite development server with Hot Module Replacement.
- `npm run build`: Runs TypeScript type checks (`tsc`) and generates an optimized production bundle in `dist/`.
- `npm run preview`: Locally previews the production build from `dist/`.

---

## Deployment

The template produces a static Single Page Application (SPA) in `dist/` upon running `npm run build`. It can be deployed to any modern static hosting service:

- **Vercel / Netlify / Cloudflare Pages**: Connect the GitHub repository; the build command is `npm run build` and the output directory is `dist`.
- **GitHub Pages**: Configure GitHub Actions to build and deploy the `dist/` directory on push to `main`. Ensure SPA fallback routing is configured (`index.html` as 404 handler).

---

## License

This project is open-source and available under the [MIT License](LICENSE).
