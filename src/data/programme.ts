import type { IconKey } from "@/components/ui/Icon";

export type Pillar = {
  icon: IconKey;
  title: string;
  short: string;
  full: string;
};

/** The four pillars the ShARE Programme operates under. */
export const pillars: Pillar[] = [
  {
    icon: "lead",
    title: "Leadership",
    short: "Lead teams, projects and change, and practice leadership from year one.",
    full: "ShARE aims to create a new generation of leaders for the world. Students who inspire others, lead change and have a greater impact than just themselves. The best way to learn leadership is to practice it. ShARE students get the opportunity to lead teams, lead projects, teach or interact with world leaders over the course of two years.",
  },
  {
    icon: "dwdg",
    title: "Do Well, Do Good",
    short: "Business thinking that does good for society, built into every project.",
    full: "The mission of ShARE is a pillar on its own to ensure the concept is well understood by the ShARE students. We bring it in anything that students do: projects, skill development, campus activities. Case methods are used to let students grasp and apply the concept. We delve into questions like what business and practices should corporates stop, what “good growth” businesses should they launch to compensate for the loss of revenue.",
  },
  {
    icon: "corp",
    title: "Corporate Skills",
    short: "40+ hours of training created by former McKinsey and BCG consultants.",
    full: "To bridge the gap between education and corporate life, we are trained with 40+ hours of corporate training created and delivered by former McKinsey and BCG consultants. Several important tool kits such as problem-solving, slide making, strategy, and communication are worked upon. These are then practiced by working on live consulting and startup projects.",
  },
  {
    icon: "world",
    title: "Openness to the World",
    short: "Work across borders on global problems like climate, energy and migration.",
    full: "It is critical for our future leaders to be curious about the world and embrace cultural differences. Nothing is confined within the local or national borders. Most of the problems in the world such as climate change, energy, migration are global problems and hence it requires every one of us to work in collaboration. ShARE teaches you to be open to the world and address the bigger issues.",
  },
];

export type Expertise = { icon: IconKey; title: string; body: string };

/** Knowledge network groups members work in. */
export const expertise: Expertise[] = [
  {
    icon: "purpose",
    title: "Purpose Led",
    body: "We empower members to prioritize societal needs, teaching them to design business solutions that address essential services like mobility and education responsibly.",
  },
  {
    icon: "product",
    title: "Inclusive Product",
    body: "We train members to think inclusively, developing their ability to solve problems in financial and healthcare access for underserved communities globally.",
  },
  {
    icon: "climate",
    title: "Climate Change",
    body: "We immerse members in critical environmental topics, fostering the mindset needed to tackle global challenges from bio-energy to afforestation effectively.",
  },
  {
    icon: "circle",
    title: "Circular Economy",
    body: "We educate members on sustainable industrial models, equipping them with the tools to implement circular economy principles in sectors like construction.",
  },
  {
    icon: "jobs",
    title: "Inclusive Job",
    body: "We sensitize members to the importance of workforce diversity, guiding them to create strategies that ensure equitable employment opportunities for everyone.",
  },
  {
    icon: "digital",
    title: "Digital Transformation",
    body: "We build digital fluency in our members, sharpening their analytical skills to apply modern technologies and data to solve complex business problems.",
  },
];

/** Programme modules on the Join page. */
export const modules = [
  {
    title: "Do Well Do Good",
    body: "Junior members develop an understanding of “do well, do good” through case studies and real-world context.",
  },
  {
    title: "Strategic Presentation",
    body: "Junior members develop skills in research, structuring ideas, and delivering effective presentations.",
  },
  {
    title: "Startup Project",
    body: "Junior members develop practical skills through real startup projects, applying their learning in hands-on real-world environments.",
  },
];

export const pedagogy = [
  {
    title: "Learning Together",
    body: "Students work in teams of five, combining individual effort with team performance for balanced evaluation.",
  },
  {
    title: "Learning by Doing",
    body: "Students spend most of their time on real-world projects, building skills through hands-on practice.",
  },
  {
    title: "Learning by Teaching",
    body: "Second-year students mentor first-years, reinforcing their own understanding while guiding others.",
  },
];
