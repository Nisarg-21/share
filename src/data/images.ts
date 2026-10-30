/**
 * Image manifest.
 *
 * Every photo on the site is declared here once. While `src` is `null` the
 * <Figure> component draws a hatched placeholder showing the caption, the
 * aspect ratio and the file path the photo is expected at.
 *
 * To drop real photos in:
 *   1. save the file at  public/images/<file>
 *   2. change `src: null`  ->  `src: "/images/<file>"`
 *
 * Nothing else in the codebase needs to change.
 */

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

export const img = {
  /* ---------------- home ---------------- */
  heroTeam: f({
    src: null,
    alt: "The ShARE IIT Bombay team of 2026-27 photographed on campus",
    note: "Team photoshoot 2026-27",
    meta: "Full team on campus · 16:9, at least 2400 px wide",
    ratio: "16 / 9",
    file: "home/team-2026-27.jpg",
  }),
  whatIsShare: f({
    src: null,
    alt: "A ShARE IIT Bombay weekly session in progress",
    note: "Weekly session photo",
    meta: "Candid shot from the photoshoot",
    ratio: "3 / 2",
    file: "home/weekly-session.jpg",
  }),
  doProjects: f({
    src: null,
    alt: "A ShARE project team working together",
    note: "Project team photo",
    ratio: "16 / 9",
    file: "home/do-projects.jpg",
  }),
  doEvents: f({
    src: null,
    alt: "A ShARE IIT Bombay industry session",
    note: "Event photo",
    ratio: "16 / 9",
    file: "home/do-events.jpg",
  }),
  doNetworking: f({
    src: null,
    alt: "Members of two ShARE chapters at an inter-chapter event",
    note: "Inter-chapter photo",
    ratio: "16 / 9",
    file: "home/do-networking.jpg",
  }),
  doWeekly: f({
    src: null,
    alt: "A Learning Unit meeting for its weekly session",
    note: "Learning Unit photo",
    ratio: "16 / 9",
    file: "home/do-weekly.jpg",
  }),

  /* ---------------- glimpses ---------------- */
  glimpseSession: f({
    src: null,
    alt: "Junior members during a weekly session",
    note: "Weekly session",
    meta: "2026-27",
    ratio: "1 / 1",
    file: "glimpses/weekly-session.jpg",
  }),
  glimpseCase: f({
    src: null,
    alt: "Members preparing a consulting case",
    note: "Case prep",
    meta: "2026-27",
    ratio: "1 / 1",
    file: "glimpses/case-prep.jpg",
  }),
  glimpseInterLU: f({
    src: null,
    alt: "Teams competing in an inter-Learning-Unit competition",
    note: "Inter-LU competition",
    meta: "2026-27",
    ratio: "1 / 1",
    file: "glimpses/inter-lu.jpg",
  }),
  glimpseGroup: f({
    src: null,
    alt: "Group photo of the ShARE IIT Bombay team",
    note: "Group photo",
    meta: "current site: IMG_2988",
    ratio: "1 / 1",
    file: "glimpses/group.jpg",
  }),

  /* ---------------- about / join ---------------- */
  aboutLeadership: f({
    src: null,
    alt: "The ShARE IIT Bombay leadership group",
    note: "Leadership group photo",
    meta: "2026-27 photoshoot",
    ratio: "3 / 2",
    file: "about/leadership-group.jpg",
  }),
  joinSession: f({
    src: null,
    alt: "Junior members at a weekly ShARE session",
    note: "Junior members at a weekly session",
    meta: "Photoshoot candid",
    ratio: "4 / 5",
    file: "join/junior-members.jpg",
  }),

  /* ---------------- events ---------------- */
  worldSeminar: f({
    src: null,
    alt: "Students from ShARE chapters worldwide at a World Seminar",
    note: "World Seminar photo",
    meta: "current site: “ShARE IITB Highlights”",
    ratio: "16 / 9",
    file: "events/world-seminar.jpg",
  }),
  teamMobility: f({
    src: null,
    alt: "Team Mobility, winners of the Inter-LU Championship",
    note: "Team Mobility, winners",
    meta: "current site photo",
    ratio: "16 / 9",
    file: "events/team-mobility.jpg",
  }),
} satisfies Record<string, Figure>;

/** Group photo for each of the last three teams, on the Team page. */
export const teamYearPhotos: Record<string, Figure> = {
  "2026-27": f({
    src: null,
    alt: "The ShARE IIT Bombay team of 2026-27",
    note: "Team photoshoot 2026-27",
    meta: "One 16:9 group photo of the 2026-27 team, with a one-line caption",
    ratio: "16 / 9",
    file: "team/2026-27.jpg",
  }),
  "2025-26": f({
    src: null,
    alt: "The ShARE IIT Bombay team of 2025-26",
    note: "Team photoshoot 2025-26",
    meta: "One 16:9 group photo of the 2025-26 team, with a one-line caption",
    ratio: "16 / 9",
    file: "team/2025-26.jpg",
  }),
  "2024-25": f({
    src: null,
    alt: "The ShARE IIT Bombay team of 2024-25",
    note: "Team photoshoot 2024-25",
    meta: "One 16:9 group photo of the 2024-25 team, with a one-line caption",
    ratio: "16 / 9",
    file: "team/2024-25.jpg",
  }),
};
