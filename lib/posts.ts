import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { toZonedTime } from "date-fns-tz";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const TIMEZONE = "Africa/Lagos";

export interface PostFrontmatter {
  title: string;
  description: string;
  publishAt: string;
  tags: string[];
  coverImage?: string;
  canonical?: string;
  draft: boolean;
}

export interface PostMeta extends PostFrontmatter {
  slug: string;
  readTime: string;
}

export interface Post extends PostMeta {
  contentHtml: string;
}

function isPublished(frontmatter: PostFrontmatter): boolean {
  if (frontmatter.draft) return false;
  const publishDate = toZonedTime(new Date(frontmatter.publishAt), TIMEZONE);
  const now = toZonedTime(new Date(), TIMEZONE);
  return publishDate.getTime() <= now.getTime();
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

function parsePost(slug: string): { frontmatter: PostFrontmatter; content: string } | null {
  const filePath = path.join(POSTS_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { frontmatter: data as PostFrontmatter, content };
}

export function getLivePosts(): PostMeta[] {
  const slugs = getAllSlugs();
  const posts: PostMeta[] = [];

  for (const slug of slugs) {
    const parsed = parsePost(slug);
    if (!parsed) continue;
    if (!isPublished(parsed.frontmatter)) continue;

    posts.push({
      ...parsed.frontmatter,
      slug,
      readTime: readingTime(parsed.content).text,
    });
  }

  posts.sort(
    (a, b) =>
      new Date(b.publishAt).getTime() - new Date(a.publishAt).getTime()
  );

  return posts;
}

async function renderMarkdown(content: string): Promise<string> {
  const { remark } = await import("remark");
  const html = (await import("remark-html")).default;
  const result = await remark().use(html).process(content);
  return result.toString();
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const parsed = parsePost(slug);
  if (!parsed) return null;
  if (!isPublished(parsed.frontmatter)) return null;

  const contentHtml = await renderMarkdown(parsed.content);

  return {
    ...parsed.frontmatter,
    slug,
    readTime: readingTime(parsed.content).text,
    contentHtml,
  };
}

export { isPublished };
