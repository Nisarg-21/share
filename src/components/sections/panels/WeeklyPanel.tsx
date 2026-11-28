import { useMemo, useState } from "react";
import { whatWeDo } from "@/data/copy";
import { deliverables, meetFormat, meets, type Meet } from "@/data/events";
import { weeklyStats } from "@/data/site";
import { photoFor } from "@/data/images";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import Figure from "@/components/ui/Figure";
import Chips from "@/components/ui/Chips";
import Modal from "@/components/ui/Modal";
import Icon from "@/components/ui/Icon";
import CountUp from "@/components/ui/CountUp";

const copy = whatWeDo.weekly;
const TAGS = ["All", ...Array.from(new Set(meets.map((m) => m.tag)))];

/**
 * Weekly Sessions: the headline and the learning model, this year's meets as
 * a gallery you can filter by kind, and the three individual deliverables.
 */
export default function WeeklyPanel() {
  const [tag, setTag] = useState("All");
  const [open, setOpen] = useState<Meet | null>(null);
  const shown = useMemo(() => meets.filter((m) => tag === "All" || m.tag === tag), [tag]);

  return (
    <>
      {/* ───────────── headline, intro and the learning model ───────────── */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <RevealLines as="h2" className="display-lg max-w-3xl text-cream" lines={[copy.title]} />
            <Reveal delay={120}>
              <p className="prose-share mt-7 max-w-[65ch] md:text-lg">{copy.intro}</p>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <dl className="grid grid-cols-2 border-t border-edge pt-5">
              {weeklyStats.map((s, i) => (
                <div key={s.label} className={i ? "border-l border-edge pl-6" : ""}>
                  <dd className="font-display text-5xl font-extrabold tracking-[-0.04em] text-accent">
                    <CountUp value={s.value} display={s.display} duration={1200} />
                  </dd>
                  <dt className="mt-1 text-sm text-sage">{s.label}</dt>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-sage-2">{copy.statsNote}</p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {meetFormat.map((card, i) => (
            <Reveal as="li" key={card.title} delay={i * 100} className="h-full">
              <div className="glass flex h-full flex-col rounded-2xl p-7">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-lime text-black">
                  <Icon name={(["users", "spark", "lead"] as const)[i]} className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="display-sm mt-6 text-cream">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-sage">{card.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* ───────────── this year's meets ───────────── */}
      <Section divide>
        <SectionHead title={copy.meetsTitle} note="Newest first. Open a meet for the full write-up." />
        <div className="mt-8">
          <Chips options={TAGS} value={tag} onChange={setTag} ariaLabel="Filter meets by kind" />
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((meet, i) => (
            <Reveal as="li" key={meet.title} delay={(i % 3) * 80} className="h-full">
              <button
                type="button"
                onClick={() => setOpen(meet)}
                className="glass card-glow group flex h-full w-full flex-col overflow-hidden rounded-2xl text-left"
              >
                <Figure img={photoFor(meet.image, meet.title, meet.title, "4 / 3")} rounded="rounded-none" />
                <span className="flex flex-1 flex-col p-6">
                  <span className="w-fit rounded-full border border-edge-2 px-2.5 py-0.5 text-xs font-semibold text-sage">
                    {meet.tag}
                  </span>
                  <span className="display-sm mt-3 block text-cream">{meet.title}</span>
                  <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-sage">{meet.body}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-cream">
                    Read more
                    <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* ───────────── the three deliverables ───────────── */}
      <Section divide>
        <SectionHead title={copy.deliverablesTitle} note={copy.deliverablesNote} />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {deliverables.map((d, i) => (
            <Reveal as="li" key={d.title} delay={i * 100} className="h-full">
              <div className="glass flex h-full flex-col rounded-2xl p-7">
                <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-lime font-display font-bold text-cream">
                  {i + 1}
                </span>
                <h3 className="display-sm mt-6 text-cream">{d.title}</h3>
                <p className="mt-1 text-xs font-semibold text-sage-2">What you do</p>
                <p className="mt-1.5 text-sm leading-relaxed text-sage">{d.does}</p>
                <div className="mt-auto border-t border-edge pt-5">
                  <p className="text-xs font-semibold text-sage-2">Skills built</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-cream">{d.builds}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={100} className="mt-12 block">
          <div className="mx-auto max-w-5xl text-center">
            <span aria-hidden="true" className="grow-line mx-auto block h-1 w-20 bg-lime" />
            <p className="mt-6 text-balance text-lg leading-relaxed text-cream md:text-xl">{copy.closing}</p>
          </div>
        </Reveal>
      </Section>

      <Modal open={open !== null} onClose={() => setOpen(null)} label={open?.title ?? "Meet"}>
        {open && (
          <article>
            <Figure img={photoFor(open.image, open.title, open.title, "4 / 3")} rounded="rounded-2xl" zoom={false} />
            <p className="mt-6 text-sm font-semibold text-sage">{open.tag}</p>
            <h2 className="display-md mt-2 text-cream">{open.title}</h2>
            <p className="prose-share mt-5">{open.body}</p>
          </article>
        )}
      </Modal>
    </>
  );
}
