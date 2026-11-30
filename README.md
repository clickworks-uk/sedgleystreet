# Sedgley Street Gurdwara — website

A [Next.js](https://nextjs.org) site for Sedgley Street Gurdwara.

> **Status: scaffold.** The structure, routing and components are complete and
> working. All gurdwara-specific text is marked `TODO` and must be replaced
> with real information before this goes live — nothing has been invented.

## Running it locally

```bash
npm install
```

```bash
npm run dev
```

Then open <http://localhost:3000>.

Other commands:

```bash
npm run build && npm run start
```

```bash
npm run lint
```

## Where to change things

There are only two files you need for most changes.

### 1. Content — `content/site.ts`

Every piece of gurdwara information lives here: name, address, telephone,
email, daily and weekly timings, langar details, the list of services, the
events list and the visitor guidance. Change a value here and it updates
everywhere it appears across the site.

Each item still needing real information is marked `TODO`. Search the project
for `TODO` to find everything outstanding:

```bash
grep -rn "TODO" content app
```

The events list drives both the home page preview and the Events page. Dates
are ISO format (`YYYY-MM-DD`); anything whose date has passed moves itself
into "Recently held" automatically.

### 2. Theme — `styles/theme.css`

The palette was sampled from the supplied design: the warm grey header
band is `#5a5856` and the gold rules above and below it are `#eac14f`.

**Typeface:** the design calls for **Katerina**, which is not available
from Google Fonts and must be self-hosted. Until its files are supplied
the site falls back to Barlow Semi Condensed, which is the closest
widely available match. See `public/fonts/README.md` and the commented
`@font-face` block at the top of `app/globals.css` to switch Katerina on.


Every colour, font, spacing and radius in the site resolves back to a CSS
custom property defined in this one file. The values currently in place are
neutral placeholders, not a design decision.

**To apply your own theme**, change the values in `styles/theme.css`. No
component or page file needs editing. The tokens are grouped as:

| Group        | Examples                                           |
| ------------ | -------------------------------------------------- |
| Brand        | `--color-primary`, `--color-accent`                 |
| Surfaces     | `--color-bg`, `--color-surface`, `--color-border`   |
| Typography   | `--font-heading`, `--font-body`, `--text-*`         |
| Layout       | `--container-max`, `--space-*`                      |
| Shape        | `--radius-*`, `--shadow-*`                          |

If your theme ships its own stylesheet, import it at the top of
`app/globals.css` after the theme import, then map its colours onto the tokens
above so the components pick them up.

For web fonts, prefer `next/font` in `app/layout.tsx` over an `@import`, and
assign the resulting CSS variable to `--font-heading` / `--font-body`.

## Project layout

```
app/
  layout.tsx          Root layout: header, footer, metadata, structured data
  page.tsx            Home
  about/              About & History
  services/           Services & Programmes
  events/             Events (splits upcoming from past automatically)
  contact/            Contact & Directions
  globals.css         Base styles and layout primitives
  sitemap.ts          Generated from the nav list
  robots.ts
components/
  SiteHeader.tsx      Sticky header with responsive navigation
  SiteFooter.tsx
  PageHero.tsx        Banner used at the top of interior pages
  nav.ts              The nav list — add a page here and it appears everywhere
content/
  site.ts             All editable site content
lib/
  events.ts           Date sorting and en-GB formatting for events
styles/
  theme.css           Design tokens — the file to swap
```

## Before going live

- [ ] Replace every `TODO` in `content/site.ts`
- [ ] Write the real history and committee sections in `app/about/page.tsx`
- [ ] Fill in the travel directions in `app/contact/page.tsx`
- [ ] Add the Google Maps embed URL to `site.mapEmbedUrl`
- [ ] Set the live domain in `app/sitemap.ts`, `app/robots.ts` and the
      `metadataBase` in `app/layout.tsx`
- [ ] Add Katerina's font files (see `public/fonts/README.md`)
- [ ] Add the home page video to `site.video`
- [ ] Check the charity number and registered name are correct

## Accessibility

The scaffold includes a skip link, visible keyboard focus rings, semantic
landmarks, `aria-current` on the active nav item, a labelled nav toggle with
`aria-expanded`, table headers scoped correctly, and a
`prefers-reduced-motion` guard. Please keep these in place as the site grows.
