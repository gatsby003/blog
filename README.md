# blog

A minimal blog built with [Next.js](https://nextjs.org) (App Router), TypeScript and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint

## Content

Posts live in `src/lib/posts.ts`. The index page lists them; `src/app/posts/[slug]/page.tsx` renders each one.
