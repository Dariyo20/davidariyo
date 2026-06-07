import { site } from "@/data/site";
import { MailIcon, LinkedInIcon, GitHubIcon } from "./Icons";
import SectionHeading from "./SectionHeading";

// Contact section used on /contact. Clear ways to reach David, nothing more.
export default function Contact() {
  return (
    <div>
      <SectionHeading
        label="Contact"
        title="Let's talk"
        description="Hiring, building, or just comparing notes. The fastest way to reach me is email."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <ContactLink
          href={`mailto:${site.email}`}
          icon={<MailIcon className="text-accent" />}
          label={site.email}
        />
        <ContactLink
          href={site.linkedin}
          icon={<LinkedInIcon className="text-accent" />}
          label="LinkedIn"
          external
        />
        <ContactLink
          href={site.github}
          icon={<GitHubIcon className="text-accent" />}
          label="GitHub"
          external
        />
      </div>
    </div>
  );
}

function ContactLink({
  href,
  icon,
  label,
  external,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="inline-flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3 text-sm font-medium text-fg transition-colors hover:border-accent"
    >
      {icon}
      {label}
    </a>
  );
}
