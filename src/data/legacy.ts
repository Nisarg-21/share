/**
 * The leadership archive, rearranged for the Team & Alumni page. Nothing new
 * is stated here: every name, role and year comes from `team.ts`, with roles
 * split apart so a person's several roles are never merged into one.
 */

import { alumni, leaders } from "./team";

export const currentYear = "2026-27";

/** "2015-16" -> "2015–16" for display. */
export const dash = (s: string) => s.replace(/(\d)-(\d)/g, "$1–$2");

export type Role = { title: string; years: string; scope: "chapter" | "regional" | "global" };
export type Person = { name: string; photo?: string; linkedin?: string; roles: Role[] };

/** "Global President (2013-14)" -> { title, years, scope } */
const parseRole = (raw: string): Role => {
  const m = raw.trim().match(/^(.*?)\s*\(([^)]+)\)$/);
  const title = (m ? m[1] : raw).trim();
  const years = m ? m[2] : "";
  const scope = /^Global/.test(title) ? "global" : /^South/.test(title) ? "regional" : "chapter";
  return { title, years, scope };
};

/** One timeline stop per year group, oldest first, ending with this year's team. */
export type Stop = { year: string; people: Person[]; current?: boolean };

const startEnd = (y: string) => {
  const [a, b] = y.split("-");
  const start = Number(a);
  const end = b ? Number(b.length === 2 ? `${a.slice(0, 2)}${b}` : b) : start;
  return [start, end];
};

export const stops: Stop[] = [
  ...alumni.map((group) => ({
    year: group.year,
    people: group.people.map((p) => ({
      name: p.name,
      photo: p.photo,
      linkedin: p.linkedin,
      roles: p.roles.split(";").map(parseRole),
    })),
  })),
  {
    year: currentYear,
    current: true,
    people: leaders.map((l) => ({
      name: l.name,
      photo: l.photo,
      linkedin: l.linkedin,
      roles: [{ title: l.role, years: currentYear, scope: "chapter" as const }],
    })),
  },
].sort((a, b) => {
  const [as, ae] = startEnd(a.year);
  const [bs, be] = startEnd(b.year);
  return as - bs || ae - be;
});

/** Everyone in the alumni archive, once each, oldest first. */
export const people: Person[] = stops.filter((s) => !s.current).flatMap((s) => s.people);

export const isPresident = (p: Person) => p.roles.some((r) => /President/.test(r.title) && !/Vice/.test(r.title));
export const isGlobalOrRegional = (p: Person) => p.roles.some((r) => r.scope !== "chapter");

/** One person in one ShARE Global or regional presidency. */
export type Presidency = { name: string; photo?: string; years: string };

const presidencies = (scope: Role["scope"]): Presidency[] =>
  people
    .flatMap((p) =>
      p.roles
        .filter((r) => r.scope === scope && /President/.test(r.title) && !/Vice/.test(r.title))
        .map((r) => ({ name: p.name, photo: p.photo, years: r.years })),
    )
    .sort((a, b) => startEnd(a.years)[0] - startEnd(b.years)[0]);

/** IIT Bombay alumni who served as Global President, oldest first. */
export const globalPresidents = presidencies("global");
/** IIT Bombay alumni who served as a regional (South / South East Asia) President. */
export const regionalPresidents = presidencies("regional");
