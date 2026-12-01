const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path: string): string {
  return `${BASE_PATH}${path}`;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  status: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  imageUrl?: string;
  videoUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PLAYER_INFO = {
  name: "Nardos Regassa Tesfaye",
  shortName: "Nardos Regassa",
  handle: "PLAYER 01",
  levelLabel: "XP: FULL STACK ENGINEER • LEVEL 04",
  role: "Full Stack Engineer",
  location: "Addis Ababa, Ethiopia",
  education: {
    school: "Addis Ababa University",
    degree: "B.Sc. in Computer Science",
    period: "Expected 07/2028",
    location: "Addis Ababa, Ethiopia",
  },
  mission:
    "Building scalable, user-centered full-stack web products—from bilingual Telegram commerce platforms and static Web3Forms business sites to enterprise project management systems.",
  bio: [
    "I'm a Computer Science student at Addis Ababa University with strong JavaScript and TypeScript fundamentals and hands-on experience shipping full-stack web applications.",
    "Currently working as a Full Stack & AI Intern at Pixel Addis Solutions and an AI & Solution Engineering Intern at PRIDE AI and Business Solutions, building production-ready web interfaces, APIs, and intelligent business workflows.",
    "Previously, I completed a 3-month Full Stack Development Internship at AppDiv Systems where I architected and built TeleGebeya from scratch around scalability, security, reliability, and mobile-first usability.",
  ],
  status: "Ready to build & ship.",
};

export const LEADERSHIP_QUESTS = [
  {
    title: "She Can Code Club",
    role: "Communications Officer",
  },
  {
    title: "AWS Student Builders Club",
    role: "Director of Events & Technical Team",
  },
  {
    title: "Addis Ababa University",
    role: "Class Representative",
  },
  {
    title: "Rotaract Club",
    role: "Community Service Volunteer",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend & UI",
    items: [
      "Next.js",
      "React",
      "Angular",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML / CSS",
      "Responsive UI",
    ],
  },
  {
    category: "Backend & Data",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "SQL",
      "SQLite3",
    ],
  },
  {
    category: "Core Languages",
    items: ["TypeScript", "JavaScript", "Python", "Java", "C++"],
  },
  {
    category: "Engineering & Tools",
    items: [
      "Git & GitHub",
      "System Analysis & Design",
      "Scalability & Security",
      "Web3Forms",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "pixel-addis",
    role: "Full Stack & AI Intern",
    company: "Pixel Addis Solutions",
    period: "Current",
    location: "Addis Ababa, Ethiopia",
    status: "CURRENT",
    highlights: [
      "Developing full-stack web features and integrating AI-driven capabilities into client-facing software products.",
      "Collaborating with the engineering team to ship clean, responsive, and maintainable production code.",
    ],
    stack: ["Next.js", "TypeScript", "React", "Node.js", "AI Integration"],
  },
  {
    id: "pride-ai",
    role: "AI & Solution Engineering Intern",
    company: "PRIDE AI and Business Solutions",
    period: "Current",
    location: "Addis Ababa, Ethiopia",
    status: "CURRENT",
    highlights: [
      "Designing and engineering AI and full-stack software solutions tailored to real-world business workflows and enterprise needs.",
      "Translating client requirements into practical prototypes, integrations, and clean system architectures.",
    ],
    stack: ["AI Solutions", "Full Stack", "TypeScript", "Python", "REST APIs"],
  },
  {
    id: "appdiv",
    role: "Full Stack Development Intern (3 months)",
    company: "AppDiv Systems",
    period: "07/2026 - 09/2026",
    location: "Wello Sefer, Addis Ababa",
    status: "COMPLETED",
    highlights: [
      "Designed the system architecture and built TeleGebeya, an end-to-end e-commerce platform for Telegram marketplace sellers.",
      "Architected around non-functional requirements: scalability for growing shops, security (auth, access control, validation), performance, reliability, and mobile-first usability.",
    ],
    stack: ["Angular 22 SSR", "Node.js", "Express.js", "MongoDB", "Telegram Bot"],
  },
  {
    id: "oasis",
    role: "Python Developer Intern",
    company: "Oasis Infobyte",
    period: "06/2026 - 08/2026",
    location: "Remote, India",
    status: "COMPLETED",
    highlights: [
      "Built 3 Python applications during a remote internship: Basic Weather App, BMI Calculator, and Random Password Generator.",
      "Implemented desktop interfaces, data visualization, and local persistence using Tkinter, Matplotlib, SQLite3, and JSON.",
    ],
    stack: ["Python", "Tkinter", "Matplotlib", "SQLite3", "JSON"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "telegebeya",
    title: "TeleGebeya",
    subtitle: "Telegram Marketplace & Escrow Platform",
    badge: "LIVE",
    description:
      "A full-stack e-commerce platform enabling Telegram sellers to manage inventory and process orders online with bilingual (Amharic/English) support and mobile-first checkout.",
    highlights: [
      "Angular 22 SSR frontend with bilingual Amharic/English localization and responsive checkout.",
      "Atomic MongoDB transactions in Node.js/Express preventing overselling during concurrent checkouts.",
      "Secure escrow workflow for Telebirr/CBE Birr payments, receipt verification, and automated seller payouts.",
      "Integrated Telegram bot for one-click phone account linking, live order tracking, and push notifications.",
    ],
    stack: ["Angular 22 SSR", "Node.js", "Express", "MongoDB", "Telegram Bot API"],
    liveUrl: "https://telegebeya.netlify.app",
    imageUrl: "/images/telegebeya.jpg",
  },
  {
    id: "sat-logistics",
    title: "SAT Logistics & Trading PLC",
    subtitle: "Static Web3Forms-Connected Client Business Website",
    badge: "LIVE CLIENT",
    description:
      "Official static business website engineered for SAT Logistics & Trading PLC, an end-to-end supply chain, freight forwarding, customs clearance, and multimodal transport company in Addis Ababa.",
    highlights: [
      "Fast, static web architecture showcasing multimodal corridors, customs clearance, and project cargo services.",
      "Integrated Web3Forms contact pipeline for zero-backend client inquiry routing and lead capture.",
      "Responsive, accessible layout tailored for multinational engineering and industrial clients.",
    ],
    stack: ["Static Web", "Web3Forms", "Responsive UI", "SEO"],
    liveUrl: "https://satlogisticstrading.com",
    imageUrl: "/images/sat-logistics.jpg",
  },
  {
    id: "nexus-enterprise",
    title: "Nexus Enterprise",
    subtitle: "Project Management System (Demo)",
    badge: "DEMO VIDEO",
    description:
      "An enterprise project management platform built to streamline team workflows, task tracking, and project coordination across organizations.",
    highlights: [
      "Interactive walkthrough video demonstrating core project management and workflow capabilities.",
      "Structured dashboard and task lifecycle built for clarity, speed, and team alignment.",
    ],
    stack: ["Full-Stack", "Project Management", "UI/UX"],
    videoUrl: "/videos/nexus-enterprise-demo.webm",
  },
];

export const CONTACT_LINKS = {
  email: "tnardos226@gmail.com",
  linkedin:
    "https://www.linkedin.com/in/nardos-regassa?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  instagram: {
    handle: "@zeamli",
    url: "https://instagram.com/zeamli",
  },
  telegram: {
    handle: "@Nrt118",
    url: "https://t.me/Nrt118",
  },
};
