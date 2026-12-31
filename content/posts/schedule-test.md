---
title: "Schedule Test: Timed Publishing"
description: "A test post to verify that scheduled publishing works. This post should appear automatically after its publishAt time passes."
publishAt: "2026-12-31T09:55:00"
tags: ["test", "scheduling"]
draft: false
---

# Schedule Test

This post exists to verify that ISR-based scheduled publishing works correctly.

If you can see this on `/blog` and at `/blog/schedule-test`, the publish schedule is working. The post was set to go live at **9:55 AM WAT on December 31, 2026**.

## How it works

1. The `publishAt` frontmatter field is set to a future date.
2. Before that time, `/blog/schedule-test` returns a 404 and the post doesn't appear in the blog list, sitemap, or RSS feed.
3. After that time, the next ISR revalidation (up to 1 hour) picks it up and serves it.

You can safely delete this post after confirming it works.
