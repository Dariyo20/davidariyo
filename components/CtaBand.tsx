import Link from "next/link";
import { site } from "@/data/site";
import { MailIcon, ArrowIcon } from "./Icons";

// Closing call to action shown at the bottom of the home and work pages.
export default function CtaBand() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
          <h2 className="max-w-xl text-2xl font-bold tracking-tight text-fg sm:text-3xl">
            Looking for an engineer who can own a system end to end?
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            I am open to remote engineering roles. The fastest way to reach me
            is email.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover"
            >
              <MailIcon />
              Email me
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
            >
              More ways to reach me
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
