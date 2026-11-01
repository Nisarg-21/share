/**
 * Stories are made from write-ups that already exist elsewhere on the site, so
 * each one points at its source rather than repeating the text.
 */

export type StoryRef =
  | { kind: "event"; index: number }
  | { kind: "case"; index: number }
  | { kind: "collab"; index: number }
  | { kind: "voice"; index: number }
  | { kind: "ccs" }
  | { kind: "lu" };

export type Story = {
  tag: string;
  title: string;
  date: string;
  ref: StoryRef;
};

export const storyTags = ["All", "Events", "Projects", "Alumni", "Insights"];

export const stories: Story[] = [
  {
    tag: "Events",
    title: "A day in the life of a Private Equity Analyst",
    date: "30 Mar 2023",
    ref: { kind: "event", index: 2 },
  },
  {
    tag: "Projects",
    title: "Living Things: from brief to Proof of Concept",
    date: "Startup project",
    ref: { kind: "case", index: 0 },
  },
  {
    tag: "Events",
    title: "Three chapters, one discussion: the Inter-Chapter GD",
    date: "9 Mar 2023",
    ref: { kind: "collab", index: 0 },
  },
  {
    tag: "Insights",
    title: "Carbon Capture and Storage, explained",
    date: "Strategic Presentation",
    ref: { kind: "ccs" },
  },
  {
    tag: "Alumni",
    title: "Divyanshu Solanki on what leading ShARE taught him",
    date: "Alumni voice",
    ref: { kind: "voice", index: 3 },
  },
  {
    tag: "Events",
    title: "How Team Mobility won the Battle of the Learning Units",
    date: "2022-23",
    ref: { kind: "lu" },
  },
];
