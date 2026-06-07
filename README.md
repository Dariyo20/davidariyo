# David Ariyo — Portfolio

A fast, single-page personal portfolio for David Ariyo, backend and full-stack engineer.

Built with Next.js (App Router), TypeScript, and Tailwind CSS. No heavy
dependencies, no runtime animation libraries, optimised for fast loads.

## Tech

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- Self-hosted Inter font via `next/font`
- Dynamic Open Graph image and favicon via `next/og`
- Light and dark mode with a no-flash theme script

## Run locally

Requires Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build locally
```

## Editing content

All copy and data live in plain files so they are easy to update:

- `data/site.ts` — name, role, email, social links, and the deploy URL used
  for metadata and Open Graph tags.
- `data/projects.ts` — the Selected Work cards. Add or edit entries in the
  `projects` array. Each project has a title, summary, problem, what was built,
  a `stack` array of tags, and an optional `link`.
- `data/skills.ts` — the Skills groups.

Adding a project automatically creates its detail page at `/work/[slug]`, adds
it to the `/work` list and the home page, and includes it in the sitemap. Set a
unique `slug` for each.

Section components live in `components/`. Pages are assembled under `app/`.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js. No configuration is needed. Click **Deploy**.
4. After the first deploy, copy your production URL (for example
   `https://your-name.vercel.app`) into `url` in `data/site.ts`, then commit
   and push. This keeps Open Graph and sitemap URLs correct.

To deploy from the command line instead:

```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production deploy
```

## Project structure

```
app/
  layout.tsx           Root layout: header, footer, metadata, fonts, theme
  page.tsx             Home (hero, featured work, CTA)
  work/page.tsx        All projects
  work/[slug]/page.tsx Per-project detail page
  about/page.tsx       About + skills
  contact/page.tsx     Contact
  not-found.tsx        404 page
  globals.css          Tailwind import and design tokens
  opengraph-image.tsx  Generated social share card
  icon.tsx             Generated favicon
  robots.ts            robots.txt
  sitemap.ts           sitemap.xml
components/             Header, Footer, section and UI components
data/                  Editable content (site, projects, skills)
```

## Routes

| Route          | Page                                  |
| -------------- | ------------------------------------- |
| `/`            | Home: hero, featured work, CTA        |
| `/work`        | All projects                          |
| `/work/[slug]` | Project detail (one per project)      |
| `/about`       | About and skills                      |
| `/contact`     | Contact links                         |
