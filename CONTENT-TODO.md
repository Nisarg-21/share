# Content still to confirm

The concept file marked a number of facts as "to confirm" with amber tags. The
whole review layer — the "Concept mockup v2" bar, the "What changed" panel, the
change highlighting and the amber tags — has now been removed, because this is
the live site rather than a mockup. **This file is the only remaining record of
those open questions.** Nothing below is invented: each item is either flagged
in the concept or something the current site was inconsistent about.

Two FAQ answers were holding text that only made sense next to an amber tag, so
they were rewritten to read properly on a live page: "Who can apply?" and "How
does selection work?" now say the details are announced with each recruitment
cycle. Replace them with the real answers when the recruitment team confirms.

## Needs a decision before launch

| Where | What to check |
|---|---|
| `src/data/site.ts` | **Social links.** The concept linked LinkedIn / Instagram / Facebook to `#`. The three URLs in `site.socials` are guesses from the usual handle pattern — open each one and correct it. |
| `src/data/site.ts` | **Official email.** `president.share.iitb@gmail.com` is the address on the current site; confirm it is still the one to publish. |
| `src/data/copy.ts` → `join.duration` | **Programme length.** The current site says *2 academic years* in one place and *1.5* in another. The site now says 2 years, in the Join page and in the FAQ. |
| `src/data/programme.ts` → `modules` | **Number of modules.** Three are described (Do Well Do Good, Strategic Presentation, Startup Project); the current site says five. Either add the other two or confirm three. |

## From the recruitment team

- `src/data/programme.ts` → `recruitmentSteps`: the format of the **selection rounds** (step 3), and the dates for each step.
- `src/data/programme.ts` → `faq`: real answers for **"Who can apply?"** (years and branches) and **"How does selection work?"** (rounds, what each tests, when results come out). Both currently say the recruitment team will confirm.
- `src/data/events.ts` → `yearFlow`: the steps and dates of the **2026-27 year**, and which one is current. The flagged "You are here" step drives the filled part of the home-page timeline — move `phase: "now"` as the year progresses.

## From the projects / events teams

- `src/data/projects.ts` → `projects`: six entries carry `unnamed: true` because the client has not been named publicly (healthcare start-up, sustainability start-up, sustainability consultancy, plant-based protein brand, medical devices company, certification programme provider). Name them, or leave the flag.
- `src/data/projects.ts` → `cases`: **outcomes** for Falhari and Pace Robotics. Living Things has one.
- `src/data/projects.ts` → `clientQuotes[0]`: **Srinivas Pai's company**.
- `src/data/projects.ts` → `strategicPresentation`: the **year** the CCS deck was published.
- `src/data/events.ts` → `events`: dates for **The CEO Way**, **Acing Case Prep**, **Paisa, Parliament, and Policy** and **La Guerre** — they are currently shown by kind rather than date.
- `src/data/events.ts` → `events`: everything from **2023-24 to 2026-27** is missing from the archive.
- `src/data/events.ts` → `panIndia`: is the **2021-22 pan-India partnership** still active?
- `src/data/events.ts` → `monthlyRecap`: August 2021 is a sample month — swap in a recent one.

## From the current team

- `src/data/team.ts` → `structure` and `src/components/sections/StructureDiagram.tsx`: confirm the **tiers and the Learning Unit count** (six assumed).
- `src/data/images.ts` → `teamYearPhotos`: confirm **which three years** should appear under *Through the Years*.
- `src/data/site.ts` → `heroStats`: **~24 new junior members a year**.
- `src/data/copy.ts` → `about.mission.attribution`: **Tony Blair as Global Mentor of ShARE**.
- `src/data/team.ts` → `leaders`: add each leader's **LinkedIn URL** to show the link on their card.

## Photographs

Every photo on the site is declared in `src/data/images.ts` and currently draws a
hatched placeholder naming the shot and the path it belongs at. See the README
for how to drop the real files in.
