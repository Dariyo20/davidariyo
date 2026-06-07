import Link from "next/link";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";
import { ArrowIcon } from "./Icons";

// Home section: the work that carries the credibility. Cards link to detail pages.
export default function FeaturedWork() {
  return (
    <section className="border-t border-border bg-surface/50">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading
            label="Selected Work"
            title="Production systems, built end to end"
            description="Three systems I owned from architecture to deployment. Each one shipped and runs in production."
          />
          <Link
            href="/work"
            className="mb-10 hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover sm:inline-flex"
          >
            All work
            <ArrowIcon />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
