/**
 * The ShARE year, the World Seminar, events, inter-chapter work and the
 * weekly meets. Source of truth: "ShARE IITB Website Content Doc".
 */

import { asset } from "@/lib/asset";

export type Phase = "done" | "now" | "next";

export type YearStep = {
  phase: Phase;
  label: string;
  title: string;
  note: string;
};

/** The 2026-27 year, in order, shown as the "Upcoming" flow on Events. */
export const yearFlow: YearStep[] = [
  { phase: "done", label: "Done", title: "Leadership handover", note: "2026-27 team takes over" },
  { phase: "done", label: "Done", title: "Recruitment", note: "Pre-Recruitment Challenge and selection" },
  { phase: "done", label: "Done", title: "Introductory meet", note: "Junior Members join their Expertise Networks" },
  { phase: "now", label: "You are here", title: "Weekly meets", note: "Skill sessions, speakers and inter-EN competitions" },
  { phase: "next", label: "Upcoming", title: "Deliverables review", note: "Issue trees and strategic presentations" },
];

export const worldSeminar = {
  eyebrow: "Flagship · Global",
  title: "World Seminar",
  body: [
    "Every year, ShARE organizes a global event: the World Seminar where ShARE students can get together around ShARE’s mission – do well do good. During those events, we like to confront the experience of world leaders with the fresh ideas and aspirations of energetic and bright students. Students can meet Global Leaders, interact together and collaborate on projects with other students from different countries.",
    "ShARE has organized more than 10 such global events in the past in Beijing, Shanghai, Seoul, Porto, Bangalore, Delhi, and our own IIT Bombay in 2013 and 2017.",
  ],
  cities: ["Beijing", "Shanghai", "Seoul", "Porto", "Bangalore", "Delhi", "IIT Bombay 2013", "IIT Bombay 2017"],
};

export type EventItem = {
  title: string;
  /** Used by the year filter. */
  year: string;
  /** Shown only where the write-up states a date. */
  date?: string;
  /** Speaker or format, under the title. */
  who: string;
  /** One line for the card; the full write-up opens on click. */
  line: string;
  /** Path under public/images — absent means a placeholder frame. */
  image?: string;
  /** What the placeholder frame should become. */
  photo: string;
  /** The event's Instagram post, where the doc links one. */
  instagram?: string;
  body: string[];
};

