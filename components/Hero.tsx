import { site } from "@/data/site";
import { MailIcon, LinkedInIcon, GitHubIcon } from "./Icons";

// Hero: name, positioning line, one-sentence proof, and the primary CTAs.
export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Subtle accent glow, sits behind the content. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="mx-auto max-w-5xl px-6 pb-20 pt-20 sm:pt-28">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Available for remote engineering roles
        </p>

        <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-fg sm:text-6xl">
          {site.name}
        </h1>

        <p className="mt-5 max-w-2xl text-xl font-medium leading-snug text-fg sm:text-2xl">
          Backend and full-stack engineer. I ship production systems solo, end
          to end.
        </p>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          I built the backend serving millions of daily users across 190+
          countries.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover"
          >
            <MailIcon />
            Email me
          </a>

          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <LinkedInIcon />
            LinkedIn
          </a>

          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <GitHubIcon />
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
