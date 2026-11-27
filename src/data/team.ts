/**
 * Leadership, structure, alumni and the ShARE Global roles held from IITB.
 * Source of truth: "ShARE IITB Website Content Doc".
 */

import { asset } from "@/lib/asset";

export type Leader = { name: string; role: string; linkedin?: string; photo?: string };

/** Presidents first, then Vice Presidents. */
export const leaders: Leader[] = [
  { name: "Mridul Gopalia", role: "President", photo: asset("images/team/mridul-gopalia.webp") },
  { name: "Shreyas Kamble", role: "President", photo: asset("images/team/shreyas-kamble.webp") },
  { name: "Ishika Rawat", role: "Vice President, Internal Affairs", photo: asset("images/team/ishika-rawat.webp") },
  { name: "Shreya Agrawal", role: "Vice President, Communications", photo: asset("images/team/shreya-agrawal.webp") },
  { name: "Ryan D’Souza", role: "Vice President, Corporate Relations & RAW", photo: asset("images/team/ryan-dsouza.webp") },
  { name: "Ritesh Srivastava", role: "Vice President, Events", photo: asset("images/team/ritesh-srivastava.webp") },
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
    tier: "Expertise Networks",
    people: "6 networks, each led by an EN Head",
    nodes: [
      "Inclusive Product",
      "Inclusive Job",
      "Digital Transformation",
      "Climate Change",
      "Circular Economy",
      "Purpose Led",
    ],
  },
  {
    tier: "Junior Members",
    people: "30 in 2026-27, five to each network",
    nodes: [],
  },
];

/** Years with a team photo, newest first. */
export const teamYears = ["2025-26", "2024-25", "2022-23"];

type Alum = { name: string; roles: string; photo?: string; linkedin?: string };

/** Presidents and Vice Presidents since 2011, newest first, grouped as in the doc. */
export const alumni: { year: string; people: Alum[] }[] = [
  {
    year: "2025-26",
    people: [
      { name: "Khushajh Verma", roles: "President (2025-26)", photo: asset("images/alumni/khushajh-verma.webp") },
      { name: "Vedant Yadav", roles: "President (2025-26)", photo: asset("images/alumni/vedant-yadav.webp") },
    ],
  },
  {
    year: "2024-25",
    people: [
      { name: "Alaukik Varma", roles: "President (2024-25)", photo: asset("images/alumni/alaukik-varma.webp") },
      { name: "Harshil Khatri", roles: "President (2024-25)", photo: asset("images/alumni/harshil-khatri.webp") },
      { name: "Deep Shah", roles: "Vice President (2024-25)", photo: asset("images/alumni/deep-shah.webp") },
      { name: "Bhumisha Jaiswal", roles: "Vice President (2024-25)", photo: asset("images/alumni/bhumisha-jaiswal.webp") },
    ],
  },
  {
    year: "2023-24",
    people: [
      { name: "Aryaman Bansal", roles: "President (2023-24)", photo: asset("images/alumni/aryaman-bansal.webp") },
      { name: "Aditya Wankhede", roles: "President (2023-24)", photo: asset("images/alumni/aditya-wankhede.webp") },
      { name: "Vinankara Joshi", roles: "Vice President (2023-24)", photo: asset("images/alumni/vinankara-joshi.webp") },
    ],
  },
  {
    year: "2022-23",
    people: [
      { name: "Anuj Agrawal", roles: "President (2022-23)", photo: asset("images/alumni/anuj-agrawal.webp") },
      { name: "Shadan Shafquat", roles: "President (2022-23)", photo: asset("images/alumni/shadan-shafquat.webp") },
      { name: "Gautam Tanwar", roles: "Vice President (2022-23)", photo: asset("images/alumni/gautam-tanwar.webp") },
      { name: "Meghna Kataria", roles: "Vice President (2022-23)", photo: asset("images/alumni/meghna-kataria.webp") },
      { name: "Bhavya Jain", roles: "Vice President (2022-23)", photo: asset("images/alumni/bhavya-jain.webp") },
    ],
  },
  {
    year: "2021-22",
    people: [
      { name: "Mohammed KM", roles: "President (2021-22)", photo: asset("images/alumni/mohammed-km.webp") },
      { name: "Dhir Priyam Singh", roles: "President (2021-22)", photo: asset("images/alumni/dhir-priyam-singh.webp") },
      { name: "Tejal Pawar", roles: "President (2021-22); Vice President (2020-21)", photo: asset("images/alumni/tejal-pawar.webp") },
      { name: "Shashank Gupta", roles: "Vice President (2021-22)", photo: asset("images/alumni/shashank-gupta.webp") },
      { name: "Novashree Samantaray", roles: "Vice President (2021-22)", photo: asset("images/alumni/novashree-samantaray.webp") },
    ],
  },
  {
    year: "2020-21",
    people: [
      { name: "Raj Savla", roles: "President (2020-21)", photo: asset("images/alumni/raj-savla.webp") },
      { name: "Kshitiz Singhal", roles: "President (2020-21)", photo: asset("images/alumni/kshitiz-singhal.webp") },
      { name: "Siddhesh Biyani", roles: "Vice President (2020-21)", photo: asset("images/alumni/siddhesh-biyani.webp") },
      { name: "Mehreen Akmal", roles: "Vice President (2020-21)", photo: asset("images/alumni/mehreen-akmal.webp") },
    ],
  },
  {
    year: "2019-20",
    people: [{ name: "Anuj Jain", roles: "Vice President (2019-20)", photo: asset("images/alumni/anuj-jain.webp") }],
  },
  {
    year: "2018-20",
    people: [
      {
        name: "Divyanshu Solanki",
        roles: "South (East) Asia President (2018-19); President (2018-20)", photo: asset("images/alumni/divyanshu-solanki.webp")
      },
    ],
  },
  {
    year: "2018-19",
    people: [{ name: "Abhishek Behl", roles: "President (2018-19)", photo: asset("images/alumni/abhishek-behl.webp") }],
  },
  {
    year: "2017-18",
    people: [{ name: "Rishav Goel", roles: "Vice President (2017-18)", photo: asset("images/alumni/rishav-goel.webp") }],
  },
  {
    year: "2016-18",
    people: [{ name: "Siddhi Kasliwal", roles: "President (2016-18); Vice President (2015-16)", photo: asset("images/alumni/siddhi-kasliwal.webp") }],
  },
  {
    year: "2016-17",
    people: [{ name: "Rishav Jain", roles: "President (2016-17)", photo: asset("images/alumni/rishav-jain.webp") }],
  },
  {
    year: "2015-17",
    people: [
      {
        name: "Aman Verma",
        roles: "Global President (2017); South Asia President (2016-17); President (2015-16); Vice President (2015)", photo: asset("images/alumni/aman-verma.webp")
      },
    ],
  },
  {
    year: "2015-16",
    people: [{ name: "Kunal Bhatt", roles: "President (2016); Vice President (2015-16)", photo: asset("images/alumni/kunal-bhatt.webp") }],
  },
  {
    year: "2014-16",
    people: [
      {
        name: "Aniruddh Shrivastava",
        roles: "South Asia President (2015-16); President (2015); Vice President (2014-15)", photo: asset("images/alumni/aniruddh-shrivastava.webp")
      },
    ],
  },
  {
    year: "2014-15",
    people: [{ name: "Varshul Mittal", roles: "President (2014-15)", photo: asset("images/alumni/varshul-mittal.webp") }],
  },
  {
    year: "2013-14",
    people: [
      { name: "Deeksha Sinha", roles: "President (2013-14)", photo: asset("images/alumni/deeksha-sinha.webp") },
      { name: "Rahul Mallapur", roles: "Global President (2013-14); Vice President (2013-14)", photo: asset("images/alumni/rahul-mallapur.webp") },
    ],
  },
  {
    year: "2011-13",
    people: [{ name: "Rahul Shankar Bhardwaj", roles: "Founding President (2011-13)", photo: asset("images/alumni/rahul-shankar-bhardwaj.webp") }],
  },
  {
    year: "2011-12",
    people: [{ name: "Prateek Chaplot", roles: "Vice President (2011-12)", photo: asset("images/alumni/prateek-chaplot.webp") }],
  },
];

