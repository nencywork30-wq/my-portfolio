# Nency Shah · Developer Portfolio

A responsive portfolio built with the Next.js App Router, TypeScript, Tailwind CSS, GSAP, Lenis and Inter.

## Local setup

Use Node.js 20.9 or newer and npm. The build fetches Inter from Google Fonts and Next.js serves the resulting font files locally.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Verification

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Deployment

Import the project into a Next.js-compatible host, or run `npm ci`, `npm run build` and `npm start` on a Node.js host. Set `SITE_URL` to your production origin before building so the canonical URL, social previews, sitemap and robots metadata use the correct domain.

## Content and contact

Portfolio content is in `src/data/portfolio.ts`, and the downloadable CV is in `public/resume/`. The selected-work illustrations represent contributions documented in the CV. Add education, personal profiles and project links once their details are available.

The contact form validates inputs and opens an email draft. Direct form delivery is pending until an email service and submission endpoint are configured. The email, phone and LinkedIn links work independently of the form.

GSAP coordinates the portrait shutters, CSS 3D portrait planes, project assemblies, career timeline, skills, and viewport text reveals. Move the pointer to tilt the portrait and press and hold it to separate its planes. Space and Enter also support holding, and Portrait layers toggles the effect without needing to hold. The NENCY footer responds to pointer, touch, and keyboard input, with sound available on demand. Touch devices retain native scrolling, and reduced-motion visitors see the settled layouts.
