import { useState } from "react";
import { whatWeDo } from "@/data/copy";
import { collabs, globalNetwork, indianChapters, networkingIntro, panIndia, type Collab } from "@/data/events";
import { dash } from "@/data/legacy";

import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import ArticleModal, { type Article } from "@/components/sections/ArticleModal";
import WorldMap from "@/components/sections/WorldMap";

const [opening, ...afterOpening] = networkingIntro[0].split(/(?<=\.)\s+/);

/** What members gain, each line taken from the approved networking copy. */
const GAINS = [
  { title: "Alumni interactions", body: afterOpening[0] },
  { title: "Cross-chapter collaboration", body: afterOpening[1] },
  {
    title: "Exposure to other institutions",
    body: "Guest lectures, group discussions and games with ShARE chapters at other institutions, like the ShAREing series and the inter-chapter group discussions.",
  },
];

const toArticle = (c: Collab): Article => ({
  eyebrow: c.date,
  title: c.title,
  meta: c.with,
  body: [c.body],
  figure: c.image && !c.placeholder ? { src: c.image, alt: c.title, note: c.title, ratio: "auto", file: "" } : undefined,
});

/**
 * Networking: the global network on a dotted world map (with every country
 * and university listed under it), the Indian chapters as a grid,
 * the 2021-22 pan-India partnership, collaborations as cards (newest
 * first), and what members get out of it.
 */
export default function NetworkingPanel() {
  const [article, setArticle] = useState<Article | null>(null);

  return (
    <>
      {/* ───────────── global network ───────────── */}
      <Section>
        <div className="glass overflow-hidden rounded-3xl">
          {/* the team's map */}
          <div className="px-4 pb-4 pt-8 md:px-10 md:pb-6 md:pt-12">
            <WorldMap className="mx-auto max-w-5xl" />
            <p className="mx-auto mt-5 flex max-w-5xl items-center justify-center gap-2.5 text-sm text-sage">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-lime" />
              ShARE runs its programme in 40+ countries
            </p>
          </div>
          <div className="grid gap-6 border-t border-edge p-7 md:grid-cols-[1fr_1.2fr] md:gap-12 md:p-12">
            <h2 className="display-md text-cream">{opening}</h2>
            <p className="prose-share md:text-lg">{networkingIntro[1]}</p>
          </div>
          <GlobalList />
        </div>
      </Section>

      {/* ───────────── pan-India network ───────────── */}
      <Section divide>
        <SectionHead title="ShARE across India" note="Chapters at IITs, IIMs and other institutions across the country." />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {indianChapters.map((g, gi) => (
            <Reveal key={g.group} delay={gi * 90} className="h-full">
              <div className="glass h-full rounded-2xl p-6 md:p-7">
                <h3 className="text-sm font-semibold text-sage">{g.group}</h3>
                <ul className="mt-4 grid grid-cols-2 gap-2">
                  {g.names.map((name) => (
                    <li
                      key={name}
                      className="rounded-xl border border-edge bg-panel-2 px-3 py-3 font-display text-[0.95rem] font-bold leading-tight text-cream"
                    >
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ───────────── pan-India partnership ───────────── */}
      <Section divide>
        <Reveal className="block">
          <div className="grid gap-10 overflow-hidden rounded-3xl bg-lime p-8 text-black md:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-stretch lg:gap-14">
            <div>
              <p className="text-sm font-semibold text-black/65">{dash(panIndia.eyebrow)} · no longer active</p>
              <h2 className="display-lg mt-3 text-black">Pan-India Partnership</h2>
              <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-black/80">{panIndia.body}</p>
            </div>
            {/* three rows of two, white, filling the height of the text */}
            <ul className="grid grid-cols-2 grid-rows-3 gap-3">
              {panIndia.chapters.map((c) => (
                <li
                  key={c}
                  className="flex min-h-[5.5rem] flex-col items-center justify-center rounded-2xl bg-white px-3 text-center shadow-[0_12px_28px_-18px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className="text-[0.7rem] font-semibold text-black/60">ShARE</span>
                  <span className="font-display text-lg font-bold leading-tight">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Section>

      {/* ───────────── national collaborations ───────────── */}
      <Section divide>
        <SectionHead title={whatWeDo.networking.nationalTitle} note="Newest first. Open any card for the full write-up." />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collabs.map((c, i) => (
            <Reveal as="li" key={c.title} delay={(i % 3) * 80} className="h-full">
              <button
                type="button"
                onClick={() => setArticle(toArticle(c))}
                className="glass card-glow group flex h-full w-full flex-col overflow-hidden rounded-2xl text-left"
              >
                <span className="relative block aspect-[16/9] overflow-hidden bg-panel-2">
                  {c.image ? (
                    <>
                      <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                      {c.placeholder && (
                        <span className="absolute bottom-2 right-2 rounded-full bg-black/65 px-2.5 py-1 text-[0.7rem] font-semibold text-white backdrop-blur">
                          Representative photo
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="grid h-full place-items-center px-6 text-center font-display text-lg font-bold text-sage-2">
                      {c.with}
                    </span>
                  )}
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold text-sage">{c.date}</span>
                  <span className="display-sm mt-2 block text-cream">{c.title}</span>
                  <span className="mt-1.5 block text-sm font-medium text-cream/80">{c.with}</span>
                  <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-sage">{c.body}</span>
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

      {/* ───────────── why it matters ───────────── */}
      <Section divide>
        <SectionHead title="What members gain" />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {GAINS.map((g, i) => (
            <Reveal as="li" key={g.title} delay={i * 90} className="h-full">
              <div className="h-full border-t-2 border-lime pt-6">
                <h3 className="display-sm text-cream">{g.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-sage md:text-base">{g.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <ArticleModal article={article} onClose={() => setArticle(null)} />
    </>
  );
}

/**
 * Every country and its universities, by region. Closed by default so the
 * map leads; opens in place.
 */
function GlobalList() {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-edge">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="global-list"
        className="flex w-full items-center justify-between gap-4 px-7 py-5 text-left font-semibold text-cream transition-colors hover:text-accent md:px-12"
      >
        Universities by country
        <Icon name="chevron" className={`h-4 w-4 transition-transform duration-300 ${open ? "-rotate-90" : "rotate-90"}`} strokeWidth={2} />
      </button>
      {open && (
        <div id="global-list" className="grid gap-10 px-7 pb-10 md:grid-cols-3 md:px-12">
          {globalNetwork.map((r) => (
            <div key={r.region}>
              <h3 className="display-sm text-cream">{r.region}</h3>
              <dl className="mt-4 divide-y divide-edge border-t border-edge">
                {r.countries.map((c) => (
                  <div key={c.country} className="py-3">
                    <dt className="font-semibold text-cream">{c.country}</dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-sage">{c.universities}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