/** From IIT Bombay to ShARE Global. */
export const globalRoles = [
  { name: "Rahul Mallapur", role: "Global President, 2013-14", photo: asset("images/alumni/rahul-mallapur.webp") },
  { name: "Aman Verma", role: "Global President, 2017 · South Asia President, 2016-17", photo: asset("images/alumni/aman-verma.webp") },
  { name: "Aniruddh Shrivastava", role: "South Asia President, 2015-16", photo: asset("images/alumni/aniruddh-shrivastava.webp") },
  {
    name: "Divyanshu Solanki",
    role: "South (East) Asia President, 2018-19", photo: asset("images/alumni/divyanshu-solanki.webp")
  },
];

/** Alumni testimonials, shown as a slider on Home. */
export const voices = [
  {
    name: "Raj Savla",
    role: "Former President, ShARE IITB · Product Manager at Truva",
    photo: asset("images/alumni/raj-savla.png"),
    quote:
      "ShARE has given me access to invaluable resources in terms of content as well as people when we talk about its global presence in several country’s top universities. The perspective change I obtained as a part of ShARE has been phenomenal to my professional career.",
  },
  {
    name: "Siddhesh Biyani",
    role: "Former VP, ShARE IITB · Business Operations at OpenFX",
    photo: asset("images/alumni/siddhesh-biyani.png"),
    quote:
      "ShARE has provided me with crucial exposure and skills that have helped me gain an edge in every facet of life. Needless to say, the DWDG ideology has to be the motto of the future, and that’s what ShARE is doing, creating the future!",
  },
  {
    name: "Aniket Sengar",
    role: "Former Manager, ShARE IITB · Management Trainee at Flipkart, ex-Nestle",
    photo: asset("images/alumni/aniket-sengar.png"),
    quote:
      "Teamwork and problem-solving skills were the foremost skills that I honed. The approach is unique, as it is a blend of both IQ and EQ. ShARE will act as a platform for enriching your skill sets while developing your personality, it is definitely worth the ride!",
  },
  {
    name: "Divyanshu Solanki",
    role: "Former President, ShARE IITB (IITB & SEA) · Product Manager at Looop",
    photo: asset("images/alumni/divyanshu-solanki.png"),
    quote:
      "Through ShARE, I realized how leadership is not just about leading and influencing people; it is also about adapting your personality to what best helps people whom you lead. The leadership skills developed here continue to help me in different genres of life.",
  },
  {
    name: "Kshitiz Singhal",
    role: "Former President, ShARE IITB · Senior Associate at BCG · IIM Ahmedabad Admit",
    photo: asset("images/alumni/kshitiz-singhal.png"),
    quote:
      "ShARE was a platform that helped me develop skills much needed in the corporate world. The opportunity helped me nurture the leader inside me and the exposure to real-life case studies and projects gave me hands-on experience which helped me in my placements.",
  },
];
