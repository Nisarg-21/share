/** Leadership, structure, alumni and the ShARE Global roles held from IITB. */

export type Leader = { name: string; role: string; linkedin?: string };

export const leaders: Leader[] = [
  { name: "Mridul Gopalia", role: "President" },
  { name: "Shreyas Kamble", role: "President" },
  { name: "Ishika Rawat", role: "Vice President, Internal Affairs" },
  { name: "Shreya Agrawal", role: "Vice President, Communications" },
  { name: "Ryan D’Souza", role: "Vice President, Corporate Relations & RAW" },
  { name: "Ritesh Srivastava", role: "Vice President, Events" },
];

/** Drawn as a diagram rather than an image, so it can be updated every year. */
export const structure = [
  {
    tier: "Presidents",
    people: "Mridul Gopalia · Shreyas Kamble",
    nodes: ["Mridul Gopalia", "Shreyas Kamble"],
  },
  {
    tier: "Vice Presidents",
    people: "Four portfolios",
    nodes: [
      "VP Internal Affairs — Ishika Rawat",
      "VP Communications — Shreya Agrawal",
      "VP Corporate Relations & RAW — Ryan D’Souza",
      "VP Events — Ritesh Srivastava",
    ],
  },
  {
    tier: "Learning Units",
    people: "6 teams, each with a Learning Unit Manager",
    nodes: ["LU 1", "LU 2", "LU 3", "LU 4", "LU 5", "LU 6"],
  },
  {
    tier: "Junior Members",
    people: "About 24 recruited each year",
    nodes: [],
  },
];

export const teamYears = ["2026-27", "2025-26", "2024-25"];

/** Presidents and Vice Presidents since 2011, newest year first. */
export const alumni: { year: string; people: { name: string; roles: string }[] }[] = [
  {
    year: "2025-26",
    people: [
      { name: "Khushajh Verma", roles: "President (2025-26)" },
      { name: "Vedant Yadav", roles: "President (2025-26)" },
    ],
  },
  {
    year: "2024-25",
    people: [
      { name: "Alaukik Varma", roles: "President (2024-25)" },
      { name: "Harshil Khatri", roles: "President (2024-25)" },
      { name: "Deep Shah", roles: "Vice President (2024-25)" },
      { name: "Bhumisha Jaiswal", roles: "Vice President (2024-25)" },
    ],
  },
  {
    year: "2023-24",
    people: [
      { name: "Aryaman Bansal", roles: "President (2023-24)" },
      { name: "Aditya Wankhede", roles: "President (2023-24)" },
      { name: "Vinankara Joshi", roles: "Vice President (2023-24)" },
    ],
  },
  {
    year: "2022-23",
    people: [
      { name: "Anuj Agrawal", roles: "President (2022-23)" },
      { name: "Shadan Shafquat", roles: "President (2022-23)" },
      { name: "Gautam Tanwar", roles: "Vice President (2022-23)" },
      { name: "Meghna Kataria", roles: "Vice President (2022-23)" },
      { name: "Bhavya Jain", roles: "Vice President (2022-23)" },
    ],
  },
  {
    year: "2021-22",
    people: [
      { name: "Mohammed KM", roles: "President (2021-22)" },
      { name: "Dhir Priyam Singh", roles: "President (2021-22)" },
      {
        name: "Tejal Pawar",
        roles: "President (2021-22) · Vice President (2020-21)",
      },
      { name: "Shashank Gupta", roles: "Vice President (2021-22)" },
      { name: "Novashree Samantaray", roles: "Vice President (2021-22)" },
    ],
  },
  {
    year: "2020-21",
    people: [
      { name: "Raj Savla", roles: "President (2020-21)" },
      { name: "Kshitiz Singhal", roles: "President (2020-21)" },
      { name: "Siddhesh Biyani", roles: "Vice President (2020-21)" },
      { name: "Mehreen Akmal", roles: "Vice President (2020-21)" },
    ],
  },
  {
    year: "2019-20",
    people: [{ name: "Anuj Jain", roles: "Vice President (2019-20)" }],
  },
  {
    year: "2018-19",
    people: [
      {
        name: "Divyanshu Solanki",
        roles: "President (2018-20) · South (East) Asia President (2018-19)",
      },
      { name: "Abhishek Behl", roles: "President (2018-19)" },
    ],
  },
  {
    year: "2017-18",
    people: [
      {
        name: "Siddhi Kasliwal",
        roles: "President (2016-18) · Vice President (2015-16)",
      },
      { name: "Rishav Goel", roles: "Vice President (2017-18)" },
    ],
  },
  {
    year: "2016-17",
    people: [
      { name: "Rishav Jain", roles: "President (2016-17)" },
      {
        name: "Aman Verma",
        roles:
          "Global President (2017) · South Asia President (2016-17) · President (2015-16) · Vice President (2015)",
      },
    ],
  },
  {
    year: "2015-16",
    people: [
      { name: "Kunal Bhatt", roles: "President (2016) · Vice President (2015-16)" },
      {
        name: "Aniruddh Shrivastava",
        roles:
          "South Asia President (2015-16) · President (2015) · Vice President (2014-15)",
      },
    ],
  },
  {
    year: "2014-15",
    people: [{ name: "Varshul Mittal", roles: "President (2014-15)" }],
  },
  {
    year: "2013-14",
    people: [
      { name: "Deeksha Sinha", roles: "President (2013-14)" },
      {
        name: "Rahul Mallapur",
        roles: "Global President (2013-14) · Vice President (2013-14)",
      },
    ],
  },
  {
    year: "2011-13",
    people: [
      { name: "Rahul Shankar Bhardwaj", roles: "Founding President (2011-13)" },
      { name: "Prateek Chaplot", roles: "Vice President (2011-12)" },
    ],
  },
];

/** From IIT Bombay to ShARE Global. */
export const globalRoles = [
  { name: "Rahul Mallapur", role: "Global President, 2013-14" },
  {
    name: "Aman Verma",
    role: "Global President, 2017 · South Asia President, 2016-17",
  },
  { name: "Aniruddh Shrivastava", role: "South Asia President, 2015-16" },
  { name: "Divyanshu Solanki", role: "South (East) Asia President, 2018-19" },
];

/** Alumni testimonials, shown as a slider. */
export const voices = [
  {
    name: "Raj Savla",
    role: "Former President, ShARE IITB · Product Manager at Truva",
    quote:
      "ShARE has given me access to invaluable resources in terms of content as well as people when we talk about its global presence in several country’s top universities. The perspective change I obtained as a part of ShARE has been phenomenal to my professional career.",
  },
  {
    name: "Siddhesh Biyani",
    role: "Former VP, ShARE IITB · Business Operations at OpenFX",
    quote:
      "ShARE has provided me with crucial exposure and skills that have helped me gain an edge in every facet of life. Needless to say, the DWDG ideology has to be the motto of the future, and that’s what ShARE is doing, creating the future!",
  },
  {
    name: "Aniket Sengar",
    role: "Former Manager, ShARE IITB · Management Trainee at Flipkart, ex-Nestle",
    quote:
      "Teamwork and problem-solving skills were the foremost skills that I honed. The approach is unique, as it is a blend of both IQ and EQ. ShARE will act as a platform for enriching your skill sets while developing your personality, it is definitely worth the ride!",
  },
  {
    name: "Divyanshu Solanki",
    role: "Former President, ShARE IITB (IITB & SEA) · Product Manager at Looop",
    quote:
      "Through ShARE, I realized how leadership is not just about leading and influencing people; it is also about adapting your personality to what best helps people whom you lead. The leadership skills developed here continue to help me in different genres of life.",
  },
];
