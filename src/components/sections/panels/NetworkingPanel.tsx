import { useState } from "react";
import { whatWeDo } from "@/data/copy";
import { collabs, networkingIntro, panIndia } from "@/data/events";

import Section from "@/components/ui/Section";
import SectionHead, { Label } from "@/components/ui/SectionHead";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import ArticleModal, { type Article } from "@/components/sections/ArticleModal";

export default function NetworkingPanel() {
  const [article, setArticle] = useState<Article | null>(null);

  return (
    <>
      <Section inner="max-w-3xl">
        <Reveal>
          <p className="prose-share text-lg md:text-xl">{networkingIntro}</p>
        </Reveal>
      </Section>

      {/* pan-India partnership */}
      <Section divide glow="soft">
        <div className="relative overflow-hidden glass rounded-3xl p-8 md:p-12">
          <div className="dotgrid pointer-events-none absolute inset-0 opacity-25" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <Reveal from="none">
                <Label>{panIndia.eyebrow}</Label>
              </Reveal>
              <RevealLines
                as="h2"
                delay={90}
                className="display-md mt-6 text-cream"
                lines={["Six chapters,", "one network"]}
              />
              <Reveal delay={200}>
                <p className="prose-share mt-6">{panIndia.body}</p>
              </Reveal>
            </div>

            {/* the six partner chapters, as a dialled-in list */}
            <Reveal from="left" delay={160}>
              <ul className="divide-y divide-edge border-y border-edge">
                {panIndia.chapters.map((chapter, i) => (
                  <li key={chapter} className="group">
                    <div className="flex items-center gap-4 py-4 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-1.5">
                      <span className="mono-label w-6 text-sage-2 transition-colors duration-400 group-hover:text-lime">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="display-sm flex-1 text-cream transition-colors duration-400 group-hover:text-lime">
                        {chapter}
                      </span>
                      <span className="h-px w-0 bg-lime transition-all duration-600 ease-[cubic-bezier(.16,1,.3,1)] group-hover:w-10" />
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* collaborations */}
      <Section divide>
        <SectionHead
          label={whatWeDo.networking.nationalLabel}
          title={whatWeDo.networking.nationalTitle}
          note="Group discussions, guest lectures and games run with other chapters."
        />

        <ol className="mt-14 divide-y divide-edge border-y border-edge">
          {collabs.map((collab, i) => (
            <Reveal key={collab.title} delay={(i % 3) * 80} as="li">
              <button
                onClick={() =>
                  setArticle({
                    eyebrow: collab.date,
                    title: collab.title,
                    meta: collab.with,
                    body: [collab.body],
                  })
                }
                className="group flex w-full flex-col gap-3 py-7 text-left md:flex-row md:items-center md:gap-8"
              >
                <span className="mono-label w-28 shrink-0 text-sage-2 transition-colors duration-400 group-hover:text-lime">
                  {collab.date}
                </span>
                <span className="flex-1">
                  <span className="display-sm block text-cream transition-colors duration-400 group-hover:text-lime">
                    {collab.title}
                  </span>
                  <span className="mt-1.5 block text-sm text-sage">
                    {collab.with}
                  </span>
                </span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-edge text-sage-2 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                  <Icon name="arrow" className="h-4 w-4" strokeWidth={1.9} />
                </span>
              </button>
            </Reveal>
          ))}
        </ol>
      </Section>

      <ArticleModal article={article} onClose={() => setArticle(null)} />
    </>
  );
}
