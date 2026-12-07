// Everything you'd want to tweak about the site lives in this folder.

export const site = {
  name: "Brody Pen",
  url: "https://brodypen.com",
  email: "penbrody@gmail.com",
  // Used for the live clock in the hero. The city itself is never shown.
  timeZone: "America/Los_Angeles",
  resume: "/Brody_Pen_Resume.pdf",
  links: {
    github: "https://github.com/Brodypen",
    linkedin: "https://www.linkedin.com/in/brodypen/",
    // Add your Substack URL to show the "also on Substack" link in Writing.
    substack: "",
  },
  hero: {
    status: "Taking on freelance websites",
    // Two sentences, no buzzwords. Rewrite freely.
    intro: [
      "I write software for a living and build websites for people on the side.",
      "I like space, donuts, and making things on the internet that feel a little bit alive.",
    ],
  },
  contact: {
    heading: "Let's get to work.",
    body: "I'm taking on freelance websites: portfolios, small businesses, launch pages, whatever you're dreaming up. Send me a note about what you're building and let's make something that feels like you.",
    subject: "Let's build a website",
  },
};

export type Work = {
  company: string;
  role: string;
  dates: string;
  blurb: string;
  tags: string[];
  color: "accent" | "accent-2" | "accent-3" | "accent-4";
};

export const work: Work[] = [
  {
    company: "Meta",
    role: "Software Engineer",
    dates: "Jul 2025 – now",
    blurb: "💳 FinTech Billing.",
    tags: ["TypeScript", "React"],
    color: "accent-3",
  },
  {
    company: "NASA",
    role: "Software Engineer Intern",
    dates: "Aug – Dec 2024",
    blurb: "🚀 Space things.",
    tags: ["C#", ".NET"],
    color: "accent-2",
  },
  {
    company: "JPMorganChase",
    role: "Software Engineer Intern",
    dates: "Jun – Aug 2024",
    blurb: "🏦 Bank things.",
    tags: ["Java", "Spring Boot"],
    color: "accent-4",
  },
  {
    company: "University of Houston",
    role: "Computer Science Tutor",
    dates: "Aug 2023 – Dec 2024",
    blurb: "🍎 Helped students debug their way through intro programming, data structures and computer architecture.",
    tags: ["Python", "C++"],
    color: "accent",
  },
];

export const education = {
  school: "University of Houston",
  degree: "B.S. Computer Science, minor in Mathematics",
  notes: ["Magna Cum Laude", "First-gen grad", "Dean's List ×3"],
};

export type Hackathon = {
  event: string;
  date: string;
  project: string;
  blurb: string;
  links?: { label: string; href: string }[];
};

export const hackathons: Hackathon[] = [
  {
    event: "RiceHack",
    date: "2024",
    project: "ClassBridge",
    blurb: "A phone app that teaches financial literacy to families from low-income backgrounds, in English and Spanish.",
    links: [
      { label: "Devpost", href: "https://devpost.com/software/classbridge-x1dzw9" },
      { label: "Code", href: "https://github.com/Brodypen/ClassBridge" },
    ],
  },
  {
    event: "hackMISSO",
    date: "2024",
    project: "GitStudy",
    blurb: "A study-group platform: make or join a group, share resources, build things together.",
    links: [
      { label: "Live", href: "https://git-study-self.vercel.app" },
      { label: "Code", href: "https://github.com/Brodypen/GitStudy" },
    ],
  },
  {
    event: "JPMorganChase Code for Good",
    date: "2023",
    project: "CanCare matching",
    blurb: "24 sleepless hours building a better intake form and ML matching to pair cancer patients with the right volunteers.",
  },
];

export const community = ["CougarCS Webmaster", "CSGirls mentor", "CS tutor at UH"];

export type Project = {
  name: string;
  blurb: string;
  tags: string[];
  href?: string;
  planet: [string, string]; // two CSS colors for the little planet art
  ringed?: boolean;
};

// Starter list. Swap in your own whenever.
export const projects: Project[] = [
  {
    name: "Stasis",
    blurb: "A psychological horror game on an abandoned space station. I built the alien's animations, the stealth and resource systems, and the puzzles.",
    tags: ["C#", "Game dev"],
    planet: ["#7cd8ff", "#3b2f86"],
    ringed: true,
  },
  {
    name: "86 Neurons",
    blurb: "A collection of TILs: small things I learned, written down so I don't forget them.",
    tags: ["TypeScript", "Next.js"],
    href: "https://86billionneurons.com/",
    planet: ["#ffb547", "#d2457a"],
  },
  {
    name: "Better Pomodoro",
    blurb: "A friendlier pomodoro timer for staying on task.",
    tags: ["TypeScript", "React"],
    href: "https://better-pomodoro.vercel.app",
    planet: ["#ff8fb8", "#8a3fd1"],
  },
];
