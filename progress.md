# Progress

The AI keeps this file up to date. Read it at the start of every session. After each step, tick the box, update "Now", and add one line to the log. Never tick a step you haven't checked in the browser.

## Now

- Current step: 5
- Next action: Joseph runs the build, commit and push; then finish clean up (guidelines, structured data, Lighthouse)
- Waiting for Joseph: build and review of SEO changes

## Steps

- [x] 1. Set up the project
- [x] 2. Build the home page
- [x] 3. Joseph approves the home page on laptop and phone
- [x] 4. Build the three project pages
- [ ] 5. Clean up: slop, text, accessibility, speed
- [ ] 6. Joseph reads all the text and approves it
- [ ] 7. Push to GitHub and deploy on Vercel
- [ ] 8. Replace the YouTube video, then share the link

## Files still to come from Joseph

Tick each one when the file is in `stockfiles/` and showing on the site.

- [ ] `tujijue.png`: phone screenshot; card and media stay hidden until it arrives
- [ ] `tujijue.mp4`: phone recording, 15 to 30 seconds
- [ ] `transfer.png`: screenshot while connected, with a sample folder open; card and media stay hidden until it arrives
- [ ] `transfer.mp4`: a file moving between the laptop and the phone
- [ ] `pedigree-pos.mp4`: one sale, using sample data only
- [ ] `joseph.jpg`: photo for the About section
- [ ] New `hero-keyboard.mp4` and `hero-poster.jpg`: Joseph's own typing video

## Decisions

| Date | Decision | Reason |
|---|---|---|
| 2026-12-30 | Next.js on Vercel | Joseph's Vital Based and Pedigree Leather sites already use it |
| 2026-12-30 | Vital Based Homecare, Pedigree Leather and contributed site cards open live sites in new tab; Pedigree POS, Tujijue, Transfer cards open pages on this site | Joseph's approval |
| 2026-12-30 | Three project pages only: Pedigree POS, Tujijue, Transfer | Joseph's approval |
| 2026-12-30 | Hide Tujijue and Transfer cards until their pictures arrive; contribution pictures show full width aligned to top; a third less section space on phones | Joseph's approval |
| 2026-12-30 | Only edit files; Joseph runs build, commit and push himself | Joseph's instruction |
| 2026-12-30 | Next-project link skips missing pictures; `[Project] \| Joseph Karuga` titles; shared Open Graph helper with 1200x630 preview; noindex for project pages without a picture | Joseph's approval |

## Suggestions for Joseph

Text or design ideas that need a yes before they go in.

## Problems

Anything broken, what was tried, and whether it is fixed.

- Reading image files during render caused a Next.js prerender error with Cache Components. Fixed by generating `lib/media-manifest.json` in `npm run media` and reading the manifest instead.
- A dynamic `[slug]` route caused a Next.js instant-navigation error with Cache Components. Fixed by using three static route files instead.

## Log

Newest first. Format: date, step, what changed, what was checked.

- 2026-12-30: Step 5 (SEO). Added `lib/metadata.ts` helper, `metadataBase`, home title, per-page Open Graph and titles with `| Joseph Karuga`, 1200x630 `app/opengraph-image.png`, `app/sitemap.ts`, `app/robots.txt`, noindex until picture exists and next-project link skipping missing pictures. Updated `prompt.md` and `progress.md`. Files edited only; no build, commit or push.
- 2026-12-30: Steps 3 and 4. Applied Joseph's six changes: external cards opened in new tab, three static project pages, card hover/focus and screen-reader new-tab hints, full-width contribution pictures, hidden Tujijue and Transfer cards, tighter phone spacing. Updated `prompt.md` to match. Ran `remove-ai-slop`: no eyebrow labels, lines, borders, gradients, pills, arrows or invented text; checked home and all three project pages at 390px and 1440px, clicked every link, no console errors. Lint and TypeScript clean.
- 2026-12-30: Step 2. Built all seven home sections, hero video with pause button and reduced-motion fallback, missing-media frames, `frontend-design` type and spacing. Ran `remove-ai-slop`: no eyebrow labels, lines, borders, gradients, pills, arrows or invented text; checked home at 390px and 1440px, plus reduced motion, pause button and plain-hero fallback. Lint and TypeScript clean.
- 2026-12-30: Step 1. Unpacked the starter kit, set up plain CSS with `styles/colors.css`, `lib/projects.ts`, `npm run media`, favicon and gitignore. Checked blank page at 390px and 1440px: `#14100D` background, Spotlight favicon, no errors.
