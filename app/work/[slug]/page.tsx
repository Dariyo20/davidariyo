import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/data/projects";
import { ArrowIcon } from "@/components/Icons";
import CtaBand from "@/components/CtaBand";

// Pre-render every project page at build time.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

// Per-project SEO and social metadata.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: `${project.summary} ${project.problem}`,
    openGraph: {
      title: `${project.title} | David Ariyo`,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <article>
        <div className="mx-auto max-w-3xl px-6 pb-16 pt-16 sm:pt-20">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-fg"
          >
            <ArrowIcon className="rotate-180" />
            All work
          </Link>

          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {project.role}
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-fg sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              {project.summary}
            </p>
          </div>

          <div className="mt-12 space-y-10">
            <Block label="The problem">
              <p className="text-base leading-relaxed text-muted">
                {project.problem}
              </p>
            </Block>

            <Block label="What I built">
              <p className="text-base leading-relaxed text-muted">
                {project.built}
              </p>
            </Block>

            <Block label="Highlights">
              <ul className="space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-base leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Block>

            <Block label="Stack">
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 text-sm font-medium text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </Block>

            {project.link ? (
              <a
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
              >
                {project.link.label}
                <ArrowIcon className="-rotate-45" />
              </a>
            ) : null}
          </div>
        </div>
      </article>

      <CtaBand />
    </>
  );
}

function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-faint">
        {label}
      </h2>
      {children}
    </section>
  );
}
