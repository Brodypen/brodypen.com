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
    twitch: "https://www.twitch.tv/heyo_broski",
    youtube: "https://www.youtube.com/@BroskiDev",
    instagram: "https://www.instagram.com/thebroskidev/",
    threads: "https://www.threads.com/@thebroskidev",
    // Add your Substack URL to show the "also on Substack" link in Writing.
    substack: "",
  },
  hero: {
    status: "Taking on freelance websites",
    // Two sentences, no buzzwords. Rewrite freely.
    intro: [
      "Brody Pen is a software engineer from Houston working at Meta.",
      "Explore open-source tools, websites and notes from live coding sessions.",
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
    blurb: "I work on billing systems for Meta’s financial products.",
    tags: ["TypeScript", "React"],
    color: "accent-3",
  },
  {
    company: "NASA",
    role: "Software Engineer Intern",
    dates: "Aug – Dec 2024",
    blurb: "Software engineering internship using C# and .NET.",
    tags: ["C#", ".NET"],
    color: "accent-2",
  },
  {
    company: "JPMorganChase",
    role: "Software Engineer Intern",
    dates: "Jun – Aug 2024",
    blurb: "Software engineering internship using Java and Spring Boot.",
    tags: ["Java", "Spring Boot"],
    color: "accent-4",
  },
  {
    company: "University of Houston",
    role: "Computer Science Tutor",
    dates: "Aug 2023 – Dec 2024",
    blurb: "Tutored more than 50 students in programming and data structures.",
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
    blurb:
      "A phone app that teaches financial literacy to families from low-income backgrounds, in English and Spanish.",
    links: [
      {
        label: "Devpost",
        href: "https://devpost.com/software/classbridge-x1dzw9",
      },
      { label: "Code", href: "https://github.com/Brodypen/ClassBridge" },
    ],
  },
  {
    event: "hackMISSO",
    date: "2024",
    project: "GitStudy",
    blurb:
      "A study-group platform: make or join a group, share resources, build things together.",
    links: [
      { label: "Live", href: "https://git-study-self.vercel.app" },
      { label: "Code", href: "https://github.com/Brodypen/GitStudy" },
    ],
  },
  {
    event: "JPMorganChase Code for Good",
    date: "2023",
    project: "CanCare matching",
    blurb:
      "24 sleepless hours building a better intake form and ML matching to pair cancer patients with the right volunteers.",
  },
];

export const community = [
  "CougarCS Webmaster",
  "CSGirls mentor",
  "CS tutor at UH",
];

export const projects = [
  {
    name: "T3 OBS Overlay",
    art: "overlay",
    blurb:
      "A local OBS overlay that shows Claude and Codex limits on stream without sharing your account dashboard.",
    tags: ["Python", "JavaScript", "OBS"],
    href: site.links.github + "/t3-obs-usage-overlay",
  },
  {
    name: "GitStudy",
    art: "gitstudy",
    blurb:
      "A place for students to find a study group, trade resources and work on projects together. Built at hackMISSO.",
    tags: ["Next.js", "TypeScript"],
    href: site.links.github + "/GitStudy",
  },
  {
    name: "CougarCS Admin Portal",
    art: "cougar",
    blurb:
      "I led a team of eight students building a membership dashboard for our computer science club.",
    tags: ["React", "TypeScript", "Supabase"],
    href: site.links.github + "/CougarCS-AdminPortal",
  },
];

export const moreProjects = [
  [
    "86 Neurons",
    "A notebook for the little things I learn while coding.",
    "86neurons",
  ],
  [
    "Better Pomodoro",
    "A timer for alternating focused work and breaks.",
    "better_pomodoro",
  ],
  [
    "Claude Video Skills",
    "Community workflows for editing video with Claude Code.",
    "claude-video-skills",
  ],
];
