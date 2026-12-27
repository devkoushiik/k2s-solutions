export type ExpertiseCardTheme =
  | "lime"
  | "pink"
  | "ink"
  | "lavender"
  | "coral"
  | "yellow";

export interface ExpertiseItem {
  number: string;
  title: string;
  description: string;
  theme: ExpertiseCardTheme;
  shape: "flower-dark" | "burst-white" | "clover-white" | "asterisk-violet" | "burst-lime" | "diamond-pink";
}

export const HOME_EXPERTISE: ExpertiseItem[] = [
  {
    number: "01",
    title: "Website Redesign",
    description:
      "Modernizing outdated websites with clearer structure, responsive layouts, and faster load times.",
    theme: "lime",
    shape: "flower-dark",
  },
  {
    number: "02",
    title: "Custom Web Apps",
    description:
      "Building tailored web applications, dashboards, and client portals around your exact workflow.",
    theme: "pink",
    shape: "burst-white",
  },
  {
    number: "03",
    title: "Product UI/UX",
    description:
      "Designing clean interfaces, user flows, and prototypes that simplify complex software tools.",
    theme: "ink",
    shape: "clover-white",
  },
  {
    number: "04",
    title: "Full-Stack Engineering",
    description:
      "Developing dependable APIs, databases, and frontend architectures ready for production scale.",
    theme: "lavender",
    shape: "asterisk-violet",
  },
  {
    number: "05",
    title: "Design Systems",
    description:
      "Creating reusable component libraries that keep teams consistent across every screen and release.",
    theme: "coral",
    shape: "burst-lime",
  },
  {
    number: "06",
    title: "Legacy Modernization",
    description:
      "Upgrading aging platforms, codebases, and third-party integrations without halting daily work.",
    theme: "yellow",
    shape: "diamond-pink",
  },
];

export interface ServicePillar {
  number: string;
  title: string;
  deliverables: string[];
  theme: "lime" | "pink" | "violet" | "yellow";
  flowerColor: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: "01",
    title: "REDESIGN SERVICES",
    deliverables: [
      "UX Audit",
      "Information Architecture",
      "Responsive Redesign",
      "Conversion Flow",
      "Performance Tuning",
      "Accessibility",
      "CMS Migration",
    ],
    theme: "lime",
    flowerColor: "#17143a",
  },
  {
    number: "02",
    title: "CUSTOM SOFTWARE",
    deliverables: [
      "Web Applications",
      "Internal Tools",
      "Client Portals",
      "SaaS Platforms",
      "Workflow Automation",
      "Custom Dashboards",
    ],
    theme: "pink",
    flowerColor: "#ffffff",
  },
  {
    number: "03",
    title: "PRODUCT & UI/UX",
    deliverables: [
      "User Research",
      "Wireframing",
      "Interactive Prototypes",
      "Interface Design",
      "Design Systems",
      "Usability Testing",
    ],
    theme: "violet",
    flowerColor: "#ffd426",
  },
  {
    number: "04",
    title: "ENGINEERING & CLOUD",
    deliverables: [
      "Frontend Architecture",
      "Backend APIs",
      "Database Design",
      "Integrations",
      "Cloud Deployment",
      "Ongoing Support",
    ],
    theme: "yellow",
    flowerColor: "#5546ff",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  badgeColor: string;
  badgeText: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "AUDIT",
    description:
      "Review your current site, software, users, and technical bottlenecks.",
    badgeColor: "#bfff0a",
    badgeText: "#17143a",
  },
  {
    number: "02",
    title: "ARCHITECT",
    description:
      "Map user flows, system design, scope, milestones, and interface direction.",
    badgeColor: "#ff7bca",
    badgeText: "#17143a",
  },
  {
    number: "03",
    title: "BUILD",
    description:
      "Design and develop the redesigned site or custom application in weekly cycles.",
    badgeColor: "#ff5a3c",
    badgeText: "#17143a",
  },
  {
    number: "04",
    title: "LAUNCH",
    description:
      "Test, deploy, document, and hand off a reliable product your team can run.",
    badgeColor: "#ffd426",
    badgeText: "#17143a",
  },
];

export interface ExperienceItem {
  period: string;
  role: string;
  description: string;
}

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: "PHASE 01",
    role: "Discovery & Technical Audit",
    description:
      "We inspect existing pages, workflows, performance bottlenecks, and goals to establish a clear scope before writing code.",
  },
  {
    period: "PHASE 02",
    role: "Interface Redesign & Prototyping",
    description:
      "Interactive wireframes, responsive layouts, and shared design tokens let your team review the full experience early.",
  },
  {
    period: "PHASE 03",
    role: "Custom Application Development",
    description:
      "Frontend interfaces, backend APIs, integrations, and databases built cleanly in short, reviewable delivery sprints.",
  },
  {
    period: "PHASE 04",
    role: "QA, Launch & Support",
    description:
      "Automated checks, production deployment, documentation, and optional ongoing engineering as your product grows.",
  },
];

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
  bg: string;
  text: string;
}

export const WORK_PRINCIPLES: PrincipleItem[] = [
  {
    number: "01",
    title: "CLARITY OVER CLUTTER",
    description: "Every screen and workflow should earn its place.",
    bg: "#ff7bca",
    text: "#17143a",
  },
  {
    number: "02",
    title: "BUILT FOR REAL WORK",
    description: "Software shaped around how teams actually operate.",
    bg: "#bfff0a",
    text: "#17143a",
  },
  {
    number: "03",
    title: "PERFORMANCE FIRST",
    description: "Fast load times and resilient architecture from day one.",
    bg: "#ff5a3c",
    text: "#ffffff",
  },
  {
    number: "04",
    title: "SYSTEMS THAT SCALE",
    description: "Maintainable code and reusable components that grow with you.",
    bg: "#f4f2ff",
    text: "#17143a",
  },
];

export const ABOUT_STATS = [
  {
    value: "04",
    label: "Core Service Tracks",
    bg: "#bfff0a",
    text: "#17143a",
    rotate: "-2deg",
  },
  {
    value: "2 WK",
    label: "Sprint Delivery Rhythm",
    bg: "#ff7bca",
    text: "#17143a",
    rotate: "2deg",
  },
  {
    value: "100%",
    label: "Custom Code & Ownership",
    bg: "#5546ff",
    text: "#ffffff",
    rotate: "-1.5deg",
  },
  {
    value: "24H",
    label: "Typical Inquiry Response",
    bg: "#ffd426",
    text: "#17143a",
    rotate: "2.5deg",
  },
] as const;
