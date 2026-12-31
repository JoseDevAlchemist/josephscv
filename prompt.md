# Build Joseph Karuga's portfolio

You are building a personal portfolio website for Joseph Karuga, a web and mobile developer in Nairobi. Joseph is the technology side of Spotlight, a small agency, and each member is sending out their own portfolio. A visitor should see Joseph's work within seconds and be able to contact them on WhatsApp.

## How to work

1. Read `progress.md`, then this whole file. Continue from the step marked in `progress.md`.
2. Work through the steps in order without asking for permission at each one. Stop only where a step says **Stop**.
3. If a file is missing, follow "Missing files" below and carry on.
4. After each step, update `progress.md` and list the files you changed.
5. Only edit the files. Joseph runs the build, commit and push himself.

If two instructions disagree, Joseph's latest message wins, then this file, then the skills.

## Rules

1. **No small text above headings.** No labels, categories, numbers or badges over a title.
2. **No unwanted lines.** No dividers, section borders, outlined cards or heading underlines. Use space and background colour. Keep the keyboard focus ring.
3. **No generic content.** Use the text in this file word for word. Never invent numbers, clients, results, dates, tools or reviews.
4. **Colours live only in `styles/colors.css`,** as CSS variables. Everything else uses `var(--color-...)`. If you need a new colour, add a named variable there.
5. **No private data.** Never show real customers, orders, phone folders or passwords. Client contact details in this file are fine, because they are already on the clients' own websites.
6. **Original work.** kendesigners.com inspired the way projects are displayed. Do not copy its code, wording, logo or images.
7. **Card feedback.** The whole card is one link, with a clear hover and keyboard focus style. Tell screen readers when a link opens in a new tab.
8. **Only edit the files.** Do not run a build, commit or push. Joseph does those himself.

## Skills

They are in `.claude/skills/`.

| Skill | When to use it |
|---|---|
| `frontend-design` | Before writing any styling: type, spacing, layout |
| `remove-ai-slop` | After every page |
| `humanizer` | On any sentence that is not already in this file |
| `web-design-guidelines` | At step 5, to check accessibility, phones and speed |

Where the skills differ from this file: headings and buttons use sentence case, the text is in the first person, and the palette is already decided.

## Tools

Next.js (App Router) with TypeScript and plain CSS. No Tailwind, no component library, no animation library, no database. Every page is static. Deploy on Vercel.

## Design

A dark, warm page where the projects bring the colour. Amber is the one spotlight, so use it for the main button, links and focus ring, and almost nowhere else.

- **Type:** large, confident headings and plain body text. Pick one or two typefaces that suit the work and load them with `next/font`. Avoid Inter, Roboto and Poppins.
- **Alignment:** left, with generous space between sections and about a third less on phones.
- **Browser frame:** website screenshots and the POS sit in a simple frame built from `--color-panel`, with rounded corners. Tujijue sits in a phone frame.
- **Cards:** the whole card is one link. Show the top of the screenshot, cropped to the same shape on every card. Name and text go under the picture.
- **Phones:** one card per row, full width. Nothing scrolls sideways.
- **Motion:** the hero video is the only thing that moves by itself. Respect `prefers-reduced-motion`.

## Home page

Sections in this order.

### 1. Header

"Joseph Karuga" on the left, linking home. On the right: Work, About, Contact. On phones, keep all three visible without a menu button.

### 2. Hero

`hero-keyboard.mp4` fills the background: muted, looping, `playsinline`, with `hero-poster.jpg` showing first and `--color-video-overlay` on top. Add a small pause button with an accessible label. With reduced motion, show the poster only. If the video or poster is missing, show the plain background colour.

> **Joseph Karuga**
>
> I build websites and systems that help businesses sell and stay organised.

Joseph's name is the `h1`. Buttons: **See my work** (goes to the projects) and **WhatsApp me**.

### 3. Work

Heading: **Work**

Five cards in this order. Make the first card the full width and place the other four in two columns. Tujijue and Transfer stay hidden until their pictures are in `stockfiles/`; never show empty boxes.

