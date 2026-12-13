import mealSearch from "@/assets/meal-helper-websearch1.asset.json";
import mealInstructions from "@/assets/meal-helper-instructions.asset.json";
import mealCollection from "@/assets/meal-helper-saved-meals-collection.asset.json";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  role: string;
  stack: string[];
  problem: string;
  features: string[];
  challenge: string;
  outcome: string;
  next: string;
  repo: string;
  live?: { label: string; href: string };
  status?: "in-progress";
  phase?: string;
  targets?: string[];
  preview: {
    title: string;
    description: string;
    media?: ({ kind: "image"; src: string; alt: string; width?: number; height?: number } | { kind: "video"; src: string; poster?: string })[];
  };
};

export const projects: Project[] = [
  {
    slug: "literature-review-platform",
    preview: { title: "Reference import and screening workflow", description: "Space for real development screenshots or a walkthrough of importing references, reviewing duplicates and screening studies." },
    title: "PRISMA Literature Review Platform",
    tagline:
      "A research platform that automates the slow part of systematic literature reviews: deduplication, PRISMA 2020 flowcharts, and a screening interface built for humans.",
    category: "Django · React · Research tools",
    year: "2026–2027",
    role: "Solo: research, architecture, development and testing",
    status: "in-progress",
    phase: "Cycle 1 of 5 — interface and database",
    stack: ["Python", "Django REST Framework", "PostgreSQL", "React", "RIS / CSV parsing"],
    problem:
      "Screening studies for a systematic review takes 8–17 hours per 1,000 records, and cognitive fatigue pushes the error rate to around 10%. Researchers need the mechanical part automated without losing human control over the decisions.",
    features: [
      "Reference import from PubMed, Scopus and Google Scholar through RIS and CSV files",
      "Duplicate detection targeting at least 96% accuracy",
      "Automatic PRISMA 2020 flowchart generation",
      "A screening interface with keyboard shortcuts, high contrast and a full audit trail",
    ],
    challenge:
      "Deduplication is the highest-risk part: reference files from different sources are messy and inconsistent. I am researching three algorithms in parallel with a fallback to a proven library, so the accuracy target is met before the rest of the platform is built on top of it.",
    outcome:
      "In development as a 26-week, risk-driven spiral project: the hardest part first, with the freedom to revisit the interface and database at any cycle.",
    next: "Finish the reference import engine, then reach the 96% duplicate-detection target on synthetic test files.",
    targets: [
      "At least 96% duplicate detection accuracy",
      "1,000 records processed in under 5 minutes",
      "New users productive in under 10 minutes",
    ],
    repo: "https://github.com/dn237/literature-review-platform",
  },
  {
    slug: "artist-portfolio",
    preview: { title: "Artist website and content editor", description: "Space for real screenshots of the public portfolio and the artist’s content-editing workflow." },
    title: "Artist Portfolio for Eliza Tremzina",
    tagline: "A CMS-driven portfolio site for a working artist. Real client, real content.",
    category: "Astro · Client work",
    year: "2026",
    role: "Technical lead: architecture, CMS and deployment",
    stack: ["Astro", "Markdown", "Decap CMS", "Netlify Identity", "Git Gateway"],
    problem:
      "The artist needed to publish and reorder projects herself, with images, video and YouTube, without touching code or paying for a heavy platform.",
    features: [
      "Markdown content model with ordered projects",
      "Static page generation for every project",
      "Image, MP4 and YouTube gallery blocks",
      "Decap CMS editor with Netlify Identity sign-in",
    ],
    challenge:
      "Designing a content model simple enough for a non-technical editor but flexible enough for mixed-media galleries, then wiring it to a Git-backed CMS.",
    outcome: "A fast static site that the client updates on her own through a visual editor.",
    next: "Add image optimisation presets and an automated preview build for every edit.",
    repo: "https://github.com/elizat88/artist-portfolio",
  },
  {
    slug: "sky-management",
    preview: { title: "Dashboard and organisational search", description: "Space for real screenshots or a demo of the dashboard, search and department views, using non-sensitive sample data." },
    title: "Sky Management System",
    tagline: "An engineering management portal built to replace manual Excel workflows.",
    category: "Django · Full-stack web",
    year: "2026",
    role: "Team project: backend and system architecture",
    stack: ["Python", "Django", "SQLite", "HTML/CSS", "Design tokens"],
    problem:
      "Departments, teams and project dependencies lived in spreadsheets, so finding who owns what was slow and error-prone.",
    features: [
      "Hub-and-spoke architecture around a unified dashboard",
      "Identity-aware UserProfile system",
      "Multi-field search with Django Q objects",
      "A custom master_sync command that imports org data from Excel",
    ],
    challenge:
      "Turning messy spreadsheet data into a clean relational model, with an idempotent sync command that can rerun safely.",
    outcome: "One searchable portal for departments, teams and dependencies.",
    next: "Add role-based permissions, tests and a hosted demo.",
    repo: "https://github.com/dn237/Sky_WebApplication",
  },
  {
    slug: "meal-helper",
    preview: {
      title: "Recipe search and offline saved meals",
      description: "Actual Android screenshots from the project’s GitHub repository.",
      media: [
        { kind: "image", src: mealSearch.url, alt: "Search recipes by ingredient", width: 1280, height: 2856 },
        { kind: "image", src: mealCollection.url, alt: "Browse the saved meals collection", width: 1280, height: 2856 },
        { kind: "image", src: mealInstructions.url, alt: "Read cooking instructions for a saved meal", width: 1280, height: 2856 },
      ],
    },
    title: "Meal Helper",
    tagline: "An Android recipe finder that saves meals for offline use.",
    category: "Kotlin · Android",
    year: "2026",
    role: "Solo",
    stack: ["Kotlin", "Jetpack Compose", "MVVM", "Room", "Coroutines", "TheMealDB API"],
    problem: "Recipe sites are cluttered and don't work offline in the kitchen.",
    features: [
      "Searchable recipe results from TheMealDB",
      "Save recipes to a local Room database",
      "Offline viewing of saved meals",
      "MVVM with coroutines for networking",
    ],
    challenge:
      "Keeping UI state consistent between network results and the local database, using plain HttpURLConnection and manual JSON parsing to understand the layer libraries usually hide.",
    outcome: "A clean Compose app that works without a connection.",
    next: "Swap to Retrofit and add instrumented UI tests.",
    repo: "https://github.com/dn237/Meal-Helper",
  },
  {
    slug: "movie-bot",
    preview: { title: "Movie discovery and library management", description: "Space for real Telegram screenshots or a recording of movie discovery, playlists and recommendations." },
    title: "MovieRec Telegram Bot",
    tagline: "A movie tracker and recommender that runs live in Telegram around the clock.",
    category: "Python · Bot & API integration",
    year: "2026",
    role: "Solo: design, development and deployment",
    stack: ["Python", "pyTelegramBotAPI", "TMDB API", "SQLite", "Oracle Cloud VM"],
    problem:
      "Keeping track of what you've watched and finding what to watch next means juggling lists, notes and streaming apps. I wanted one chat that remembers your library and learns your taste.",
    features: [
      "Automatic franchise grouping into official TMDB collections",
      "Custom playlists created and removed straight from a movie card",
      "Like/dislike feedback that builds a personal taste profile",
      "Paginated inline UI with dynamic library sorting",
    ],
    challenge:
      "Telegram only gives you messages and buttons. Building a smooth, paginated library and playlist manager meant designing a callback-data scheme and state handling that stays fast on a small SQLite database.",
    outcome: "Deployed on an Oracle Cloud VM and available 24/7 for anyone to try.",
    next: "Add automated tests for the recommendation logic, and move to a job queue for TMDB calls.",
    repo: "https://github.com/dn237/MovieRec_Telegram-Bot",
    live: { label: "Try @MoviesRec_TeleBot", href: "https://t.me/MoviesRec_TeleBot" },
  },
];

export const smallerWork = [
  {
    title: "Checking Acyclicity",
    note: "Java. Detects cycles in a directed graph using sink removal, and reports the cycle path.",
    href: "https://github.com/dn237/Checking_Acyclicity",
  },
  {
    title: "Crossmath Puzzle",
    note: "Kotlin. A grid maths puzzle game with a solver that generates and validates boards.",
    href: "https://github.com/dn237/Crossmath_Puzzle",
  },
];

export const skills: Record<string, string[]> = {
  Languages: ["Python", "Kotlin", "Java", "JavaScript", "SQL"],
  Frameworks: ["Django", "Jetpack Compose", "Astro"],
  Data: ["SQLite", "MySQL", "Room", "REST APIs"],
  "Tools & practice": ["Git", "MVVM", "Decap CMS", "Figma", "Cloud VMs"],
};

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

import caseStudiesJson from "./case-studies.json";

export type CaseStudy = {
  summary: string;
  problem: string;
  decisions: { title: string; detail: string }[];
  outcomes: string[];
};

const caseStudies: Record<string, CaseStudy> = caseStudiesJson;

export const getCaseStudy = (slug: string): CaseStudy | undefined => caseStudies[slug];
