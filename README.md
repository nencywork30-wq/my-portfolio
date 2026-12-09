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

On Vercel, the site uses `VERCEL_PROJECT_PRODUCTION_URL` when `SITE_URL` is unset and Vercel exposes its system environment variables. Set `SITE_URL` explicitly if you want Google to use a different production domain.

### Google Search Console

1. Add your live homepage as a URL-prefix property in [Google Search Console](https://search.google.com/search-console/).
2. To verify with an HTML tag, copy its `content` value into the deployment’s `GOOGLE_SITE_VERIFICATION` environment variable, redeploy, and click **Verify** in Search Console.
3. After verification, submit `sitemap.xml` under **Sitemaps** and use **URL Inspection** to request indexing for the live homepage.

## Content and contact

Portfolio content is in `src/data/portfolio.ts`, and the downloadable CV is in `public/resume/`. Selected Work features a screenshot of the portfolio itself and illustrations for contributions documented in the CV.

The contact form sends through the [Resend Email API](https://resend.com/docs/api-reference/emails/send-email). Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in the deployment's server environment or in `.env.local` for local testing. Use a sending address on a domain verified in Resend. Messages go to the portfolio email in `src/data/portfolio.ts`, with the visitor's address set as Reply-To. After configuring the deployment, submit a test message and check the receiving inbox. Visitors can email directly if form delivery fails.

GSAP coordinates the portrait shutters, CSS 3D portrait planes, project assemblies, career timeline, skills, and viewport text reveals. Move the pointer to tilt the portrait and press and hold it to separate its planes. Space and Enter also support holding, and Portrait layers toggles the effect without needing to hold. On touch screens the intro plays automatically, scroll animations load as sections approach, and work history stays in the normal page flow. Touch devices use native scrolling. The NENCY footer responds to pointer, touch, and keyboard input, with sound available on demand. Reduced-motion visitors see the settled layouts.
