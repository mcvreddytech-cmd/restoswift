# RestoSwift Solutions website

The website for [restoswift.in](https://restoswift.in): a static [Astro](https://astro.build) site with TypeScript, plain CSS and no UI framework.

## Local development

Requires Node 22.12 or later.

```sh
npm ci
npm run dev        # http://localhost:4321
npm run verify     # lint, type check and production build
npm run preview    # serve the production build from dist/
```

The first build encodes every image and takes a minute or two. Later builds use the cache and take seconds.

## Deployment

The site is hosted on GitHub Pages. The old site was served straight from the root of `main`. This one has to be built first, which `.github/workflows/deploy.yml` does on every push to `main`.

**Do these in order. Merging first would take the live site down, because `main` no longer has an `index.html` at its root.**

1. In the GitHub repository, open **Settings > Pages** and change **Source** from "Deploy from a branch" to "GitHub Actions". The current site stays online.
2. Check that **Custom domain** still says `restoswift.in`.
3. Merge into `main`. The workflow verifies, builds and publishes.

To roll back, set the source back to "Deploy from a branch" and restore `legacy/index.html` to the root of `main`.

The old address `/RestoSwift_Responsive_Website.html` and the old in-page links (`/#services`, `/#contact` and so on) redirect to the matching new pages.

## Contact form

GitHub Pages cannot receive form submissions, so the form has two modes:

| `PUBLIC_FORM_ENDPOINT` | What happens |
| --- | --- |
| Not set (default) | The form prepares an email to hello@restoswift.in in the visitor's own email app and says clearly that nothing has been sent yet. |
| Set | The form posts JSON to that address. It shows success only after a 2xx response, and keeps the visitor's text if sending fails. |

To turn on direct sending, create a form with a provider that accepts JSON posts, then add its address as a repository variable named `PUBLIC_FORM_ENDPOINT` under **Settings > Secrets and variables > Actions > Variables**. The address is public in the page source, so never use one that contains a secret. The form has a honeypot field. Turn on the provider's own spam filter as well.

## Where things are

```
src/data/          Copy for systems, solutions, navigation and contact details
src/pages/         One file per page
src/components/    Page sections
src/scripts/       Shared curve drawing and motion helpers
src/styles/        Design tokens and base styles
src/assets/        Source images, resized and converted at build time
public/media/      Web versions of the film, with captions
legacy/            The previous site, kept for reference and not published
```

## Design system

The identity comes from the brand film: every system sits on its own plate, and RestoSwift is the one blue line that connects them.

- **Colour.** Ink and blue are sampled from the logo, dark walnut and porcelain from the film. Blue is kept for the line, links and actions.
- **Type.** Montserrat, as in the film, served from this site.
- **The line.** Used where something is really connected or in sequence. It is not decoration.
- **Motto.** The verb is blue and the rest is ink, as in the closing frame of the film.
- **Logo.** Always on a light field. The background was removed from the supplied JPG, and the small header version leaves out the tagline, which is unreadable at that size.
- **Motion.** Each animation shows separate systems connecting, tangled channels merging, or one site becoming many. All of it stops for visitors who prefer reduced motion.

Tokens are in `src/styles/global.css`.

## Film

`public/media` has 1080p and 720p versions of the 30-second promo. The 57 MB original is not in this repository, so keep it somewhere safe. The clip in the growth section is a shortened, silent excerpt from the 90-second film. The page states that the voice is synthetic, as the film's own notes ask.

## Known limits

- Astro is pinned to version 6, and `@astrojs/language-server` to 2.16, because newer versions need Node 22.23 or later. `npm audit` reports advisories against these versions. Upgrade Node, then Astro, to clear them.