/** Newest first, in the doc's order. */
export const events: EventItem[] = [
  {
    title: "Pre-Recruitment MasterTalk with Samee Hanay",
    year: "2026-27",
    date: "14 July 2026",
    who: "Samee Hanay, Founder of powersmy.biz",
    line: "The speaker session and official briefing that opened the Pre-Recruitment Challenge 2026.",
    image: "events/mastertalk-samee-hanay.jpg",
    instagram: "https://www.instagram.com/p/Dav8cgAT4qG/",
    photo: "Event poster",
    body: [
      "On July 14, 2026, ShARE IIT Bombay kicked off its Pre-Recruitment Challenge 2026 with the Pre-Recruitment MasterTalk, a speaker session for curious minds and future leaders, featuring Samee Hanay, Founder of powersmy.biz.",
      "Samee leads an applied AI lab that builds systems to help businesses act with clarity and empathy at scale. A former Strategic Operator at First Meridian Consulting, he has worked with more than 50 GenAI startups on early-stage fundraising and go-to-market strategy. In the session, he shared insights from his journey across AI, investing, strategy, operations and startup building.",
      "The MasterTalk also served as the official briefing for the challenge. Participating teams were taken through the problem statement and what was expected of them, followed by a live Q&A with Samee. The top two teams of the challenge earn exciting prizes and direct entry to the final round of ShARE IIT Bombay’s recruitment.",
    ],
  },
  {
    title: "Meet the Leader Session with Mustafa Ghouse and Global Shapers Mumbai",
    year: "2025-26",
    date: "24 March 2026",
    who: "Mustafa Ghouse, Centre Court Capital · Purushottam Kaushik, WEF C4IR India",
    line: "India’s Growth Story in the New World Order: AI, Impact, and Sports Investment.",
    image: "events/meet-the-leader.jpg",
    instagram: "https://www.instagram.com/p/DWRR0ICjAFl/",
    photo: "Event photo",
    body: [
      "On March 24, 2026, ShARE IIT Bombay joined hands with the Mumbai Hub of the Global Shapers Community, an initiative of the World Economic Forum, and Nine Spot Seven to host an edition of the Meet the Leader series, themed “India’s Growth Story in the New World Order: AI, Impact, and Sports Investment”.",
      "The evening opened with a keynote by Purushottam Kaushik, Head of the Centre for the Fourth Industrial Revolution (C4IR) India at the World Economic Forum. He took the audience through how emerging technologies are reshaping industries, and what responsible, inclusive adoption of AI and Fourth Industrial Revolution technologies means for India.",
      "This was followed by a fireside chat with Mustafa Ghouse, Founder and General Partner at Centre Court Capital. Mustafa traced his journey from representing India on the tennis court to building JSW Sports and Centre Court Capital, which invests at the frontier of sport, fitness, wellness and gaming. His candid account made for an inspiring evening, and the conversations carried on long after the session ended.",
    ],
  },
  {
    title: "A Day in the Life of a Private Equity Analyst",
    image: "events/pe-analyst.webp",
    year: "2022-23",
    who: "Naman Narang, Blackstone",
    line: "A former LUM on the niche world of private equity.",
    photo: "Session photo",
    body: [
      "Our junior members got a glimpse into the corporate world as we invited Naman Narang to talk about ‘A Day in the Life of a Private Equity Analyst’. Naman is a former LUM at ShARE IITB, an IITB alum from the class of ’22, and is currently a Private Equity Analyst at Blackstone Inc.",
      "Talking about his experiences, Naman provided a holistic understanding among our members about the niche world of private equity and how he gets to deliver value worth thousands of crores! The session was highly interactive and replete with insightful conversations between our members and Naman.",
    ],
  },
  {
    title: "A Day in the Life of a Consultant",
    image: "events/consultant.webp",
    year: "2022-23",
    who: "Mrigank Mahajan, Strategy&",
    line: "Consulting life, and the challenges that come with it.",
    photo: "Session photo",
    body: [
      "Our junior members got a glimpse into the corporate world as ShARE IIT Bombay invited Mrigank Mahajan to talk about ‘A Day in the Life of a Consultant’. Mrigank is an IITB alum from the class of 2020 and is currently an Associate with Strategy&.",
      "Talking about his experiences, Mrigank provided deep insights into the consulting life and how he deals with various challenges accompanying it. The session was highly interactive and filled with learning as our members had candid conversations with Mrigank!",
    ],
  },
  {
    title: "The CEO Way",
    image: "events/ceo-way.webp",
    year: "Older",
    who: "Archit Nanda, Founder and CEO, CoinMint",
    line: "“Learn to fall in love with the problem, not your solution.”",
    photo: "Event poster",
    body: [
      "“Learn to fall in love with the problem, not your solution.”",
      "As part of our pre-recruitment activities, ShARE IIT Bombay conducted a session taken by IITB alumnus from the class of ’21, Archit Nanda, Founder and CEO, CoinMint. In the session, Archit shared his experiences with starting up, and how one should learn the importance of the problem itself. The session was well appreciated by enthusiastic participants as IITB students stayed engaged and inquisitive.",
      "It was followed by a problem-solving challenge for participants to don a CEO’s hat, apply leadership and problem-solving techniques and come up with exciting solutions with a Do Well Do Good mindset.",
    ],
  },
  {
    title: "Acing Case Prep",
    image: "events/acing-case-prep.webp",
    year: "Older",
    who: "Tanul Gupta, BCG · Siddhant Nahata, McKinsey & Co.",
    line: "A two-session deep dive into cracking consulting cases.",
    photo: "Event poster",
    body: [
      "ShARE IIT Bombay provided an exciting opportunity for its members to deep dive into preparing for consulting case studies through the two-session event “Acing Case Prep”.",
      "The interactive sessions were conducted by Tanul Gupta, an Incoming Associate at BCG and a former member of ShARE, who took up Market Entry and Profitability cases, followed by Siddhant Nahata, a former intern at NRI & Incoming BA at McKinsey & Co. for the second session, taking up unconventional cases and pricing.",
      "The exclusive sessions were super interactive and saw engaging case cracking by the attendees. They made sure to address all queries and align students’ approach toward efficient problem solving.",
    ],
  },
  {
    title: "Innovation By Design Thinking",
    image: "events/design-thinking.webp",
    year: "2021-22",
    who: "Chandra Maloo, CRED",
    line: "A speaker session and a design-thinking problem-solving competition.",
    photo: "Event poster",
    body: [
      "Our first event of the year 2021-22 was a pre-recruitment event consisting of a guest speaker session and a problem-solving competition involving principles of design thinking.",
      "The interactive session was conducted by Mr. Chandra Maloo, alumni from the CSE batch of ’17. He is currently working as a Product Manager at CRED and has also worked with Samsung Electronics, South Korea, as a Technical Project Manager.",
      "The competition that followed required students in teams of a maximum of three to apply the concepts and learn real-life problem-solving.",
    ],
  },
  {
    title: "Paisa, Parliament, and Policy",
    image: "events/paisa-parliament-policy.webp",
    year: "Older",
    who: "Simulation game",
    line: "Run a country in crisis: the one with the most long-term growth wins.",
    photo: "Game photo",
    body: [
      "Paisa, Parliament, and Policy is a simulation game to test strategy making and leadership skills. Participants used the concepts of game theory and their intuition as to what an ideal government should do with its policy-making and budget allocation to run their country efficiently.",
      "This epic battle had each team as an acting government of a third-world country. They are given a situation where you would be to make appropriate decisions. The game based on pure logic requires participants to try to optimize the resources with them to take their empires to prosperity. The country with maximum long-term growth wins.",
    ],
  },
  {
    title: "La Guerre",
    image: "events/la-guerre.webp",
    year: "Older",
    who: "With Energy Club IITB and Avenues, SJMSOM",
    line: "A trading game that drew more than 150 participants.",
    photo: "Game photo",
    body: [
      "La Guerre, conducted in association with Energy Club IITB was organized in collaboration with Avenues, the annual business festival of SJMSOM. This collaboration resulted in more than 150 participants for the game.",
      "The game simulated a market where different participants had different resources and needed to acquire some more resources from other teams. The participants had to interact with other teams and trade materials to maximize their wealth. It was a close competition and some of the teams did extremely well in the final round of asset valuation.",
    ],
  },
];