| Project | Card text | Picture | Whole card opens |
|---|---|---|---|
| Vital Based Homecare | A clear, calm website for a home healthcare provider. | `vital-based.png` | https://vital-based.vercel.app (new tab) |
| Pedigree Leather | An online store for a leather shop at Rosslyn Luxury Mall. | `pedigree-leather.png` | https://www.pedigreeleather.co.ke (new tab) |
| Pedigree POS | The till behind the shop. | `pedigree-pos.png` | `/work/pedigree-pos` |
| Tujijue | A voter education app for Kenyans, still in progress. | `tujijue.png` | `/work/tujijue` |
| Transfer | Sends files both ways between a Linux laptop and an Android phone. | `transfer.png` | `/work/transfer` |

### 4. Projects I've contributed to

Heading: **Projects I've contributed to**

Four smaller cards, two per row on a laptop. Show the picture and the name only, with **no description**. Each whole card opens the live site in a new tab. Show the full width of each picture, aligned to the top, so the guest house and NK Homecare pictures are not cut off on the left on phones.

| Name | Picture | Link |
|---|---|---|
| Norah-Keushi Guest House | `guest-house.png` | https://guesthouse.5thgenerationoutsourcing.com |
| Blue Water Laundromat & Drycleaners | `laundromat.png` | https://laundromat.5thgenerationoutsourcing.com |
| NK Homecare | `nk-homecare.png` | https://homecare.5thgenerationoutsourcing.com |
| KPCC Campaign Manager | `kpcc.png` | https://campaign-manager.5thgenerationoutsourcing.com |

### 5. About

Heading: **About**, with `joseph.jpg` beside the text.

> I'm Joseph, a web and mobile developer in Nairobi. I build online stores, point of sale systems and business websites. I use SEO and GEO to help businesses rank on Google and show up in AI search. I'm currently upskilling in AI orchestration and integration.

Under it, a heading **Skills** and a plain list with no icons, pills or progress bars:

- Web development
- Mobile apps with JavaScript
- SEO and GEO
- Video editing
- Graphic design
- Microsoft Office

### 6. Contact

Heading: **Have a project in mind? Let's talk.**

| Button | Link |
|---|---|
| WhatsApp | https://wa.me/254768688854 |
| Telegram | https://t.me/+254768688854 |
| Email | mailto:josephkaruga183@gmail.com |

Show the number 0768 688 854 and the email address as text too, so people can copy them.

### 7. Footer

The Spotlight logo (`spotlight-logo-cream.svg`) and "josethedev". Nothing else.

## Project pages

Three pages use one shared layout: Pedigree POS, Tujijue and Transfer. Do not build pages for Vital Based Homecare or Pedigree Leather; their cards open their live sites.

1. Project name as the `h1`, then the text below
2. **Visit the live site** button, only where a link is given
3. The recording if there is one, otherwise the full screenshot in its frame
4. Client contact details, only where given, under the heading **Contact [client name]**
5. A link to the next project, skipping any project whose picture is missing; hide the link if no other project is ready. Then the same contact section as the home page.

Titles use `[Project name] | Joseph Karuga`. Each project page sets its own title, description and Open Graph values (`type`, `siteName`, `url`, `images: ["/opengraph-image.png"]`), because a page's Open Graph replaces the one in `app/layout.tsx` instead of adding to it. Keep the shared values in one small helper.

### Pedigree POS

> The till behind the shop. Staff search or scan products, see stock, make sales and quotes, and prepare website orders in one place.

- No live link, because it is a private staff system
- Recording: `pedigree-pos.mp4`
- Contact: same as Pedigree Leather

### Tujijue

> A voter education app for Kenyans. I'm building it on my own, and it is still in progress.

- Recording: `tujijue.mp4`, in the phone frame

### Transfer

> A laptop and phone app that sends files both ways between a Linux computer and an Android phone, over Wi-Fi or a hotspot.

- Recording: `transfer.mp4`

## Files

