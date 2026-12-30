# David Ogunbanjo — Portfolio

A single-page portfolio built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and Lucide.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Edit content

Update copy, projects, experience, skills, education, and social links in `src/data/content.ts`. Project demo and source links use `demoUrl` and `repoUrl`; set either to `null` to render the built-in placeholder state.

The resume is served from `public/David_Ogunbanjo_Resume.pdf`.

## Add project screenshots

1. Add a screenshot or GIF to `public/projects/`.
2. Extend `Project` in `src/data/content.ts` with an image field.
3. Pass the image into `ProjectCard` in `src/components/Portfolio.tsx` and replace the gradient placeholder visual.

Until real screenshots exist, cards intentionally show their project-specific gradient and repository name.

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import it at <https://vercel.com/new>.
3. Keep the detected Next.js build settings and deploy.

Before launch, update the TODO values in `LINKS` in `src/data/content.ts`, especially `siteUrl` and `portfolioRepo`.
