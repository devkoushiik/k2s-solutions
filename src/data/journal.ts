export type JournalCategory =
  | "Redesign"
  | "Process"
  | "Engineering"
  | "Systems"
  | "Notes";

export interface JournalSection {
  heading: string;
  level: "h2" | "h3";
  paragraphs: string[];
}

export interface JournalArticle {
  slug: string;
  category: JournalCategory;
  badgeColor: string;
  badgeText: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  featured?: boolean;
  sections: JournalSection[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "how-i-approach-a-new-brand",
    category: "Redesign",
    badgeColor: "#bfff0a",
    badgeText: "#17143a",
    title: "How we plan a website redesign",
    excerpt:
      "A practical checklist for auditing what exists, keeping what works, and rebuilding with purpose.",
    date: "Nov 12, 2026",
    readTime: "6 min read",
    coverImage: "/assets/images/journal-new-brand.jpg",
    coverAlt: "Clean stationery layout representing structured redesign planning",
    featured: true,
    sections: [
      {
        heading: "Audit before opening a design tool",
        level: "h2",
        paragraphs: [
          "Every strong redesign starts by studying what already exists. We look at navigation depth, drop-off points, mobile layout issues, page speed, and content that visitors actually use.",
          "Replacing everything blindly wastes budget and often breaks workflows customers already trust. A focused audit shows where real improvements belong.",
        ],
      },
      {
        heading: "Fix structure before styling",
        level: "h2",
        paragraphs: [
          "New colors cannot rescue a confusing menu or buried call to action. We lock down information architecture, page hierarchy, and core user flows in plain wireframes first.",
        ],
      },
      {
        heading: "Ship incrementally where possible",
        level: "h3",
        paragraphs: [
          "For active business sites and web apps, staging previews, clear redirects, and phased launches protect search rankings and keep daily operations steady.",
        ],
      },
    ],
  },
  {
    slug: "designing-with-less",
    category: "Process",
    badgeColor: "#ff7bca",
    badgeText: "#17143a",
    title: "Simplifying cluttered product UI",
    excerpt:
      "Why removing redundant steps makes custom software faster to learn and easier to maintain.",
    date: "Oct 24, 2026",
    readTime: "4 min read",
    coverImage: "/assets/images/journal-designing-with-less.jpg",
    coverAlt: "Minimal sculptural forms representing simplified interface architecture",
    sections: [
      {
        heading: "Every control asks for a decision",
        level: "h2",
        paragraphs: [
          "Internal apps accumulate extra buttons, filters, and modal steps over years of quick fixes. Removing unused controls gives teams clearer focus on the tasks they run every day.",
        ],
      },
      {
        heading: "Test flows against real tasks",
        level: "h2",
        paragraphs: [
          "We walk through the top five daily tasks with the people who actually use the tool. Any field or screen that slows down completion gets consolidated or moved behind progressive disclosure.",
        ],
      },
      {
        heading: "Simpler interfaces are cheaper to maintain",
        level: "h3",
        paragraphs: [
          "Fewer edge-case screens mean less test surface, fewer bugs, and faster onboarding when new team members join.",
        ],
      },
    ],
  },
  {
    slug: "what-makes-a-website-feel-premium",
    category: "Engineering",
    badgeColor: "#ffd426",
    badgeText: "#17143a",
    title: "When to build custom software",
    excerpt:
      "Signs that off-the-shelf tools and spreadsheets are costing more time than a tailored web app.",
    date: "Sep 29, 2026",
    readTime: "5 min read",
    coverImage: "/assets/images/journal-website-premium.jpg",
    coverAlt: "Minimal desk setup with laptop representing custom software planning",
    sections: [
      {
        heading: "Start with off-the-shelf until it hurts",
        level: "h2",
        paragraphs: [
          "Not every workflow needs custom code on day one. Standard SaaS products are great until you spend hours copying data between disconnected tools or working around rigid rules.",
        ],
      },
      {
        heading: "Spot the repeat-work threshold",
        level: "h2",
        paragraphs: [
          "When your team maintains fragile spreadsheets, manual approval chains, or expensive per-seat licenses for features you barely touch, a focused custom app pays back quickly.",
        ],
      },
      {
        heading: "Keep version one tight",
        level: "h3",
        paragraphs: [
          "The best custom applications launch around one critical workflow first, prove real value in production, and expand cleanly from there.",
        ],
      },
    ],
  },
  {
    slug: "building-better-design-systems",
    category: "Systems",
    badgeColor: "#7fe3ff",
    badgeText: "#17143a",
    title: "Building maintainable design systems",
    excerpt:
      "Shared tokens and reusable components that speed up both redesigns and ongoing engineering.",
    date: "Aug 18, 2026",
    readTime: "7 min read",
    coverImage: "/assets/images/journal-design-systems.jpg",
    coverAlt: "Modular geometric pieces representing reusable UI component systems",
    sections: [
      {
        heading: "Build for the team shipping tomorrow",
        level: "h2",
        paragraphs: [
          "A component library only helps if designers and engineers actually reach for it. Clear naming, predictable props, and tight defaults matter more than huge documentation portals.",
        ],
      },
      {
        heading: "Lock tokens, flex layouts",
        level: "h2",
        paragraphs: [
          "Keep spacing, type scale, color roles, and states strict at the foundation, then let product teams assemble new pages freely without reinventing buttons and forms.",
        ],
      },
      {
        heading: "Document trade-offs, not just specs",
        level: "h3",
        paragraphs: [
          "Short notes explaining when to use one pattern over another save far more time than exhaustive visual redlines.",
        ],
      },
    ],
  },
  {
    slug: "behind-the-work",
    category: "Notes",
    badgeColor: "#ff5a3c",
    badgeText: "#ffffff",
    title: "Notes from modernization projects",
    excerpt:
      "Practical lessons on scoping legacy upgrades, preserving data, and rolling out safely.",
    date: "Jul 22, 2026",
    readTime: "5 min read",
    coverImage: "/assets/images/journal-behind-the-work.jpg",
    coverAlt: "Project notes and architecture prints on a studio worktable",
    sections: [
      {
        heading: "Respect the quirks in existing data",
        level: "h2",
        paragraphs: [
          "Every legacy platform carries edge cases added for real business reasons. Inspecting actual database records early prevents painful surprises near launch.",
        ],
      },
      {
        heading: "Keep stakeholders inside the loop",
        level: "h2",
        paragraphs: [
          "Short weekly demos on live staging links catch misalignments days earlier than long written specs ever will.",
        ],
      },
      {
        heading: "Leave clean documentation behind",
        level: "h3",
        paragraphs: [
          "Good engineering handoff means any capable developer can clone the repo, run it locally, and understand how deployments work without guesswork.",
        ],
      },
    ],
  },
];

export function getJournalBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
