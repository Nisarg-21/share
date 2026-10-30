/** The ShARE year, the World Seminar, past events, inter-chapter work. */

export type Phase = "done" | "now" | "next";

export type YearStep = {
  phase: Phase;
  label: string;
  title: string;
  note: string;
};

/** "This year at ShARE" — the horizontal flow on the home page. */
export const yearFlow: YearStep[] = [
  {
    phase: "done",
    label: "Done",
    title: "Leadership handover",
    note: "2026-27 team takes over",
  },
  {
    phase: "now",
    label: "You are here",
    title: "Recruitment",
    note: "Information session, application, selection",
  },
  {
    phase: "next",
    label: "Upcoming",
    title: "Orientation",
    note: "New junior members join Learning Units",
  },
  {
    phase: "next",
    label: "Upcoming",
    title: "Weekly sessions",
    note: "Inter-LU competitions through the year",
  },
  {
    phase: "next",
    label: "Upcoming",
    title: "Inter-chapter events",
    note: "With ShARE chapters across India",
  },
];

export const worldSeminar = {
  eyebrow: "Flagship · Global",
  title: "World Seminar",
  body: [
    "Every year, ShARE organizes a global event: the World Seminar where ShARE students can get together around ShARE’s mission– do well do good. Students can meet Global Leaders, interact together and collaborate on projects with other students from different countries.",
    "ShARE has organized more than 10 such global events in the past in Beijing, Shanghai, Seoul, Porto, Bangalore, Delhi, and our own IIT Bombay in 2013 and 2017.",
  ],
  cities: [
    "Beijing",
    "Shanghai",
    "Seoul",
    "Porto",
    "Bangalore",
    "Delhi",
    "IIT Bombay 2013",
    "IIT Bombay 2017",
  ],
};

export type EventItem = {
  title: string;
  year: string;
  date: string;
  who: string;
  photo: string;
  body: string[];
};

export const events: EventItem[] = [
  {
    title: "A Day in the Life of a Private Equity Analyst",
    year: "2022-23",
    date: "30 March 2023",
    who: "Naman Narang, Blackstone",
    photo: "Session photo",
    body: [
      "On March 30, 2023, our junior members got a glimpse into the corporate world as we invited Naman Narang to talk about ‘A Day in the Life of a Private Equity Analyst’. Naman is a former LUM at ShARE IITB, an IITB alum from the class of ’22, and is currently a Private Equity Analyst at Blackstone Inc.",
      "Talking about his experiences, Naman provided a holistic understanding among our members about the niche world of private equity and how he gets to deliver value worth thousands of crores! The session was highly interactive and replete with insightful conversations between our members and Naman.",
    ],
  },
  {
    title: "A Day in the Life of a Consultant",
    year: "2022-23",
    date: "8 September 2022",
    who: "Mrigank Mahajan, Strategy&",
    photo: "Session photo",
    body: [
      "On September 8, 2022, our junior members got a glimpse into the corporate world as ShARE IIT Bombay invited Mrigank Mahajan to talk about ‘A Day in the Life of a Consultant’. Mrigank is an IITB alum from the class of 2020 and is currently an Associate with Strategy&.",
      "Talking about his experiences, Mrigank provided deep insights into the consulting life and how he deals with various challenges accompanying it. The session was highly interactive and filled with learning as our members had candid conversations with Mrigank!",
    ],
  },
  {
    title: "The CEO Way",
    year: "Older",
    date: "Pre-recruitment",
    who: "Archit Nanda, CoinMint",
    photo: "Event poster",
    body: [
      "“Learn to fall in love with the problem, not your solution.”",
      "As part of our pre-recruitment activities, ShARE IIT Bombay conducted a session taken by IITB alumnus from the class of ’21, Archit Nanda, Founder and CEO, CoinMint. In the session, Archit shared his experiences with starting up, and how one should learn the importance of the problem itself.",
      "It was followed by a problem-solving challenge for participants to don a CEO’s hat, apply leadership and problem-solving techniques and come up with exciting solutions with a Do Well Do Good mindset.",
    ],
  },
  {
    title: "Acing Case Prep",
    year: "Older",
    date: "Two sessions",
    who: "Tanul Gupta, BCG · Siddhant Nahata, McKinsey & Co.",
    photo: "Event poster",
    body: [
      "ShARE IIT Bombay provided an exciting opportunity for its members to deep dive into preparing for consulting case studies through the two-session event “Acing Case Prep”.",
      "The interactive sessions were conducted by Tanul Gupta, an Incoming Associate at BCG and a former member of ShARE, who took up Market Entry and Profitability cases, followed by Siddhant Nahata, a former intern at NRI & Incoming BA at McKinsey & Co. for the second session, taking up unconventional cases and pricing.",
    ],
  },
  {
    title: "Design thinking challenge",
    year: "2021-22",
    date: "Pre-recruitment, 2021-22",
    who: "Chandra Maloo, CRED",
    photo: "Event poster",
    body: [
      "Our first event of the year 2021-22 was a pre-recruitment event consisting of a guest speaker session and a problem-solving competition involving principles of design thinking.",
      "The interactive session was conducted by Mr. Chandra Maloo, alumni from the CSE batch of ’17. He is currently working as a Product Manager at CRED and has also worked with Samsung Electronics, South Korea, as a Technical Project Manager.",
      "The competition that followed required students in teams of a maximum of three to apply the concepts and learn real-life problem-solving.",
    ],
  },
  {
    title: "Paisa, Parliament, and Policy",
    year: "Older",
    date: "Strategy game",
    who: "Simulation game",
    photo: "Game photo",
    body: [
      "Paisa, Parliament, and Policy is a simulation game to test strategy making and leadership skills. Participants used the concepts of game theory and their intuition as to what an ideal government should do with its policy-making and budget allocation to run their country efficiently.",
      "Each team acted as the government of a developing country facing a crisis, and had to make the right decisions. The country with maximum long-term growth wins.",
    ],
  },
  {
    title: "La Guerre",
    year: "Older",
    date: "With Energy Club IITB and Avenues, SJMSOM",
    who: "150+ participants",
    photo: "Game photo",
    body: [
      "La Guerre, conducted in association with Energy Club IITB was organized in collaboration with Avenues, the annual business festival of SJMSOM. This collaboration resulted in more than 150 participants for the game.",
      "The game simulated a market where different participants had different resources and needed to acquire some more resources from other teams. The participants had to interact with other teams and trade materials to maximize their wealth.",
    ],
  },
];

