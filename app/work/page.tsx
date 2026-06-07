import type { Metadata } from "next";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected production systems David Ariyo built and owned end to end, from architecture to deployment.",
};

// /work: the full list of projects. Cards link to per-project detail pages.
export default function WorkPage() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-5xl px-6 pb-20 pt-16 sm:pt-20">
          <SectionHeading
            label="Selected Work"
            title="Production systems, built end to end"
            description="Each of these I owned from architecture to deployment. Open one to see the problem, what I built, and the stack."
          />

          <div className="grid grid-cols-1 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
