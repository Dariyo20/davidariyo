/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingIncludes: {
    "/blog": ["./content/posts/**"],
    "/blog/[slug]": ["./content/posts/**"],
    "/sitemap.xml": ["./content/posts/**"],
    "/rss.xml": ["./content/posts/**"],
  },
};

export default nextConfig;
