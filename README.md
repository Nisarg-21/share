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
    sections/    composed blocks (timelines, sliders, diagrams)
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
| `programme.ts` | the four pillars, expertise networks, modules, pedagogy, recruitment steps, FAQ |
| `projects.ts` | featured case studies, all clients, client quotes, the CCS deck |
| `events.ts` | the year flow, World Seminar, events archive, inter-chapter work, weekly sessions |
| `team.ts` | leadership, structure, alumni by year, ShARE Global roles, alumni voices |
| `milestones.ts` | 2011 to today |
| `stories.ts` | stories, each pointing at its source write-up |

## Adding the photographs

Nothing is hard-coded. `src/data/images.ts` declares every photo once, and while
`src` is `null` the `<Figure>` component draws a hatched frame naming the shot,
its aspect ratio, and the path it is expected at.

To add a real photo:

1. Save the file at `public/images/<file>` — the path the placeholder prints.
2. In `src/data/images.ts`, change that entry's `src: null` to `src: "/images/<file>"`.

That is the whole change. If a path is wrong the `<Figure>` falls back to the
placeholder rather than showing a broken image.

Portraits work the same way: `Avatar` takes an optional `src` and otherwise
draws the person's initials.

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/what-we-do/:tab` | Projects · Events · Networking · Weekly Sessions |
| `/team/:tab` | Current Team · Through the Years · Alumni |
| `/stories` | Stories |
| `/join` | Join ShARE |
| `/contact` | Contact (`?type=partner` and `?type=alum` preselect the enquiry) |

Both tabbed pages are route-driven, so every tab is a linkable URL.

## Design notes

Colours, fonts and easings are declared once in the `@theme` block of
`src/index.css` and used as Tailwind utilities (`bg-ink`, `text-lime`,
`font-display`). Changing the palette is changing those tokens.

Component classes — `.btn`, `.chip`, `.card-glow`, `.field` — live in
`@layer components`, so an ordinary Tailwind utility on the same element still
overrides them.

Motion is CSS transitions toggled by a class rather than a JS animation library:

- `<Reveal>` and `<RevealLines>` fade and lift content into view on first
  scroll. They fall back to a measured check if `IntersectionObserver`
  callbacks do not arrive (a tab loaded in the background), so content can
  never be stranded invisible.
- `.card-glow` tracks the pointer with two CSS custom properties, so a card
  hover costs no React re-render.
- Everything is disabled under `prefers-reduced-motion: reduce`.

## The forms

The Join and Contact forms validate in the browser and then open a prefilled
mail to the chapter address — there is no backend in this repo. To post to a
form service instead, replace the body of `submit` in
`src/pages/JoinPage.tsx` and `src/pages/ContactPage.tsx` with a `fetch`.

## Before launch

See [CONTENT-TODO.md](CONTENT-TODO.md) for the facts the concept flagged as
needing confirmation — social URLs, programme length, recruitment dates and the
missing event years among them.
