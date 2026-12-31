// Single source of truth for identity, contact, and links.
// Update these values and they flow through the whole site and metadata.

export const site = {
  name: "David Ariyo",
  role: "Backend and Full-Stack Engineer",
  positioning: "Backend and full-stack engineer. I ship production systems solo, end to end.",
  subline:
    "I built the backend serving millions of daily users across 190+ countries.",
  // Used for absolute URLs in metadata and Open Graph. Update after deploy.
  url: "https://davidariyo.vercel.app",
  email: "davidariyo109@gmail.com",
  linkedin: "https://linkedin.com/in/david-ariyo-123da",
  github: "https://github.com/Dariyo20",
  twitter: "https://x.com/davidariyo_",
  hashnode: "https://hashnode.com/@davidariyo",
  location: "Lagos, Nigeria",
} as const;
