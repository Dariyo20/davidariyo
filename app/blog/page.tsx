import type { Metadata } from "next";
import Link from "next/link";
import { getLivePosts } from "@/lib/posts";
import { site } from "@/data/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Writing",
  description: `Articles on backend engineering, system design, and production lessons by ${site.name}.`,
  openGraph: {
    title: `Writing | ${site.name}`,
    description: `Articles on backend engineering, system design, and production lessons by ${site.name}.`,
    url: `${site.url}/blog`,
  },
  alternates: { canonical: `${site.url}/blog` },
};

export default function BlogPage() {
  const posts = getLivePosts();

  return (
    <section className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">
        Writing
      </h1>
      <p className="mt-2 text-muted">
        Thoughts on backend engineering, system design, and shipping production
        software.
      </p>

      {posts.length === 0 ? (
        <p className="mt-12 text-muted">No posts yet. Check back soon.</p>
      ) : (
        <ul className="mt-12 divide-y divide-border">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block py-6 transition-colors"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h2 className="text-lg font-semibold text-fg group-hover:text-accent transition-colors">
                    {post.title}
                  </h2>
                  <span className="shrink-0 text-sm text-faint">
                    {formatDate(post.publishAt)} &middot; {post.readTime}
                  </span>
                </div>
                <p className="mt-1 text-muted line-clamp-2">
                  {post.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
