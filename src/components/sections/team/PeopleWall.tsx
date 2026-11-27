import { useMemo, useState } from "react";
import { dash, isGlobalOrRegional, isPresident, people, stops, type Person } from "@/data/legacy";
import Portrait from "./Portrait";
import Modal from "@/components/ui/Modal";
import Chips from "@/components/ui/Chips";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const ROLE_FILTERS = ["Everyone", "Presidents", "Vice Presidents", "Regional & global"] as const;
type RoleFilter = (typeof ROLE_FILTERS)[number];

const years = stops.filter((s) => !s.current).map((s) => s.year);

const matchesRole = (p: Person, f: RoleFilter) =>
  f === "Everyone" ||
  (f === "Presidents" && isPresident(p)) ||
  (f === "Vice Presidents" && p.roles.some((r) => /Vice President/.test(r.title))) ||
  (f === "Regional & global" && isGlobalOrRegional(p));

const matchesYear = (p: Person, y: string) =>
  y === "all" || stops.some((s) => s.year === y && s.people.some((q) => q.name === p.name));

/**
 * Everyone in the leadership archive as a wall of portraits, newest first.
 * Those who went on to regional or global roles get the larger tiles. Each
 * portrait opens a short profile. The filters are there for finding someone,
 * not as the way in.
 */
export default function PeopleWall() {
  const [role, setRole] = useState<RoleFilter>("Everyone");
  const [year, setYear] = useState("all");
  const [open, setOpen] = useState<Person | null>(null);

  const shown = useMemo(
    () => [...people].reverse().filter((p) => matchesRole(p, role) && matchesYear(p, year)),
    [role, year],
  );

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Chips
          options={[...ROLE_FILTERS]}
          value={role}
          onChange={(v) => setRole(v as RoleFilter)}
          ariaLabel="Filter by role"
        />
        <label className="flex items-center gap-3 text-sm text-sage">
          Year
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="field w-40 !py-2"
          >
            <option value="all">All years</option>
            {[...years].reverse().map((y) => (
              <option key={y} value={y}>
                {dash(y)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-5 text-sm text-sage-2" aria-live="polite">
        Showing {shown.length} of {people.length}
      </p>

      <ul className="mt-5 grid grid-flow-row-dense grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {shown.map((p) => {
          const big = isGlobalOrRegional(p) && role === "Everyone" && year === "all";
          return (
            <li key={p.name} className={cn(big && "col-span-2 row-span-2")}>
              <button
                type="button"
                onClick={() => setOpen(p)}
                className="group relative block h-full w-full overflow-hidden rounded-xl border border-edge text-left transition-colors duration-300 hover:border-lime"
              >
                <Portrait
                  name={p.name}
                  src={p.photo}
                  className={cn("w-full", big ? "h-full" : "aspect-[4/5]")}
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-3 pb-3 pt-10">
                  <span className={cn("block font-display font-bold leading-tight text-white", big ? "text-xl" : "text-sm")}>
                    {p.name}
                  </span>
                  <span className="mt-0.5 block text-xs leading-snug text-white/75">
                    {p.roles[0].title}
                    {p.roles.length > 1 && ` +${p.roles.length - 1}`}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <Modal open={open !== null} onClose={() => setOpen(null)} label={open?.name ?? "Profile"}>
        {open && (
          <article>
            <Portrait name={open.name} src={open.photo} eager className="mx-auto aspect-[4/5] w-full max-w-xs rounded-2xl" />
            <h3 className="display-md mt-8 text-cream">{open.name}</h3>
            <ul className="mt-5 divide-y divide-edge border-y border-edge">
              {open.roles.map((r) => (
                <li key={r.title + r.years} className="flex items-baseline justify-between gap-4 py-3">
                  <span className="text-cream">{r.title}</span>
                  <span className="shrink-0 text-sm text-sage">{dash(r.years)}</span>
                </li>
              ))}
            </ul>
            {open.linkedin && (
              <a
                href={open.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cream underline decoration-lime decoration-2 underline-offset-4"
              >
                LinkedIn
                <Icon name="arrowUpRight" className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            )}
          </article>
        )}
      </Modal>
    </div>
  );
}
