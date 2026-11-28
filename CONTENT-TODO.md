# Content still to confirm

The site follows **"share final.docx"**, the redesign brief, on top of the
content from "ShARE IITB Website Content Doc". This file lists what is still
open: facts the docs flag, and the places where the redesign needed a label or
an order that no doc states.

## Still open

The team answered most questions in *Website content doubts clarification.docx*. These are still open.

| Where | What is needed |
|---|---|
| `src/data/team.ts` → `linkedin` | **LinkedIn links** for the current leaders and the alumni. The team will send them later. The alumni profile pop-up shows a link once it is added; the leadership cards do not show one yet. |
| `src/data/projects.ts` → `focus`, `tags` | **Project titles and domain tags.** No answer yet. The current ones are worded from each description. |
| `src/data/projects.ts` → Sense Qube | Has the **same write-up** as Mahika Mishra Foundation. Kept as it is until the team sends the right one. |
| `src/data/projects.ts` | **Featured project.** None is featured for now; the team will decide. |
| `src/data/events.ts` → `collabs` | **#3: Inter-chapter Group Discussion** uses a stand-in photo (`glimpses/glimpse-4.jpg`, labelled "Representative photo" on the card) until a real one is supplied. |
| `src/data/events.ts` → `events` | **Years for The CEO Way, Acing Case Prep and Paisa, Parliament, and Policy.** Not known; they sit under "Other years". |
| `src/data/events.ts` | **Events from 2023–24 and 2024–25.** To be supplied later if any were held. |
| `src/data/events.ts` → `networkingIntro`, `src/data/copy.ts` → `home.network` | **Universities named in the approved text.** It names Oxford, Cambridge, HEC Paris, Berkeley and the University of Amsterdam, which are not on the team's country list (the Netherlands is not on it at all). |
| Join → One academic year | **The goal at the end of the road** reads "A Do Well Do Good future leader", worded from the programme's name. Confirm or replace. |
| Stories | Hidden until there are articles. |

## Answered by the team

- **Recruitment:** Pre-Recruitment Challenge in July (winners get prizes and direct entry to the final interview round), then a group discussion and several interview rounds in August. Open to BTech 2nd and 3rd years and 1st-year Master's students. Shown on Join.
- **Journey order** confirmed. Weekly meets run all year, deliverables are reviewed in the first semester, start-up projects run in the second. No dates needed.
- **Partner with us** opens a form in a dialog (name, email, organisation, message), like the Join form. It opens a prefilled email to president.share.iitb@gmail.com. Sending without the visitor's mail app would need a form service.
- **Chapter logos** are not needed for now.
- **Countries and universities** for the map and the list under it (41 countries). The Indian chapter grid now follows the India entry.
- **La Guerre:** 6 September 2011, the day the IIT Bombay chapter was founded.
- **2022–23 team photo** added to Team Memories.
- **Deliverables order** is fixed.
- **Tony Blair** stays as Global Mentor.
- **Srinivas Pai:** testimonial and "Co-Founder" only, no company.
- **Pan-India partnership** is no longer active: labelled "2021–22 · no longer active", written in the past tense.
- **president.share.iitb@gmail.com** is the official email.

## Feedback round (screenshots)