export const eventYears = ["All", "2026-27", "2025-26", "2022-23", "2021-22", "Older"];

/* ---------------- networking ---------------- */

export const networkingIntro = [
  "ShARE IIT Bombay provides the golden opportunity to widen and establish a network across institutions and countries. We organize insightful alumni-student interactive sessions, where you can connect with working professionals who have graduated from the program or the institution. Interacting and collaborating with other chapters of ShARE is also possible.",
  "ShARE is present in the top universities of the world like Oxford, Cambridge, HEC Paris, Berkeley, University of Amsterdam. In India, ShARE is present in some of the top IITs and IIMs such as IITB, IITD, IITM, IITK, IIM A, IIM B, IIM C, and many more.",
];

export const panIndia = {
  eyebrow: "2021-22",
  body: "In the year 2021-22, we formed a pan India partnership with ShARE chapters at BITS Goa, IIT Madras, IIT Roorkee, IIT-BHU, BITS Pilani, and SRCC. Through this tie-up, we aspire to improve the exposure of ShARE students via live guest lectures, case competitions, buddy case interviews... and more!",
  graphic: asset("images/networking/pan-india.webp"),
  chapters: ["BITS Goa", "IIT Madras", "IIT Roorkee", "IIT-BHU", "BITS Pilani", "SRCC"],
};

export type Collab = { title: string; date: string; with: string; body: string; image?: string };