Everything is in `stockfiles/`. Keep the originals there. Copy what the site uses into `public/media/`, and show pictures through `next/image` with real width, height and alt text. Name any new file exactly as written in this brief.

`vital-based.png`, `pedigree-leather.png` and `pedigree-pos.png` are full-page screenshots: use the top for the card and the whole picture on the project page. The other website pictures are already cropped to the first screen.

`favicon.svg`, `favicon.ico`, `apple-touch-icon.png` and `icon-512.png` are the site icons.

### Missing files

Some files arrive later. `progress.md` lists them. Check for each file when the site builds:

- **Missing picture:** hide the Tujijue and Transfer cards until `tujijue.png` or `transfer.png` is in `stockfiles/`. Never show empty boxes. On project pages, show no media if both the recording and the picture are missing, leave them out of `sitemap.xml`, skip them in the next-project link, and set `robots: { index: false }` using `mediaExists`. They become indexable by themselves once the picture is added.
- **Missing recording:** show the screenshot instead.
- **Missing photo of Joseph:** let the About text take the full width.

Never write "coming soon" and never use a stock or AI-made picture. Adding the file to `stockfiles/` and running the copy script should be enough to make it appear.

## Steps

### Step 1. Set up the project

- `create-next-app` refuses to run in a folder that already has files, so create the app in a temporary folder and move it in. Do not overwrite `stockfiles/`, `styles/colors.css`, `.claude/`, `CLAUDE.md`, `prompt.md`, `progress.md`, `README.md` or `.git/`.
- Import `styles/colors.css` first in the root layout.
- Put all project data in one file, `lib/projects.ts`, so text and links are easy to edit.
- Add a small `npm run media` script that copies the needed files from `stockfiles/` to `public/media/`, and run it before `dev` and `build`.
- The GitHub repo is public and the current hero video belongs to someone else. Add these lines to `.gitignore` before the first commit:

```
stockfiles/hero-keyboard.mp4
stockfiles/hero-poster.jpg
public/media/hero-keyboard.mp4
public/media/hero-poster.jpg
```

Done when: `npm run dev` opens a blank page in the right background colour, with the Spotlight favicon.

### Step 2. Build the home page

Use `frontend-design` for the type and spacing, build all seven sections, then run `remove-ai-slop`.

Done when: every link works, nothing scrolls sideways at 390px, and the hero text is easy to read over the video.

**Stop.** Tell Joseph how to open it on the laptop, and on a phone on the same Wi-Fi. Ask what to change. The style is settled here, before the other pages are built.

### Step 3. Joseph approves the home page

Make the changes. When Joseph is happy, tick step 3 and carry on.

### Step 4. Build the three project pages

Build the shared layout once, then fill Pedigree POS, Tujijue and Transfer from `lib/projects.ts`. Run `remove-ai-slop` on each page.

### Step 5. Clean up

- Run `web-design-guidelines` on every page and component, and fix what it finds.
- Home title: "Joseph Karuga | Web and Mobile Developer in Nairobi". Each project page has its own title and description. Set `metadataBase` to `https://josephscv.vercel.app`.
- Open Graph tags with a 1200x630 preview image (`app/opengraph-image.png`) using Joseph's name, the Spotlight logo and the site colours. Add `sitemap.xml`, `robots.txt`, and structured data for Joseph as a `Person` using only facts from this file.
- Joseph runs `npm run build`, Lighthouse, commits and pushes himself.

### Step 6. Joseph reads the text

**Stop.** List all the text on the site in one message so Joseph can proofread it. Make the corrections here and in `lib/projects.ts`.

### Step 7. Publish

Push to GitHub, then help Joseph import the repo on Vercel. The hero video is not in the repo, so the live site shows a plain hero until Joseph's own video is added. Test every button on the live site, especially Telegram.

### Step 8. Replace the video

When Joseph adds their own `hero-keyboard.mp4`, make a new `hero-poster.jpg` from it, remove the four lines from `.gitignore`, and push. Keep the video under 3 MB, with no sound. The site is then ready to share.