- **Layout:** section headings, notes and long paragraphs are centred across the page instead of sitting on the left. Two-paragraph blocks sit side by side.
- **Light theme** is a soft off-white (`#ecede7`) instead of near-white.
- **UGAC logo** is all white in the dark theme (`ugac-white.png`).
- **Countries:** "40+" everywhere (Home title, the numbers band, the map legend).
- **Numbers** count up when they scroll into view (Home, About, Weekly Sessions).
- **World map:** the team's `mapimage.jpeg`, split into two masks so it follows the theme (`public/images/networking/map-*.webp`). On Home it sits to the right of "One programme, 40+ countries"; it is also on Networking. The dotted map and the old content-doc map are removed.
- **Tony Blair's quote** is a centred pull quote across the page (Home and About).
- **Four pillars:** hovering or tapping a pillar shows its one line (the team's wording, "former MBB consultants").
- **Alumni voices:** the portrait is smaller, about as tall as the testimonial.
- **Glimpses** scroll on their own, edge to edge, and pause under the pointer.
- **About:** the Do Well / Do Good boxes are centred, the green circle is gone, and the green rules draw in from left to right. The last mission line ("At ShARE IIT Bombay…") is bold. Expertise Network cards keep one height and swap the preview for the full text in place, so they stay aligned.
- **Join:** "One academic year" is a winding road to the goal that draws itself, with each step appearing as the road reaches it (a vertical road on phones). "Learning by Teaching" is removed. The recruitment steps are three cards.
- **Projects:** the clients are a collage of logos; hovering or tapping a logo lifts it and shows the client and the first lines; clicking it opens the full write-up.
- **Pan-India partnership:** the six chapters are white cards in three rows of two.
- **Weekly Sessions:** the closing note on the deliverables is centred across the page.
- **Team & Alumni:** the photo collage at the top and the Legacy Timeline are removed. The Alumni part opens with "Built at IIT Bombay. Carried forward by generations. Meet the people who shaped ShARE." Global Leadership is two groups, Global Presidents and Regional Presidents, each a portrait with the name and only the year.

## Done from the brief

- One green, `#00C782`, as a single token in both themes. Light and dark themes are switched from a moon / sun control at the far right of the header, with dark as the default. The choice is remembered.
- The four pillar icons are cut out of the old combined image as separate transparent PNGs (`public/images/home/pillars/`). The sentence "ShARE operates under the following pillars" is gone.
- The scrolling "Do Well Do Good" marquee is gone. Every page ends with the shared closing panel and a compact footer that carries the ShARE and UGAC logos.
- "3 inter-EN competitions" is removed from the Weekly numbers.
- The heading reads "This year's meets (2026–27)".
- Join lists three modules.
- Team & Alumni is one continuous page. The old `/team/current`, `/team/through-the-years` and `/team/alumni` addresses jump to the matching section.
- Stories stays out of the navigation until there are real articles.

## Where each part comes from

"Content doc" is *ShARE IITB Website Content Doc*, "final doc" is *share final.docx*, "HTML concept" is *ShARE IIT Bombay Web Concept.html*.

| Part of the site | Source |
|---|---|
| World map (Home, Networking) | **The team's `mapimage.jpeg`**, sent with the screenshot feedback. Shown beside the Home network heading at the team's request. |
| Liquid glass cards | **This repo**, commit "second iteration" (`.glass` + `useGlassPointer`). Not in either doc or the HTML concept. Restored and adapted for the light theme. The final doc only asks for consistent cards with "restrained hover" states. |
| Moon / sun toggle | **Final doc** 1.1: a sun/moon control in the top-right of the header, with an accessible name and a visible active state. Placed after Join ShARE at the user's request. |
| Home hero: headline + one team photo | **Final doc** 2: "a large real team/event photograph or carefully composed photo collage", plus Explore ShARE and Join ShARE buttons. The HTML concept had the team photo with no buttons; the final doc overrides that. The earlier second, inset photo was a design choice and has been removed. |
| Portrait backdrop (Team & Alumni) | **Design choice.** The supplied portraits are cut-outs; the final doc asks for "consistent crop rules" and real faces. The studio backdrop gives them one consistent setting. |
| "This year at ShARE" flow (Events, Join journey) | **HTML concept** (its Events page). Order and semesters confirmed by the team. |
| Dark default + light theme | **Final doc** 1 and 1.1 (keep the dark identity; both themes required). The HTML concept defaulted to light. |
| Four alumni voices vs five | **Content doc** and **final doc** say four; the site keeps all five at the user's request. |
| Stories hidden | **Final doc** 7.2: hide it from the navigation until there is content. |

## Notes

- **Alumni voices:** all five are kept, including Kshitiz Singhal, although the brief says four.
- **The ShARE logo** has dark lettering, so it has a lightened copy for dark backgrounds (`share-on-dark.png`). The UGAC logo uses an all-white copy (`ugac-white.png`).
- **Deep Shah's** portrait comes from `other images/deepshah.png`.