/** Newest first. */
export const collabs: Collab[] = [
  {
    title: "Inter-Chapter Group Discussion (2nd edition)",
    image: asset("images/networking/igd-2nd-edition.webp"),
    date: "9 Mar 2023",
    with: "ShARE IIT BHU · ShARE IIT Kharagpur",
    body: "We collaborated with ShARE IIT BHU and ShARE IIT Kharagpur, to organise the second edition of the Inter-Chapter Group Discussion. It aimed at promoting intellectual engagement and cultural exchange among students of different chapters! The event saw a participation of more than 50 junior and senior members from the 3 chapters and successfully provided a platform for participants to share their ideas and perspectives. Harshil Khatri, Anushka Nalawade and Mukul Hatekar from IIT Bombay were adjudged among the top performers.",
  },
  {
    title: "ShARE IIT Bombay x ShARE BITS Goa",
    image: asset("images/networking/bits-goa.webp"),
    date: "19 Jan 2023",
    with: "ShARE BITS Goa",
    body: "ShARE IIT Bombay collaborated with ShARE BITS Goa on a riveting team-based game ‘Paisa Parliament Policy’! As part of the strategic game, ShARE members came together in teams to discuss the fate and budget of a country which is facing crises in some or other aspects of national growth. As upcoming leaders, members needed to ensure an equitable and well-thought allocation of budgets based on the current situation of the country. With countries the world over, including Brazil, Japan, UK and Mexico, and verticals like healthcare, education, defence, the session was well-received while being filled with learning and networking!",
  },
  {
    title: "#4: Investment Banking: Breaking into the sector",
    image: asset("images/networking/investment-banking.webp"),
    date: "30 Oct 2021",
    with: "Hosted by ShARE SRCC",
    body: "ShARE SRCC hosted Harish Menon, CEO of H-Zone Capital for the Industrial Talk and Networking session on investment banking under the ShARE collaboration with chapters across India. Mr. Menon explained in detail about the wide-ranging pool of financial services and its intricacies. He presented the opportunities and mentored students on how to break into the sector. It was a privilege to gain knowledge and expertise from such an experienced individual.",
  },
  {
    title: "#3: Inter-chapter Group Discussion",
    date: "3 Oct 2021",
    with: "ShARE IIT BHU",
    body: "ShARE IIT Bombay and ShARE IIT BHU conducted an inter-chapter group discussion as an opportunity to facilitate a healthy exchange of thoughts and ideas among the members as well as to network among themselves. When we learn together, we learn better. Every GD room was moderated by various esteemed senior members/alumni of the participating chapters and had an engaging set of discussions. The senior members were Anesh Srivastav, Chirag Goyle, Dhir Priyam Singh, Khushi G., Mohammed KM, Sivasubramaniyan Sivanandan, Vikram Mehta, and Yash Bohra.",
  },
  {
    title: "#2: Venture Capital 101",
    image: asset("images/networking/vc-101.webp"),
    date: "2 Sep 2021",
    with: "ShAREing guest lecture series",
    body: "ShARE IIT Bombay organized the second networking event as part of the pan India partnership. The guest lecture series, ShAREing had Akshay Agarwal from Sequoia Capital providing deep insight into Venture Capital as an industry and a career. An IIT Bombay alumnus of the 2017 batch, Akshay is presently associated with Sequoia Capital as an Investment Analyst. He focussed on the basics of Venture Capital while also making it interactive. With BYJU’s as an example, the student got a chance to ponder on the various metrics a VC would take into consideration while investing.",
  },
  {
    title: "#1: Not Another Intro to Consulting",
    image: asset("images/networking/intro-to-consulting.webp"),
    date: "7 Aug 2021",
    with: "Organised by ShARE BITS Goa",
    body: "BITS Goa organized the maiden guest lecture with Harika Kothapalli, ShARE IIM Indore Alumni, and Unnati Mahajan, ShARE IIM Calcutta Alumni. They hosted an interactive session on making issue trees, taking the example of vaccine availability in India. They also talked about their experience at ShARE and guided on professional development.",
  },
];

/* ---------------- weekly sessions ---------------- */

/** How the meets work. */
export const meetFormat = [
  {
    title: "Six Expertise Networks",
    body: "Our 30 Junior Members work in six Expertise Networks: Inclusive Product, Inclusive Job, Digital Transformation, Climate Change, Circular Economy and Purpose Led. Each network has five Junior Members and is led by an EN Head, who guides them through their deliverables and the activities at every meet.",
  },
  {
    title: "Learn it, then use it",
    body: "Most meets pair a skill session or a guest speaker with a hands-on activity, so members apply what they learn in the same meet.",
  },
  {
    title: "Inter-EN competitions",
    body: "Through the year, the networks go head to head in debates, live build sprints and pitch battles, building team spirit and a culture of healthy competition.",
  },
];

export type Meet = { title: string; tag: string; image: string; body: string };

