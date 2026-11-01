import { useMemo, useState } from "react";

import { stories as storiesCopy } from "@/data/copy";
import { stories, storyTags, type Story } from "@/data/stories";
import { collabs, events, luBattle } from "@/data/events";
import { cases, clientQuotes, strategicPresentation } from "@/data/projects";
import { voices } from "@/data/team";

import PageHeader from "@/components/layout/PageHeader";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Card from "@/components/ui/Card";
import Chips from "@/components/ui/Chips";
import Figure from "@/components/ui/Figure";
import Button from "@/components/ui/Button";
import Avatar from "@/components/ui/Avatar";
import ArticleModal, { type Article } from "@/components/sections/ArticleModal";
import ClosingBanner from "@/components/sections/ClosingBanner";
import { asset } from "@/lib/asset";

/** Build the detail panel for a story from whatever it points at. */
function resolve(story: Story): Article {
  const ref = story.ref;

  switch (ref.kind) {
    case "event": {
      const e = events[ref.index];
      return { eyebrow: e.date, title: e.title, meta: e.who, body: e.body };
    }
    case "collab": {
      const c = collabs[ref.index];
      return {
        eyebrow: c.date,
        title: c.title,
        meta: c.with,
        body: [c.body],
      };
    }
    case "case": {
      const c = cases[ref.index];
      return {
        eyebrow: c.sector,
        title: c.client,
        body: [
          `Challenge — ${c.challenge}`,
          `What we did — ${c.did}`,
          c.outcome
            ? `Outcome — ${c.outcome}`
            : "Outcome — to be added by the project team.",
        ],
        footer: (
          <figure className="glass rounded-2xl p-6">
            <blockquote className="mt-4 text-sm leading-relaxed text-cream/90">
              “{clientQuotes[1].quote}”
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <Avatar name={clientQuotes[1].name} size="sm" />
              <span className="text-sm">
                <span className="block font-semibold text-cream">
                  {clientQuotes[1].name}
                </span>
                <span className="text-sage-2">{clientQuotes[1].role}</span>
              </span>
            </figcaption>
          </figure>
        ),
      };
    }
    case "voice": {
      const v = voices[ref.index];
      return {
        eyebrow: "Alumni",
        title: v.name,
        meta: v.role,
        footer: (
          <p className="display-md text-balance text-cream">“{v.quote}”</p>
        ),
      };
    }
    case "ccs":
      return {
        eyebrow: strategicPresentation.kind,
        title: "Carbon Capture and Storage, explained",
        body: strategicPresentation.long,
        footer: (
          <Button href={strategicPresentation.pdf} icon="arrowUpRight">
            Open the PDF
          </Button>
        ),
      };
    case "lu":
      return {
        eyebrow: luBattle.year,
        title: "How Team Mobility won the Battle of the Learning Units",
        body: [
          `The 6 learning units at ShARE battled out through the year in multiple competitions to get the top spot in the Inter-LU Leaderboard: a ${luBattle.rounds[0]}, ${luBattle.rounds[1]}, and ${luBattle.rounds[2]}.`,
          "Team Mobility secured the first position in the Inter-LU Championship.",
        ],
      };
  }
}

/** A story's cover is the real photo of whatever it retells, where we have one. */
function coverFor(story: Story): { src: string; contain?: boolean } | null {
  const ref = story.ref;
  switch (ref.kind) {
    case "event":
      return events[ref.index].image ? { src: asset(`images/${events[ref.index].image}`) } : null;
    case "collab":
      return collabs[ref.index].image ? { src: collabs[ref.index].image as string } : null;
    case "voice":
      return voices[ref.index].photo ? { src: voices[ref.index].photo, contain: true } : null;
    case "case":
      return ref.index === 0 ? { src: asset("images/clients/living-things.webp"), contain: true } : null;
    default:
      return null;
  }
}

export default function StoriesPage() {
  const [tag, setTag] = useState(storyTags[0]);
  const [article, setArticle] = useState<Article | null>(null);

  const shown = useMemo(
    () => stories.filter((s) => tag === "All" || s.tag === tag),
    [tag],
  );

  return (
    <div className="page-enter">
      <PageHeader
        label={storiesCopy.label}
        title={["Stories from", "ShARE"]}
        standfirst={storiesCopy.standfirst}
      />

      <Section>
        <Reveal from="none">
          <Chips
            options={storyTags}
            value={tag}
            onChange={setTag}
            ariaLabel="Filter stories"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((story, i) => (
            <Reveal key={story.title} delay={(i % 3) * 100} className="h-full">
              <Card
                as="button"
                onClick={() => setArticle(resolve(story))}
                className="group flex h-full w-full flex-col overflow-hidden p-0 text-left"
              >
                <Figure
                  imgClassName={coverFor(story)?.contain ? "object-contain bg-black" : undefined}
                  img={{
                    src: coverFor(story)?.src ?? null,
                    alt: story.title,
                    note: "Cover photo",
                    meta: story.tag,
                    ratio: "16 / 9",
                    file: `stories/${story.title
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/^-|-$/g, "")
                      .slice(0, 40)}.jpg`,
                  }}
                  rounded="rounded-none"
                  className="border-0"
                />
                <div className="flex flex-1 flex-col p-6">
                  <span className="mono-label w-fit rounded-sm bg-lime px-2 py-0.5 text-black">
                    {story.tag}
                  </span>
                  <h2 className="display-sm mt-4 text-cream transition-colors duration-400 group-hover:text-lime">
                    {story.title}
                  </h2>
                  <p className="mt-2 text-sm text-sage">{story.date}</p>
                  <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-lime">
                    <span className="link-line">Read</span>
                  </span>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        {shown.length === 0 && (
          <p className="mt-16 text-center text-sage">
            No stories under this tag yet.
          </p>
        )}
      </Section>

      <ClosingBanner
        label={storiesCopy.closing.label}
        title={storiesCopy.closing.title}
        primary={{ label: "Join ShARE", to: "/join" }}
      />

      <ArticleModal article={article} onClose={() => setArticle(null)} />
    </div>
  );
}
