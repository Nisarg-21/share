# ShARE IIT Bombay

The website for ShARE IIT Bombay — the IIT Bombay chapter of the Do Well Do Good
Future Leaders Programme.

Built with React 19, Vite 6, TypeScript and Tailwind CSS 4.

```bash
npm install
npm run dev      # http://localhost:5177
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

---

## How the project is laid out

```
src/
  data/          all copy and content — edit here, not in components
  components/
    layout/      header, footer, page header, scroll handling
    ui/          the kit: Section, Card, Figure, Button, Chips, Modal, …
    sections/    composed blocks (the road, marquee, world map, sliders)
      panels/    the tabbed panels inside What We Do and Team & Alumni
  pages/         one file per route
  lib/           small hooks and helpers
  index.css      design tokens, utilities and component classes
```

**Content lives in `src/data/`.** Every page reads from a typed module there, so
updating the site for a new year is editing data, not JSX:

| File | Holds |
|---|---|
| `site.ts` | chapter facts, navigation, the stat strips, socials |
| `copy.ts` | long-form copy for each page |
| `images.ts` | the photo manifest (see below) |
| `programme.ts` | the four pillars, Expertise Networks, modules, pedagogy, the one-year journey, recruitment stages |
| `projects.ts` | every client project (the first is featured), client quotes |
| `events.ts` | the year flow, World Seminar, events archive, Indian chapters, collaborations, weekly sessions |
| `team.ts` | leadership, alumni by year, ShARE Global roles, alumni voices |
| `legacy.ts` | the alumni archive rearranged for the Team page's people wall and the Global / Regional Presidents |

## Photographs

`src/data/images.ts` declares the page photos once. Each path goes through
`asset()` so the site still works when it is built under a subpath. Portraits
are referenced from `team.ts` and show initials when a portrait is missing.

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/what-we-do/:tab` | Projects · Events · Networking · Weekly Sessions |
| `/team` | Team & Alumni, one page. Sections: `#leadership`, `#alumni`, `#global`, `#memories` |
| `/join` | Join ShARE |
| `/contact` | Contact (`?type=partner` and `?type=alum` preselect the enquiry) |

What We Do is route-driven, so every tab is a linkable URL. The old
`/team/current`, `/team/through-the-years` and `/team/alumni` addresses jump
to the matching Team section.

## Design notes

Colours, fonts and easings are declared once in `src/index.css` and used as
Tailwind utilities (`bg-ink`, `text-cream`, `bg-lime`).

**Themes.** Dark is the default. `data-theme="light"` on `<html>` swaps the
surface and text tokens. The brand green, `#00C782`, is the same in both themes.
Green *text* uses `text-accent`, which becomes near-black in the light theme,
because green text on a light page fails contrast. The green then shows as the
fill, the underline or the marker. A section wrapped in `.theme-dark` stays
dark in either theme. The inline script in `index.html` applies the saved theme
before the first paint, and `src/lib/theme.ts` switches it.

Component classes such as `.btn`, `.chip`, `.glass` and `.field` live in
`@layer components`, so an ordinary Tailwind utility on the same element still
overrides them.

**Cards** are liquid glass (`.glass`): a frosted, translucent sheet over two
fixed pools of green light on the page, with a highlight and a green rim that
follow the pointer (`src/lib/useGlassPointer.ts`). Its tint, border and shadow
come from the `--glass-*` tokens, so it is smoked glass on the dark theme and
clear white glass on the light one.

**Portraits** are cut-outs on transparent backgrounds. Each stands on the same
studio backdrop (`.portrait-stage`, `--stage-*` tokens), so the people wall
reads as one photo session in either theme.

The moon / sun **theme switch** sits at the far right of the header, after
Join ShARE, on every screen size.

Motion is kept small. The headline rises once on load, and content fades in
the first time it scrolls into view. Everything else moves only when someone
clicks or taps. All of it is switched off under `prefers-reduced-motion: reduce`.

## The forms

The Join and Contact forms validate in the browser and then open a prefilled
mail to the chapter address — there is no backend in this repo. To post to a
form service instead, replace the body of `submit` in
`src/pages/JoinPage.tsx` and `src/pages/ContactPage.tsx` with a `fetch`.

## Before launch

See [CONTENT-TODO.md](CONTENT-TODO.md) for what still needs the team's
confirmation: recruitment stages and dates, the order of the year, project
labels and a few facts.