export const eventYears = ["All", "2022-23", "2021-22", "Older"];

/* ---------------- networking ---------------- */

export const networkingIntro =
  "ShARE IIT Bombay provides the golden opportunity to widen and establish a network across institutions and countries. We organize insightful alumni-student interactive sessions, where you can connect with working professionals who have graduated from the program or the institution. Interacting and collaborating with other chapters of ShARE is also possible.";

export const panIndia = {
  eyebrow: "Pan-India partnership · 2021-22",
  body: "In the year 2021-22, we have formed a pan India partnership with ShARE chapters at BITS Goa, IIT Madras, IIT Roorkee, IIT-BHU, BITS Pilani, and SRCC. Through this tie-up, we aspire to improve the exposure of ShARE students via live guest lectures, case competitions, buddy case interviews and more.",
  chapters: [
    "BITS Goa",
    "IIT Madras",
    "IIT Roorkee",
    "IIT-BHU",
    "BITS Pilani",
    "SRCC",
  ],
};

export type Collab = { title: string; date: string; with: string; body: string };

export const collabs: Collab[] = [
  {
    title: "Inter-Chapter Group Discussion, 2nd edition",
    date: "9 March 2023",
    with: "ShARE IIT BHU · ShARE IIT Kharagpur",
    body: "We collaborated with ShARE IIT BHU and ShARE IIT Kharagpur to organise the second edition of the Inter-Chapter Group Discussion, promoting intellectual engagement and cultural exchange among students of different chapters. More than 50 junior and senior members took part. Harshil Khatri, Anushka Nalawade and Mukul Hatekar from IIT Bombay were adjudged among the top performers.",
  },
  {
    title: "ShARE IIT Bombay x ShARE BITS Goa",
    date: "19 January 2023",
    with: "ShARE BITS Goa",
    body: "A team-based game, ‘Paisa Parliament Policy’. Members discussed the fate and budget of a country facing crises, ensuring an equitable and well-thought allocation of budgets across countries like Brazil, Japan, UK and Mexico and verticals like healthcare, education and defence.",
  },
  {
    title: "#4 Investment Banking: Breaking into the sector",
    date: "30 October 2021",
    with: "Hosted by ShARE SRCC",
    body: "Harish Menon, CEO of H-Zone Capital, explained the wide-ranging pool of financial services, presented the opportunities and mentored students on how to break into the sector.",
  },
  {
    title: "#3 Inter-chapter Group Discussion",
    date: "3 October 2021",
    with: "ShARE IIT BHU",
    body: "A healthy exchange of thoughts and ideas, with every GD room moderated by senior members and alumni: Anesh Srivastav, Chirag Goyle, Dhir Priyam Singh, Khushi G., Mohammed KM, Sivasubramaniyan Sivanandan, Vikram Mehta and Yash Bohra.",
  },
  {
    title: "#2 Venture Capital 101",
    date: "2 September 2021",
    with: "ShAREing guest lecture series",
    body: "Akshay Agarwal of Sequoia Capital, an IIT Bombay alumnus of the 2017 batch, gave deep insight into Venture Capital as an industry and a career, using BYJU’s as an example of the metrics a VC considers.",
  },
  {
    title: "#1 Not Another Intro to Consulting",
    date: "7 August 2021",
    with: "Organised by ShARE BITS Goa",
    body: "Harika Kothapalli (ShARE IIM Indore alumni) and Unnati Mahajan (ShARE IIM Calcutta alumni) ran an interactive session on making issue trees, using vaccine availability in India as the example.",
  },
];

/* ---------------- weekly sessions ---------------- */

export const luBattle = {
  year: "2022-23",
  title: "The Battle of the Learning Units",
  strapline: "Competition makes us Faster, Collaboration makes us Better.",
  body: "The 6 learning units at ShARE battled out through the year in multiple competitions to get the top spot in the Inter-LU Leaderboard.",
  rounds: ["Problem Solving Challenge", "The Debate", "ShARE Tank"],
  winner: "Team Mobility, first in the Inter-LU Championship.",
};

export const monthlyRecap = {
  month: "August 2021",
  weeks: [
    { week: "Week 1", what: "Do Well Do Good Group Discussion" },
    { week: "Week 2", what: "Market Sizing and Market Entry" },
    { week: "Week 3", what: "Inter-LU Competition" },
    { week: "Week 4", what: "Team Building activity" },
  ],
};
