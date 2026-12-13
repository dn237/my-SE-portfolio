import type { Project } from "../src/lib/projects";

// Copy ONLY the object between { and } into the projects array in
// src/lib/projects.ts. Replace the example text before publishing.
// This template is not imported by the site and never appears as a project.
export const projectTemplate = {
  slug: "my-new-project", // Unique, lowercase, hyphen-separated; becomes the URL.
  title: "My New Project",
  tagline: "One sentence explaining what it does and who it helps.",
  category: "Python · Full-stack web",
  year: "2026",
  role: "Describe your own contribution; say whether it was solo or team work.",
  stack: ["Python", "Django", "PostgreSQL"],
  problem: "Who needed this, and what problem did they face?",
  features: ["First key feature", "Second key feature"],
  challenge: "A technical challenge, your decision, and why you chose it.",
  outcome: "What you actually delivered. Use targets instead for unfinished work.",
  next: "One realistic next step.",
  repo: "https://github.com/YOUR-USERNAME/YOUR-REPOSITORY",
  preview: {
    title: "Main workflow",
    description: "Describe the workflow your real screenshots will demonstrate.",
    media: [], // Leave empty until you have real images or recordings.
  },
  // Optional: remove the // to enable, and replace the example values.
  // live: { label: "Try the demo", href: "https://YOUR-DEMO-URL" },
  // status: "in-progress",
  // phase: "Describe the current stage accurately.",
  // targets: ["A measurable goal, not an achieved result."],
} satisfies Project;