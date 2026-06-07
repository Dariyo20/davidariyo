import type { Metadata } from "next";
import About from "@/components/About";
import Skills from "@/components/Skills";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "About",
  description:
    "David Ariyo is a Lagos-based backend and full-stack engineer who ships solo, fast, and end to end, and is comfortable owning a system from architecture to deployment.",
};

// /about: short bio plus the stack.
export default function AboutPage() {
  return (
    <>
      <div className="mx-auto max-w-5xl px-6 pb-16 pt-16 sm:pt-20">
        <About />

        <div className="mt-16 border-t border-border pt-16">
          <Skills />
        </div>
      </div>

      <CtaBand />
    </>
  );
}
