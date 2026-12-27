export type ProjectCategory =
  | "All"
  | "Redesign"
  | "Custom Software"
  | "Web App"
  | "UI/UX"
  | "Design System";

export type ProjectCardTheme =
  | "lime"
  | "violet"
  | "cyan"
  | "pink"
  | "coral"
  | "yellow"
  | "ink"
  | "lavender";

export interface Project {
  slug: string;
  aliases?: string[];
  number: string;
  name: string;
  clientType: string;
  year: string;
  tagline: string;
  disciplines: string;
  categories: Exclude<ProjectCategory, "All">[];
  theme: ProjectCardTheme;
  coverImage: string;
  coverAlt: string;
  galleryImages: [string, string];
  galleryAlts: [string, string];
  overview: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  outcome: string;
  featuredOnHome: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Redesign",
  "Custom Software",
  "Web App",
  "UI/UX",
  "Design System",
];

export const PROJECTS: Project[] = [
  {
    slug: "vorqen",
    number: "01",
    name: "VORQEN",
    clientType: "Financial Operations Portal",
    year: "2026",
    tagline: "Complex financial workflows, simplified.",
    disciplines: "Custom Software · Web App · UI/UX",
    categories: ["Custom Software", "Web App", "UI/UX"],
    theme: "lime",
    coverImage: "/assets/images/vorqen-cover.jpg",
    coverAlt: "VORQEN custom financial operations dashboard displayed on a laptop",
    galleryImages: [
      "/assets/images/vorqen-gallery-1.jpg",
      "/assets/images/vorqen-gallery-2.jpg",
    ],
    galleryAlts: [
      "VORQEN modular financial reporting and approval view",
      "VORQEN responsive operations dashboard on tablet hardware",
    ],
    overview:
      "Placeholder case study demonstrating a custom financial operations portal designed to help distributed teams review budgets, track approvals, and act on live operational data.",
    challenge:
      "Legacy spreadsheet workflows and disconnected tools slowed monthly reviews and hid key exceptions across departments.",
    approach:
      "We architected a role-based web application with structured reporting views, fast table filtering, and a shared component library built for future modules.",
    deliverables: [
      "Workflow Audit",
      "System Architecture",
      "UI/UX Design",
      "Custom Web App",
      "API Integration",
      "Design System",
    ],
    outcome:
      "A unified operational workspace that replaces scattered sheets with clearer reporting, faster approvals, and maintainable frontend architecture.",
    featuredOnHome: true,
  },
  {
    slug: "noctra",
    number: "02",
    name: "NOCTRA",
    clientType: "Event Ticketing & Booking Platform",
    year: "2026",
    tagline: "A faster path from discovery to checkout.",
    disciplines: "Redesign · Web App",
    categories: ["Redesign", "Web App"],
    theme: "violet",
    coverImage: "/assets/images/noctra-cover.jpg",
    coverAlt: "NOCTRA live event platform illuminated in violet stage lighting",
    galleryImages: [
      "/assets/images/noctra-gallery-1.jpg",
      "/assets/images/noctra-gallery-2.jpg",
    ],
    galleryAlts: [
      "NOCTRA event discovery and ticket pass interface study",
      "NOCTRA live venue schedule and mobile experience visual",
    ],
    overview:
      "Placeholder case study showing a full redesign and frontend rebuild for an independent event ticketing and schedule platform.",
    challenge:
      "The previous site dropped mobile visitors during ticket selection due to slow page transitions, cramped forms, and unclear seating details.",
    approach:
      "We streamlined discovery into a fast, mobile-first web app with a three-step checkout flow, instant filtering, and clear ticket pass confirmation.",
    deliverables: [
      "UX Audit",
      "Responsive Redesign",
      "Checkout Flow",
      "Frontend Rebuild",
      "QR Pass Module",
      "Performance Tuning",
    ],
    outcome:
      "A responsive ticketing experience built to stay fast during high-traffic release drops and easy for organizers to update.",
    featuredOnHome: true,
  },
  {
    slug: "aurel",
    number: "03",
    name: "AUREL",
    clientType: "Hospitality Booking Redesign",
    year: "2025",
    tagline: "Direct bookings made clear on every screen.",
    disciplines: "Redesign · UI/UX",
    categories: ["Redesign", "UI/UX"],
    theme: "cyan",
    coverImage: "/assets/images/aurel-cover.jpg",
    coverAlt: "AUREL hospitality lounge and warm architectural interior",
    galleryImages: [
      "/assets/images/aurel-gallery-1.jpg",
      "/assets/images/aurel-gallery-2.jpg",
    ],
    galleryAlts: [
      "AUREL coastal property room showcase photography",
      "AUREL warm interior detail used in redesigned booking pages",
    ],
    overview:
      "Placeholder case study representing a website redesign and direct booking overhaul for a multi-property hospitality group.",
    challenge:
      "Outdated templates buried room availability behind multiple third-party redirects, creating friction for guests booking from phones.",
    approach:
      "We redesigned the property showcase and integrated a clear availability picker, transparent pricing breakdown, and lightweight media delivery.",
    deliverables: [
      "Content Structure",
      "Website Redesign",
      "Booking UI/UX",
      "Mobile Optimization",
      "CMS Templates",
      "SEO Foundations",
    ],
    outcome:
      "A cohesive booking flow that keeps guests inside one fast interface from property discovery through confirmation.",
    featuredOnHome: true,
  },
  {
    slug: "montra",
    number: "04",
    name: "MONTRA",
    clientType: "Custom Storefront Rebuild",
    year: "2025",
    tagline: "Commerce engineered without the bloat.",
    disciplines: "Redesign · Custom Software",
    categories: ["Redesign", "Custom Software"],
    theme: "pink",
    coverImage: "/assets/images/montra-cover.jpg",
    coverAlt: "MONTRA seasonal apparel campaign displayed for e-commerce redesign",
    galleryImages: [
      "/assets/images/montra-gallery-1.jpg",
      "/assets/images/montra-gallery-2.jpg",
    ],
    galleryAlts: [
      "MONTRA product catalog campaign imagery",
      "MONTRA editorial collection layout spread",
    ],
    overview:
      "Placeholder case study illustrating a custom e-commerce storefront redesign for a seasonal apparel brand managing frequent product drops.",
    challenge:
      "Heavy plugins slowed every page load and forced the merchandising team to edit fragile page templates before each launch.",
    approach:
      "We rebuilt the storefront with modular collection blocks, fast image optimization, and a clean product detail template backed by structured inventory data.",
    deliverables: [
      "Storefront Audit",
      "Custom Frontend",
      "Product Page System",
      "Cart & Checkout UX",
      "CMS Integration",
      "Speed Optimization",
    ],
    outcome:
      "A flexible commerce platform that teams can update in minutes while keeping catalog pages responsive across devices.",
    featuredOnHome: true,
  },
  {
    slug: "arden",
    number: "05",
    name: "ARDEN",
    clientType: "Portfolio & CMS Platform",
    year: "2025",
    tagline: "Structured publishing built for lean teams.",
    disciplines: "Redesign · Design System",
    categories: ["Redesign", "Design System"],
    theme: "coral",
    coverImage: "/assets/images/arden-cover.jpg",
    coverAlt: "ARDEN minimalist architectural living space in muted plaster tones",
    galleryImages: [
      "/assets/images/arden-gallery-1.jpg",
      "/assets/images/arden-gallery-2.jpg",
    ],
    galleryAlts: [
      "ARDEN residential architecture gallery view",
      "ARDEN studio lighting and material study",
    ],
    overview:
      "Placeholder case study demonstrating a portfolio redesign and headless CMS setup for an architecture and interior design practice.",
    challenge:
      "The old website relied on hardcoded pages and clunky sliders, making it slow for the studio to publish new case studies.",
    approach:
      "We built a calm grid system, reusable case study templates, and a structured CMS schema so editors can publish new work with consistent layout quality.",
    deliverables: [
      "Information Architecture",
      "Website Redesign",
      "Design System",
      "CMS Schema",
      "Case Study Templates",
      "Team Handoff",
    ],
    outcome:
      "A fast portfolio that showcases projects clearly and lets internal editors manage updates without developer bottlenecks.",
    featuredOnHome: true,
  },
  {
    slug: "lumen",
    number: "06",
    name: "LUMEN",
    clientType: "Custom Internal Workflow Tool",
    year: "2024",
    tagline: "Internal tools teams actually want to use.",
    disciplines: "Custom Software · Web App · UI/UX",
    categories: ["Custom Software", "Web App", "UI/UX"],
    theme: "yellow",
    coverImage: "/assets/images/lumen-cover.jpg",
    coverAlt: "LUMEN translucent 3D product render representing custom creative software",
    galleryImages: [
      "/assets/images/lumen-gallery-1.jpg",
      "/assets/images/lumen-gallery-2.jpg",
    ],
    galleryAlts: [
      "LUMEN modular component interface exploration",
      "LUMEN interactive application workflow preview",
    ],
    overview:
      "Placeholder case study depicting a custom browser-based workspace built to help production teams manage templates, assets, and review queues.",
    challenge:
      "Off-the-shelf software forced teams to jump between four separate apps for asset handoff, version comments, and export tracking.",
    approach:
      "We designed an accessible component library, keyboard-friendly workspace flows, and a custom web app tailored directly to daily team routines.",
    deliverables: [
      "Product Discovery",
      "UI/UX Design",
      "Component Library",
      "Web Application",
      "Onboarding Flows",
      "Documentation",
    ],
    outcome:
      "A focused product interface that trims manual handoff steps and gives teams a single reliable source of truth.",
    featuredOnHome: true,
  },
  {
    slug: "kova",
    number: "07",
    name: "KOVA",
    clientType: "Client Portal & Project Directory",
    year: "2024",
    tagline: "Structured project delivery in one workspace.",
    disciplines: "Custom Software · Redesign",
    categories: ["Custom Software", "Redesign"],
    theme: "ink",
    coverImage: "/assets/images/kova-cover.jpg",
    coverAlt: "KOVA geometric architectural facade representing structured software systems",
    galleryImages: [
      "/assets/images/kova-gallery-1.jpg",
      "/assets/images/kova-gallery-2.jpg",
    ],
    galleryAlts: [
      "KOVA civic architectural structure study",
      "KOVA concrete geometry and natural light composition",
    ],
    overview:
      "Placeholder case study for a combined marketing site redesign and client portal helping project-based firms share milestones, files, and status updates.",
    challenge:
      "Clients struggled to track document versions and approvals buried inside long email threads.",
    approach:
      "We paired a clear public website with a role-protected client portal featuring milestone lists, document storage, and clean status tracking.",
    deliverables: [
      "Portal Architecture",
      "Website Redesign",
      "Authentication Flow",
      "Document Sharing",
      "Responsive UI",
      "Deployment Setup",
    ],
    outcome:
      "A transparent client experience that keeps deliverables organized and cuts down on repetitive status emails.",
    featuredOnHome: false,
  },
  {
    slug: "north",
    aliases: ["nørth", "n%C3%B8rth"],
    number: "08",
    name: "NØRTH",
    clientType: "Design System & Web Workspace",
    year: "2024",
    tagline: "An adaptable system built for growing teams.",
    disciplines: "UI/UX · Design System · Web App",
    categories: ["UI/UX", "Design System", "Web App"],
    theme: "lavender",
    coverImage: "/assets/images/north-cover.jpg",
    coverAlt: "NØRTH collaborative studio workspace representing adaptable design systems",
    galleryImages: [
      "/assets/images/north-gallery-1.jpg",
      "/assets/images/north-gallery-2.jpg",
    ],
    galleryAlts: [
      "NØRTH modular interface study",
      "NØRTH design documentation and component artifact",
    ],
    overview:
      "Placeholder case study showing how a shared design system and frontend starter library helped multiple web products align under one visual language.",
    challenge:
      "Separate feature teams shipped inconsistent buttons, forms, and navigation patterns, slowing down QA and onboarding.",
    approach:
      "We audited existing components, defined strict spacing and color tokens, and shipped documented React components ready for immediate reuse.",
    deliverables: [
      "Component Audit",
      "Design Tokens",
      "React UI Library",
      "Usage Guidelines",
      "Accessibility QA",
      "Developer Handoff",
    ],
    outcome:
      "Faster feature delivery across teams with a predictable, accessible interface foundation.",
    featuredOnHome: false,
  },
];

export function getProjectBySlug(rawSlug: string): Project | undefined {
  const decoded = decodeURIComponent(rawSlug).toLowerCase();
  return PROJECTS.find(
    (p) =>
      p.slug.toLowerCase() === decoded ||
      p.aliases?.some((a) => a.toLowerCase() === decoded)
  );
}

export function getNextProject(currentSlug: string): Project {
  const idx = PROJECTS.findIndex((p) => p.slug === currentSlug);
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
