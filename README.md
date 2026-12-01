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

Static hosting can't run server code, so forms post to [Web3Forms](https://web3forms.com).
The access key (`web3formsKey` in `src/data/site.ts`) is public by design; submissions are emailed to the address tied to it. Submit the live form once after deploying to confirm delivery.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it.
One-time setup: in the repo, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.

### Custom domain later

In `astro.config.mjs`, set `site` to your domain and `base` to `'/'`, then add the domain under Settings → Pages.

## Booking a 30 minute call (Calendly)

Every "Book a 30 min call" button opens a popup. To turn on live booking, create a free Calendly
account, make a 30 minute One-on-One event type, connect your calendar, and paste the event link into
`bookingUrl` in `src/data/site.ts`. Until then the popup shows a request form that emails your preferred
time. Without JavaScript the buttons go to the contact page.
