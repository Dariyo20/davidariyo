import Link from "next/link";
import { site } from "@/data/site";
import { MailIcon, LinkedInIcon, GitHubIcon } from "./Icons";

// Slim site footer shown on every page. The full contact CTA lives at /contact.
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <Link href="/" className="text-sm font-semibold text-fg">
            {site.name}
          </Link>
          <p className="text-sm text-faint">
            &copy; {year} {site.name}. {site.location}.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <IconLink href={`mailto:${site.email}`} label="Email">
            <MailIcon />
          </IconLink>
          <IconLink href={site.linkedin} label="LinkedIn" external>
            <LinkedInIcon />
          </IconLink>
          <IconLink href={site.github} label="GitHub" external>
            <GitHubIcon />
          </IconLink>
        </div>
      </div>
    </footer>
  );
}

function IconLink({
  href,
  label,
  external,
  children,
}: {
  href: string;
  label: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {children}
    </a>
  );
}
