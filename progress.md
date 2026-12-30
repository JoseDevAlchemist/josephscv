# Progress

The AI keeps this file up to date. Read it at the start of every session. After each step, tick the box, update "Now", and add one line to the log. Never tick a step you haven't checked in the browser.

## Now

- Current step: 3
- Next action: wait for Joseph to open the home page on laptop and phone
- Waiting for Joseph: approve the home page and say what to change

## Steps

- [x] 1. Set up the project
- [x] 2. Build the home page
- [ ] 3. Joseph approves the home page on laptop and phone
- [ ] 4. Build the five project pages
- [ ] 5. Clean up: slop, text, accessibility, speed
- [ ] 6. Joseph reads all the text and approves it
- [ ] 7. Push to GitHub and deploy on Vercel
- [ ] 8. Replace the YouTube video, then share the link

## Files still to come from Joseph

Tick each one when the file is in `stockfiles/` and showing on the site.

- [ ] `tujijue.png`: phone screenshot
- [ ] `tujijue.mp4`: phone recording, 15 to 30 seconds
- [ ] `transfer.png`: screenshot while connected, with a sample folder open
- [ ] `transfer.mp4`: a file moving between the laptop and the phone
- [ ] `pedigree-pos.mp4`: one sale, using sample data only
- [ ] `joseph.jpg`: photo for the About section
- [ ] New `hero-keyboard.mp4` and `hero-poster.jpg`: Joseph's own typing video

## Decisions

| Date | Decision | Reason |
|---|---|---|
| 2026-12-30 | Next.js on Vercel | Joseph's Vital Based and Pedigree Leather sites already use it |

## Suggestions for Joseph

Text or design ideas that need a yes before they go in.

## Problems

Anything broken, what was tried, and whether it is fixed.

- Reading image files during render caused a Next.js prerender error with Cache Components. Fixed by generating `lib/media-manifest.json` in `npm run media` and reading the manifest instead.

## Log

Newest first. Format: date, step, what changed, what was checked.

- 2026-12-30: Step 2. Built all seven home sections, hero video with pause button and reduced-motion fallback, missing-media frames, `frontend-design` type and spacing. Ran `remove-ai-slop`: no eyebrow labels, lines, borders, gradients, pills, arrows or invented text; checked home at 390px and 1440px, plus reduced motion, pause button and plain-hero fallback. Lint and TypeScript clean.
- 2026-12-30: Step 1. Unpacked the starter kit, set up plain CSS with `styles/colors.css`, `lib/projects.ts`, `npm run media`, favicon and gitignore. Checked blank page at 390px and 1440px: `#14100D` background, Spotlight favicon, no errors.
