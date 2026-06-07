import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with David Ariyo. Open to remote engineering roles. Reach out by email, LinkedIn, or GitHub.",
};

// /contact: clear ways to reach David.
export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-16 sm:pt-20">
      <Contact />
    </div>
  );
}
