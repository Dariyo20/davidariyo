// Edit this file to update the work shown on the site.
// Each project renders as a card on /work and gets its own page at /work/[slug].
// Keep summaries to one line. List the real stack in `stack`.

export type Project = {
  // URL segment for the detail page, e.g. /work/daily-manna.
  slug: string;
  title: string;
  // One line shown under the title on cards.
  summary: string;
  // David's role on the project.
  role: string;
  // The problem this system solved (short paragraph).
  problem: string;
  // What David built and owned (short paragraph).
  built: string;
  // Bullet points shown on the detail page.
  highlights: string[];
  // Stack tags rendered as pills.
  stack: string[];
  // Optional live or repo link. Leave undefined to hide the link.
  link?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    slug: "daily-manna",
    title: "Daily Manna",
    summary: "Global devotional platform for Deeper Life Church.",
    role: "Solo backend engineer",
    problem:
      "A daily devotional read by millions across 190+ countries needed one production backend to power web, Android, and iOS without falling over under concurrent load.",
    built:
      "I built the complete backend end to end and run it as a single production system that serves every client. The hard part was the leaderboard: ranking a global audience reading at the same time meant designing reads that stay fast under heavy concurrency. Background work runs through a queue so the request path stays quick.",
    highlights: [
      "Quiz engine with scoring and daily challenges",
      "Reading plans in 12+ languages",
      "Global leaderboard tuned for high-concurrency reads",
      "Three-tier admin system for content and moderation",
      "Queue infrastructure with BullMQ and Upstash Redis",
      "One backend powering web, Android, and iOS",
      "Scaled on Render with MongoDB Atlas",
    ],
    stack: [
      "Node.js",
      "TypeScript",
      "MongoDB Atlas",
      "BullMQ",
      "Upstash Redis",
      "Render",
    ],
    link: { label: "Live site", href: "https://dailymanna.app" },
  },
  {
    slug: "prisms",
    title: "Prisms",
    summary: "Healthcare coordination platform for a confidential client.",
    role: "Sole engineer, 15% to production",
    problem:
      "An early-stage healthcare product sat at roughly 15% complete, with critical patient and clinical workflows unbuilt and no clear path to production.",
    built:
      "I took the codebase from 15% to full production on my own. That meant building the patient and clinical workflows from the ground up on a typed, relational backend, and wiring in the third-party integrations the business ran on.",
    highlights: [
      "Patient and doctor access flows with role-based permissions",
      "Sonography integration",
      "Lab workflows",
      "Appointment management",
      "QuickBooks billing integration",
      "Typed, relational backend on Sequelize and PostgreSQL",
    ],
    stack: ["Node.js", "TypeScript", "Sequelize", "PostgreSQL"],
  },
  {
    slug: "schoologa",
    title: "SchoolOga",
    summary: "SaaS for African private schools. Founder and sole engineer.",
    role: "Founder and sole engineer",
    problem:
      "Private schools across Africa run on spreadsheets and manual billing, with no affordable software built for how they actually operate.",
    built:
      "I founded SchoolOga and built the entire product as sole engineer: a multi-tenant SaaS where one codebase serves many schools in isolation. Billing runs live on Paystack, messaging goes through the WhatsApp Cloud API, and slower work is handled by background queues. It is live with beta schools in Lagos.",
    highlights: [
      "Multi-tenant architecture, one codebase serving many schools",
      "Live Paystack billing",
      "Background queues with BullMQ",
      "WhatsApp Cloud API messaging",
      "Built and run solo as founder",
      "Live with beta schools in Lagos",
    ],
    stack: [
      "Next.js 14",
      "Express",
      "MongoDB",
      "Paystack",
      "BullMQ",
      "WhatsApp Cloud API",
    ],
    link: { label: "Live site", href: "https://schoologa.tech" },
  },
];

// Helper for the detail route and static generation.
export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
