import Link from "next/link";
import { type Project } from "@/data/projects";
import { ArrowIcon } from "./Icons";

// Project card linking through to the detail page. Used on home and /work.
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group relative block rounded-2xl border border-border bg-bg p-7 transition-colors hover:border-accent/50 sm:p-9"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-2xl font-bold tracking-tight text-fg">
          {project.title}
        </h3>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-transform group-hover:translate-x-0.5">
          View
          <ArrowIcon />
        </span>
      </div>

      <p className="mt-1.5 text-base font-medium text-muted">
        {project.summary}
      </p>

      <p className="mt-4 text-sm leading-relaxed text-muted">
        {project.problem}
      </p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-faint"
          >
            {tech}
          </li>
        ))}
      </ul>
    </Link>
  );
}
