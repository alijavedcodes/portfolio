# Ali Javed — Portfolio

Personal portfolio site for **Ali Javed**, Full-Stack Software Engineer · AI/LLM.

Single-page site: hero, selected work (with a live demo), experience, skills, about, and contact.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-based theme tokens)
- **Motion** (Framer Motion) for scroll reveals and the hero animation — respects `prefers-reduced-motion`
- Fonts via `next/font`: Space Grotesk (display), Inter (body), JetBrains Mono (data/labels)

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build && npm run start
```

## Deploy

Deploys as-is on **Vercel** (zero config): import the repo, framework auto-detected as Next.js. Add a custom domain in the Vercel dashboard when ready.

## Structure

- `src/app/` — layout (fonts + metadata), page composition, global theme
- `src/components/` — Hero, Projects, Experience, Skills, About, Contact, Nav, Background, Reveal
- `src/lib/content.ts` — all copy and data, mirrored from the CV (single source of truth)
- `public/` — CV PDF and project images

> Tip: `?still=1` renders all sections immediately (no scroll-reveal) — handy for print/screenshots.

## Hero video

The hero backdrop is a generated chip clip (`public/hero.mp4` / `.webm`) that
**plays once on load and holds the final charged frame** — plus a subtle mouse
parallax so it stays alive. Reduced-motion users get a static still
(`hero-still.jpg`). To swap the clip, replace the files in `public/` (keep the
same names) — `VideoBackdrop.tsx` handles play-once, poster, and fallback.
