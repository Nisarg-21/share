import { team } from "@/data/copy";
import { leaders } from "@/data/team";
import { people } from "@/data/legacy";
import Portrait from "./Portrait";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/**
 * Nine portraits across the generations, the current Presidents largest.
 * Positions are percentages of the collage box; overlaps only ever cover a
 * neighbour's shoulders, never a face.
 */
const byName = (name: string) =>
  leaders.find((l) => l.name === name)?.photo ?? people.find((p) => p.name === name)?.photo;

const COLLAGE: { name: string; box: string }[] = [
  { name: "Mridul Gopalia", box: "left-[27%] top-[6%] w-[34%] h-[56%] z-20" },
  { name: "Shreyas Kamble", box: "left-[58%] top-[30%] w-[30%] h-[48%] z-30" },
  { name: "Rahul Shankar Bhardwaj", box: "left-[2%] top-[0%] w-[23%] h-[34%] z-10" },
  { name: "Aman Verma", box: "left-[65%] top-[0%] w-[22%] h-[28%] z-10" },
  { name: "Siddhi Kasliwal", box: "left-[6%] top-[38%] w-[22%] h-[30%] z-10" },
  { name: "Rahul Mallapur", box: "left-[88%] top-[12%] w-[12%] h-[20%] z-10 hidden sm:block" },
  { name: "Divyanshu Solanki", box: "left-[0%] top-[72%] w-[20%] h-[28%] z-10" },
  { name: "Tejal Pawar", box: "left-[22%] top-[66%] w-[22%] h-[30%] z-30" },
  { name: "Khushajh Verma", box: "left-[46%] top-[70%] w-[17%] h-[26%] z-40" },
];

const ANCHORS = [
  { label: "Current Leadership", href: "#leadership" },
  { label: "The Legacy", href: "#timeline" },
  { label: "Alumni Network", href: "#alumni" },
];

/** The opening of Team & Alumni: the statement, the faces, the proof points. */
export default function TeamHero() {
  return (
    <section className="px-3 pt-24 md:px-5 md:pt-28">
      <div className="theme-dark relative overflow-hidden rounded-[28px] border border-edge bg-[#060706]">
        <div className="grid gap-12 px-6 pb-10 pt-12 md:px-12 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-16 lg:pb-14">
          <div className="flex flex-col">
            <h1 className="font-display text-[clamp(2.3rem,4.3vw,4.4rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-cream">
              <span className="hero-line">
                <span style={{ ["--d" as string]: "60ms" }}>{team.heroTitle[0]}</span>
              </span>
              <span className="hero-line mt-[0.06em]">
                <span style={{ ["--d" as string]: "220ms" }}>{team.heroTitle[1]}</span>
              </span>
            </h1>
            <p
              className="hero-after mt-8 max-w-lg text-lg leading-relaxed text-sage md:text-xl"
              style={{ ["--d" as string]: "600ms" }}
            >
              {team.heroLine}
            </p>

            {/* legacy at a glance */}
            <dl
              className="hero-after mt-10 grid max-w-lg grid-cols-2 border-t border-edge pt-6 lg:mt-auto"
              style={{ ["--d" as string]: "750ms" }}
            >
              <div>
                <dt className="text-sm text-sage">Since</dt>
                <dd className="mt-1 font-display text-3xl font-extrabold tracking-[-0.04em] text-accent sm:text-4xl">2011</dd>
              </div>
              <div className="border-l border-edge pl-5 sm:pl-6">
                <dt className="text-sm text-sage">Leadership archive</dt>
                <dd className="mt-1 whitespace-nowrap font-display text-3xl font-extrabold tracking-[-0.04em] text-cream sm:text-4xl">
                  2011–2026
                </dd>
              </div>
            </dl>
          </div>

          <div className="hero-after relative aspect-[1/1] w-full sm:aspect-[5/4]" style={{ ["--d" as string]: "300ms" }}>
            {COLLAGE.map((tile, i) => (
              <Portrait
                key={tile.name}
                name={tile.name}
                src={byName(tile.name)}
                eager={i < 2}
                className={cn(
                  "absolute rounded-xl border-4 border-[#060706]",
                  tile.box,
                )}
              />
            ))}
          </div>
        </div>

        <nav aria-label="On this page" className="border-t border-edge px-6 py-4 md:px-12 lg:px-16">
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm font-semibold">
            {ANCHORS.map((a) => (
              <li key={a.href}>
                <a href={a.href} className="text-cream underline decoration-lime decoration-2 underline-offset-[6px] transition-colors hover:text-accent">
                  {a.label}
                </a>
              </li>
            ))}
            <li className="ml-auto hidden items-center gap-2 text-sage md:flex" aria-hidden="true">
              Scroll
              <Icon name="arrowDown" className="h-4 w-4" strokeWidth={1.8} />
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
}
