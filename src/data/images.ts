/**
 * Image manifest.
 *
 * Every photo on the site is declared here once. While `src` is `null` the
 * <Figure> component draws a hatched placeholder showing the caption, the
 * aspect ratio and the file path the photo is expected at.
 *
 * To drop real photos in:
 *   1. save the file at  public/images/<file>
 *   2. change `src: null`  ->  `src: asset("images/<file>")`
 *
 * Nothing else in the codebase needs to change.
 */

import { asset } from "@/lib/asset";

export type Figure = {
  /** `null` until the real photo is dropped in. */
  src: string | null;
  /** Alt text — written for screen readers, not as a caption. */
  alt: string;
  /** Shown inside the placeholder frame: what the photo should be. */
  note: string;
  /** CSS aspect-ratio. */
  ratio: string;
  /** Optional second line in the placeholder: size or sourcing hints. */
  meta?: string;
  /** Suggested path under public/. */
  file: string;
};

const f = (v: Figure): Figure => v;

/** A photo that has been supplied: `src` follows from `file`. */
const photo = (file: string, alt: string, ratio = "4 / 3", note = alt): Figure => ({
  src: asset(`images/${file}`),
  alt,
  note,
  ratio,
  file,
});

/** Decorative background behind each alumni year row, as on the current site. */
export const alumniRowBackground = asset("images/alumni/row-background.webp");

/**
 * Logos. Both have dark lettering, so each has a lightened copy for dark
 * backgrounds; <Logo> shows whichever suits the theme.
 */
export const brand = {
  share: asset("images/brand/share.png"),
  shareOnDark: asset("images/brand/share-on-dark.png"),
  ugac: asset("images/brand/ugac.png"),
  /** All white, for the dark theme. */
  ugacOnDark: asset("images/brand/ugac-white.png"),
};

export const img = {
  /* ---------------- home ---------------- */
  heroTeam: photo(
    "team/2025-26.jpg",
    "The ShARE IIT Bombay team photographed outside on campus",
    "3 / 2",
  ),
  whatIsShare: photo(
    "glimpses/glimpse-2.jpg",
    "The opening session of the ShARE 2026-27 year in a lecture hall",
  ),
  doProjects: photo("weekly/guesstimates-bmc.jpg", "Members presenting a Business Model Canvas", "16 / 9"),
  doEvents: photo("events/meet-the-leader.jpg", "Audience at the Meet the Leader session", "16 / 9"),
  doNetworking: photo("networking/igd-2nd-edition.webp", "Members of three ShARE chapters at an inter-chapter group discussion", "16 / 9"),
  doWeekly: photo("weekly/share-tank.jpg", "Expertise Networks pitching at ShARE Tank", "16 / 9"),

  /* ---------------- about / join ---------------- */
  aboutLeadership: photo("team/2024-25.jpg", "The ShARE IIT Bombay team of 2024-25", "16 / 9"),
  joinHero: photo("glimpses/glimpse-4.jpg", "Junior Members working together on an activity at their desks", "4 / 3"),
  joinSession: photo(
    "weekly/sharing-is-pairing.jpg",
    "A member speaking at the 2026-27 introductory meet",
    "3 / 4",
  ),

  /* ---------------- team ---------------- */
  mainBuilding: photo(
    "team/main-building.webp",
    "The IIT Bombay Main Building seen down its tree-lined approach",
    "21 / 9",
  ),

  /* ---------------- events ---------------- */
  worldSeminar: f({
    src: asset("images/events/world-seminar.webp"),
    alt: "Students from ShARE chapters worldwide at a World Seminar",
    note: "World Seminar highlights",
    meta: "current site: ShARE IITB Highlights",
    ratio: "940 / 788",
    file: "events/world-seminar.webp",
  }),
} satisfies Record<string, Figure>;

/** The four pillars, one transparent icon each, cut from the programme graphic. */
export const pillarIcons: Record<string, string> = {
  Leadership: asset("images/home/pillars/leadership.png"),
  "Do Well, Do Good": asset("images/home/pillars/do-well-do-good.png"),
  "Corporate Skills": asset("images/home/pillars/corporate-skills.png"),
  "Openness to the World": asset("images/home/pillars/openness-to-the-world.png"),
};

/** The five "Learning in action" photos on the home page. */
export const glimpses: Figure[] = [
  photo("glimpses/glimpse-1.jpg", "Junior members in a lecture hall during a weekly meet"),
  photo("glimpses/glimpse-2.jpg", "The leadership team opening the 2026-27 year"),
  photo("glimpses/glimpse-3.jpg", "Members presenting to the room"),
  photo("glimpses/glimpse-4.jpg", "Teams working on an activity at their desks"),
  photo("glimpses/glimpse-5.jpg", "A team presenting their slides"),
];

/** Group photo for each team, on the Team page. Newest first. */
export const teamYearPhotos: Record<string, Figure> = {
  "2025-26": photo("team/2025-26.jpg", "The ShARE IIT Bombay team of 2025-26", "3 / 2", "ShARE Team 2025-26"),
  "2024-25": photo("team/2024-25.jpg", "The ShARE IIT Bombay team of 2024-25", "16 / 9", "ShARE Team 2024-25"),
  "2022-23": photo("team/2022-23.jpg", "The ShARE IIT Bombay team of 2022-23 in a lecture hall", "16 / 9", "ShARE Team 2022-23"),
};

/** Builds the Figure for a photo that sits beside a data entry. */
export const photoFor = (file: string | undefined, alt: string, note: string, ratio = "16 / 9"): Figure =>
  file
    ? photo(file, alt, ratio, note)
    : f({
        src: null,
        alt,
        note,
        ratio,
        file: "events/" + alt.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) + ".jpg",
      });

/**
 * The team's world map (mapimage.jpeg), split into two masks so the site can
 * colour it per theme: every country, and the ShARE countries in green.
 */
export const worldMap = {
  land: asset("images/networking/map-land.webp"),
  share: asset("images/networking/map-share.webp"),
};
