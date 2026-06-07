// Edit this file to update the Skills section.
// Each group renders as a labelled cluster of tags.

export type SkillGroup = {
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "REST APIs"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js"],
  },
  {
    label: "Databases",
    items: ["MongoDB", "PostgreSQL", "Sequelize"],
  },
  {
    label: "Infrastructure",
    items: ["BullMQ", "Upstash Redis", "Render", "MongoDB Atlas"],
  },
  {
    label: "Integrations",
    items: [
      "Paystack",
      "QuickBooks",
      "Cloudinary",
      "WhatsApp Cloud API",
      "Nodemailer",
    ],
  },
];
