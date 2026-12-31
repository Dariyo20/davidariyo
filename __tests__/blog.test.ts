import fs from "fs";
import path from "path";
import matter from "gray-matter";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

const PAST_POST = {
  title: "Past Post",
  description: "A published post.",
  publishAt: "2020-01-01T00:00:00",
  tags: ["test"],
  draft: false,
};

const FUTURE_POST = {
  title: "Future Post",
  description: "A scheduled post.",
  publishAt: "2099-01-01T00:00:00",
  tags: ["test"],
  draft: false,
};

const DRAFT_POST = {
  title: "Draft Post",
  description: "A draft post.",
  publishAt: "2020-01-01T00:00:00",
  tags: ["test"],
  draft: true,
};

function writeTempPost(slug: string, frontmatter: Record<string, unknown>) {
  const content = matter.stringify("Test body content for " + slug, frontmatter);
  fs.writeFileSync(path.join(POSTS_DIR, `${slug}.md`), content, "utf-8");
}

function cleanupTempPosts() {
  for (const slug of ["test-past", "test-future", "test-draft"]) {
    const p = path.join(POSTS_DIR, `${slug}.md`);
    if (fs.existsSync(p)) fs.unlinkSync(p);
  }
}

beforeAll(() => {
  if (!fs.existsSync(POSTS_DIR)) fs.mkdirSync(POSTS_DIR, { recursive: true });
  writeTempPost("test-past", PAST_POST);
  writeTempPost("test-future", FUTURE_POST);
  writeTempPost("test-draft", DRAFT_POST);
});

afterAll(() => {
  cleanupTempPosts();
});

function freshImport() {
  jest.resetModules();
  return require("@/lib/posts") as typeof import("@/lib/posts");
}

describe("Post visibility filtering", () => {
  test("past non-draft post appears in live list", () => {
    const { getLivePosts } = freshImport();
    const slugs = getLivePosts().map((p) => p.slug);
    expect(slugs).toContain("test-past");
  });

  test("future post is hidden from live list", () => {
    const { getLivePosts } = freshImport();
    const slugs = getLivePosts().map((p) => p.slug);
    expect(slugs).not.toContain("test-future");
  });

  test("draft post is hidden from live list", () => {
    const { getLivePosts } = freshImport();
    const slugs = getLivePosts().map((p) => p.slug);
    expect(slugs).not.toContain("test-draft");
  });
});

describe("Single post retrieval", () => {
  test("future post returns null (would 404)", async () => {
    const { getPostBySlug } = freshImport();
    const post = await getPostBySlug("test-future");
    expect(post).toBeNull();
  });

  test("draft post returns null (would 404)", async () => {
    const { getPostBySlug } = freshImport();
    const post = await getPostBySlug("test-draft");
    expect(post).toBeNull();
  });

  test("nonexistent slug returns null", async () => {
    const { getPostBySlug } = freshImport();
    const post = await getPostBySlug("does-not-exist");
    expect(post).toBeNull();
  });
});

describe("isPublished logic", () => {
  test("returns true for non-draft post in the past", () => {
    const { isPublished } = freshImport();
    expect(isPublished(PAST_POST as any)).toBe(true);
  });

  test("returns false for future post", () => {
    const { isPublished } = freshImport();
    expect(isPublished(FUTURE_POST as any)).toBe(false);
  });

  test("returns false for draft post", () => {
    const { isPublished } = freshImport();
    expect(isPublished(DRAFT_POST as any)).toBe(false);
  });
});

describe("Sitemap excludes non-live posts", () => {
  test("sitemap contains past post but not future/draft", () => {
    jest.resetModules();
    const sitemap = require("@/app/sitemap").default as () => Array<{ url: string }>;
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.some((u) => u.includes("/blog/test-past"))).toBe(true);
    expect(urls.some((u) => u.includes("/blog/test-future"))).toBe(false);
    expect(urls.some((u) => u.includes("/blog/test-draft"))).toBe(false);
  });
});

describe("RSS excludes non-live posts", () => {
  test("RSS feed contains past post but not future/draft", async () => {
    jest.resetModules();
    const { GET } = require("@/app/rss.xml/route") as { GET: () => Response };
    const response = GET();
    const xml = await response.text();
    expect(xml).toContain("test-past");
    expect(xml).not.toContain("test-future");
    expect(xml).not.toContain("test-draft");
  });
});
