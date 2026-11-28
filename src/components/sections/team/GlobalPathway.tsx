import { dash, globalPresidents, regionalPresidents, type Presidency } from "@/data/legacy";
import Reveal from "@/components/ui/Reveal";
import Portrait from "./Portrait";
import { cn } from "@/lib/utils";

/**
 * From IIT Bombay to ShARE Global, in two groups: the Global Presidents and
 * the Regional Presidents from this chapter. Each person is a portrait with
 * their name and, under it, only the year they held the post.
 */
export default function GlobalPathway() {
  return (
    <div className="grid gap-4 lg:grid-cols-[2fr_3fr]">
      <Group title="Global Presidents" people={globalPresidents} cols="grid-cols-2" />
      <Group title="Regional Presidents" people={regionalPresidents} cols="grid-cols-2 sm:grid-cols-3" delay={120} />
    </div>
  );
}

function Group({
  title,
  people,
  cols,
  delay = 0,
}: {
  title: string;
  people: Presidency[];
  cols: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <section className="glass flex h-full flex-col rounded-3xl p-6 md:p-8">
        <h3 className="flex items-center justify-center gap-3 text-center font-display text-xl font-bold text-cream md:text-2xl">
          <span aria-hidden="true" className="h-1 w-8 bg-lime" />
          {title}
          <span aria-hidden="true" className="h-1 w-8 bg-lime" />
        </h3>
        <ul className={cn("mt-7 grid flex-1 content-start gap-4", cols)}>
          {people.map((p) => (
            <li key={p.name + p.years} className="group text-center">
              <Portrait
                name={p.name}
                src={p.photo}
                className="aspect-[4/5] rounded-2xl border border-edge transition-transform duration-500 group-hover:-translate-y-1"
              />
              <p className="mt-3 font-display font-bold leading-tight text-cream md:text-lg">{p.name}</p>
              <p className="mt-0.5 font-display text-lg font-extrabold text-accent">{dash(p.years)}</p>
            </li>
          ))}
        </ul>
      </section>
    </Reveal>
  );
}
