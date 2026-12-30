---
name: remove-ai-slop
description: Finds and removes the marks of a generic AI-made website, in both design and text. Use after building or changing any page or component on this portfolio, and before calling a step done.
---

# Remove AI slop

Look at the page in a browser at 390px and 1440px wide, then read its code. Fix everything below that you find. When something is unclear, take it out and see whether the page loses anything. If it doesn't, leave it out.

## Joseph's rules

These have no exceptions.

1. **No small text above headings.** No eyebrows, kickers, category labels, numbers or badges sitting over a title. The heading comes first.
2. **No unwanted lines.** No `<hr>`, no borders between sections, no underlines under headings, no lines beside text, no outlined cards. Separate things with space or with `--color-panel`. The keyboard focus ring stays, because people need it.
3. **No generic content.** If a sentence could sit on any other developer's site, cut it.
4. **No colours outside `styles/colors.css`.**

## Design signs to remove

- Gradient text, glowing blobs, glass blur, grid or dot backgrounds, noise textures
- One word of a heading in another colour or in italics
- Rows of icon cards, and an icon beside every item
- Emoji used as icons
- Statistic counters, star ratings, client logo strips, testimonials
- All-caps text with wide letter spacing
- Arrows added to the end of links and buttons
- Pill badges for skills or tools
- Everything centred
- Every section fading or sliding in on scroll, and cards that lift on hover
- "Scroll down" hints, custom cursors, typewriter text

## Text signs to remove

- Passionate, seamless, cutting-edge, robust, elevate, unlock, leverage, crafting, solutions, digital experiences, bring your vision to life
- "Not just X, but Y", and groups of three made only for rhythm
- A sentence under a heading that repeats the heading
- Long dashes joining sentences, and rows of words joined with dots
- "Coming soon", "Lorem ipsum" or any visible placeholder note
- Any number, client, result, date or quote that is not in `prompt.md`

Run the `humanizer` skill on any new sentence. Text already in `prompt.md` stays word for word. If a line there reads badly, write a suggestion in `progress.md` and let Joseph decide.

## Check the code

Run these from the project root, naming the folders that hold the site's code. Explain or fix each result.

```bash
# Colours outside the colour file
grep -rnEi '#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|oklch\(' app components lib styles --include='*.css' --include='*.tsx' --include='*.ts' | grep -v 'styles/colors.css'

# Lines and borders
grep -rnE '<hr|border|outline|divide-' app components styles

# Usual slop styling
grep -rnE 'uppercase|letter-spacing|gradient|backdrop-filter|→|transition: all' app components styles
```

Finish by adding one line to `progress.md`: what you removed and which pages you checked.
