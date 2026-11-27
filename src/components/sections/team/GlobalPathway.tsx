import { dash, pathways, type Role } from "@/data/legacy";
import Portrait from "./Portrait";
import { cn } from "@/lib/utils";

const COLUMNS: { scope: Role["scope"]; label: string }[] = [
  { scope: "chapter", label: "At IIT Bombay" },
  { scope: "regional", label: "Regional" },
  { scope: "global", label: "Global" },
];

/**
 * From IIT Bombay to ShARE Global, as a set of pathways on the green: one
 * row per person, their roles laid out from chapter to regional to global.
 * A column a person never held is left empty, with no line through it, so
 * no one is shown following a route they did not take.
 */
export default function GlobalPathway() {
  return (
    <div className="overflow-hidden rounded-3xl bg-lime text-black">
      {/* column heads, desktop */}
      <div className="hidden grid-cols-[16rem_repeat(3,minmax(0,1fr))] gap-6 border-b border-black/15 px-10 py-4 text-sm font-semibold text-black/65 lg:grid">
        <span />
        {COLUMNS.map((c) => (
          <span key={c.scope}>{c.label}</span>
        ))}
      </div>

      <ul>
        {pathways.map((p) => (
          <li
            key={p.name}
            className="grid gap-5 border-b border-black/15 px-6 py-7 last:border-0 md:px-10 lg:grid-cols-[16rem_repeat(3,minmax(0,1fr))] lg:items-center lg:gap-6"
          >
            <div className="flex items-center gap-4">
              <Portrait
                name={p.name}
                src={p.photo}
                className="h-16 w-16 shrink-0 rounded-full border-2 border-black/80 !bg-black/10"
              />
              <span className="font-display text-xl font-bold leading-tight">{p.name}</span>
            </div>

            {COLUMNS.map((c, ci) => {
              const roles = p.roles.filter((r) => r.scope === c.scope);
              const next = COLUMNS[ci + 1];
              const stepsOn = Boolean(next && p.roles.some((r) => r.scope === next.scope));
              return (
                <div key={c.scope} className={cn("relative", !roles.length && "hidden lg:block")}>
                  <span className="text-xs font-semibold text-black/60 lg:hidden">{c.label}</span>
                  {roles.length > 0 && (
                    <ul className="relative z-10 space-y-1">
                      {roles.map((r) => (
                        <li key={r.title + r.years} className="leading-snug">
                          <span className="font-semibold">{r.title}</span>{" "}
                          <span className="text-black/65">{dash(r.years)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {/* the step on to the next column, only where that column holds a role */}
                  {roles.length > 0 && stepsOn && (
                    <span aria-hidden="true" className="absolute -right-5 top-1/2 hidden h-0.5 w-4 bg-black lg:block" />
                  )}
                </div>
              );
            })}
          </li>
        ))}
      </ul>
    </div>
  );
}