/** This year's meets, 2026-27, newest first. */
export const meets: Meet[] = [
  {
    title: "Resume Making Session",
    tag: "Session",
    image: "weekly/resume-making.jpg",
    body: "A session exclusively for our Junior Members on how to build a strong resume, and on the steps to take now towards their career goals.",
  },
  {
    title: "ShARE Tank",
    tag: "Inter-EN competition",
    image: "weekly/share-tank.jpg",
    body: "ShARE’s own take on Shark Tank. Each Expertise Network developed its own start-up idea, built the product or service model and the revenue model behind it, and pitched to a panel of “sharks”: the Leadership Team and Senior Members.",
  },
  {
    title: "Inter-EN Debate",
    tag: "Inter-EN competition",
    image: "weekly/inter-en-debate.jpg",
    body: "The six Expertise Networks were paired up for three debates, each one sharp, spirited and intellectually stimulating.",
  },
  {
    title: "Capital Strategy for Deep Tech Founders, with Saurabh Singh",
    tag: "Speaker session",
    image: "weekly/capital-strategy.jpg",
    body: "Mr. Saurabh Singh of Y-Point VC Fund led an interactive session on how deep tech founders should think about funding. He mapped the full range of options, from grants and incubation to angels, seed and growth VC, strategic capital and venture debt, and explained how to sequence capital to the risk being retired. Drawing on examples such as Atomberg, ideaForge, ImmunoACT and Skyroot, he also covered how a VC fund makes money, what investors underwrite, and the most common fundraising mistakes.",
  },
  {
    title: "Zero to Demo Day",
    tag: "Inter-EN competition",
    image: "weekly/zero-to-demo-day.jpg",
    body: "How do you go from an idea to a working demo in an hour? A Senior Member introduced Junior Members to product ideation, pitch deck creation and fast prototyping using Claude: starting from the team’s shared strengths, trying to invalidate an idea before building it, a nine-part pitch deck canvas and a good-design checklist. Then came a 60-minute live sprint in which each Expertise Network built a product idea, a pitch and a working prototype.",
  },
  {
    title: "Guesstimates, MECE and the Business Model Canvas",
    tag: "Skill session",
    image: "weekly/guesstimates-bmc.jpg",
    body: "Junior Members learned how to approach guesstimates and structure problems the MECE way, and put both into practice straight away. They were also introduced to ShARE Global’s learning modules and a curated list of case competitions running through the year. Manglam Kartik, a fourth-year IIT Bombay student, then took a session on the Business Model Canvas, walking through its nine building blocks with case studies of Zomato and Instagram. To close, each Expertise Network was given a problem statement, built a Business Model Canvas for a company solving it, and presented it to the room.",
  },
  {
    title: "ShARing is Pairing: the Introductory Meet",
    tag: "Speaker session",
    image: "weekly/sharing-is-pairing.jpg",
    body: "The year’s first meet brought all Junior and Senior Members together for the first time. It opened with “ShARing is Pairing”, an icebreaker in which members paired up, spent ten minutes getting to know each other, and then took the stage to pitch their partner. Mr. Gaurav Shah, Founder & Managing Partner of Arete Ventures, then gave Junior Members a first look at entrepreneurship and venture capital.",
  },
];

/** The three individual deliverables every Junior Member works on. */
export const deliverables = [
  {
    title: "Do Well Do Good Slide",
    does: "Pick a company or start-up that fits the Do Well Do Good philosophy and capture it on a single slide: its background, its product or service, and how it meets the DWDG criteria for five stakeholders: customers, employees, government, society and the value chain.",
    builds: "Concise one-page communication, and judging a business on social impact as well as commercial success.",
  },
  {
    title: "Issue Tree",
    does: "Take a topic linked to your Expertise Network, research it independently, break the central question into mutually exclusive, collectively exhaustive sub-issues, and test a hypothesis for each against sourced evidence.",
    builds: "Structured problem solving, MECE thinking, hypothesis-driven analysis and research: the foundations of case solving and consulting.",
  },
  {
    title: "Strategic Presentation",
    does: "Turn the issue tree into a presentation of eight content slides, plus a title slide, an executive summary and a closing slide, and present it.",
    builds: "Storytelling with data, a crisp executive summary, a logical flow from insight to recommendation, slide design, and defending conclusions with confidence.",
  },
];

/** Kept for the Stories page, which retells it. */
export const luBattle = {
  year: "2022-23",
  title: "The Battle of the Learning Units",
  rounds: ["Problem Solving Challenge", "The Debate", "ShARE Tank"],
  winner: "Team Mobility, first in the Inter-LU Championship.",
};
