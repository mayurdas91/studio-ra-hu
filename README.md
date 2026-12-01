# Studio Ra Hu

Portfolio site for Studio Ra Hu, built with [Astro](https://astro.build) and deployed to GitHub Pages.

Live at: https://studiorahu.vercel.app (also mirrored on GitHub Pages at https://mayurdas91.github.io/studio-ra-hu/)

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321/
npm run build    # outputs to dist/
```

## Where things live

| What | Where |
| --- | --- |
| Case studies (one Markdown file each) | `src/content/work/` |
| Case study images and client logos | `src/assets/work/` |
| Services, process steps, form email | `src/data/site.ts` |
| Colours, fonts, animations | `src/styles/global.css` |
| Pages | `src/pages/` |

## Adding or editing a case study

1. Copy any file in `src/content/work/` and rename it. The file name becomes the URL.
2. Fill in the frontmatter at the top. `order` sets its position; `featured: true` puts it on the home page (the first three are shown).
3. Write the story under the four headings.
4. Add images to `src/assets/work/` and reference them:
   ```yaml
   cover: ../../assets/work/my-cover.jpg
   coverAlt: Short description of the image
   logo: ../../assets/work/client-logo.svg
   ```
   Astro resizes and compresses them at build time.
5. Add `results:` only with numbers the client has verified.
6. Remove `placeholder: true` when the write-up is final. That hides the draft flag.

## Design: clean agency look

- Colours, type and layout live in `src/styles/global.css` (tokens at the top): warm white, deep navy and one orange accent, set in Manrope (self-hosted from npm, so no Google Fonts request).
- The hero headline is a fixed first line plus a typewriter line. Phrases are `heroPhrases` in `src/data/site.ts`; the typing logic is `startTypewriter` in `src/layouts/Base.astro`. A hidden copy of the longest phrase reserves the line's space, so the layout never shifts. Under `prefers-reduced-motion` the first phrase stays as static text, and screen readers get the full sentence.
- Hero artwork is `src/components/Collage.astro`; placeholder case-study art is `CaseArt.astro`.
- Motion (all in `src/layouts/Base.astro`): scroll progress bar, line-by-line headline reveal, count-up stats, layered parallax, scroll-lit statement words, a marquee that leans with scroll speed, cursor spotlight and magnetic buttons. Everything is switched off under `prefers-reduced-motion`.
- SEO: per-page titles and descriptions, ProfessionalService, WebSite and FAQPage JSON-LD, canonical and Open Graph tags, `sitemap.xml` (`src/pages/sitemap.xml.ts`) and `public/robots.txt`.
- The logo is `src/assets/brand/logo-mask.png`, a transparent cut-out used as a CSS mask. Set `color` on `.logo` to recolour it.
- Placeholder case studies (`placeholder: true`) are hidden from the public site until you finish them.

## Contact form

GitHub Pages can't run server code, so the form posts to [FormSubmit](https://formsubmit.co).
Set `formEmail` in `src/data/site.ts`, deploy, submit the form once, and click the activation link FormSubmit emails you.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it.
One-time setup: in the repo, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.

### Custom domain later

In `astro.config.mjs`, set `site` to your domain and `base` to `'/'`, then add the domain under Settings → Pages.

## Booking a 30 minute call (Google Calendar)

The "Book a 30 min call" popup talks to `api/book.js`, a Vercel serverless function. It lists free
slots from your Google Calendar and creates the event with a Google Meet link and an invite to the
visitor. No secrets live in the repo: set these in Vercel, Project Settings, Environment Variables:

| Variable | Required | Meaning |
| --- | --- | --- |
| `GOOGLE_CLIENT_ID` | yes | OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | yes | OAuth client secret |
| `GOOGLE_REFRESH_TOKEN` | yes | Refresh token for the calendar owner |
| `GOOGLE_CALENDAR_ID` | no | Default `primary` |
| `BOOKING_TIMEZONE` | no | Default `Asia/Kolkata` |
| `BOOKING_HOURS` | no | Default `10:00-18:00` (local time of `BOOKING_TIMEZONE`) |
| `BOOKING_DAYS` | no | Default `1,2,3,4,5` (0 = Sunday) |
| `BOOKING_NOTICE_HOURS` | no | Minimum notice, default `12` |
| `BOOKING_WINDOW_DAYS` | no | How far ahead people can book, default `30` |

If the function is missing or unconfigured (GitHub Pages, Netlify, local dev), the popup falls back to a
request form that emails the preferred time.
