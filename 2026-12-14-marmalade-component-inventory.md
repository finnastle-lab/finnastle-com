# Marmalade component inventory

2026-12-14 · Phase 01, item 10 · source: `src/pages/review/marmalade.astro` (549 lines),
`src/components/MarmaladeStamp.astro`, `src/components/ApplicationCredentials.astro`

The live implementation is untouched. This is a read of what is in it and what
could move into the shared library.

## What the page is made of

Everything below is one `.astro` file with a scoped `<style>` block and two
inline scripts, inside `BaseLayout` with `wide={true}` (which zeroes `main`'s
padding and max-width through `:global(main.main--wide)`).

Shared dependencies: the global tokens, `astro:assets`, `getCollection('studio')`,
`public/icons/index.json` (the cutout archive's own catalogue),
`src/assets/marmalade/manifest.json`.

---

## Extract

### 1. Section introduction with a numbered label
`.section-intro`, `.meta.eyebrow`, `p.meta` reading `02 / In the lab`.

Six lines of CSS, no dependencies beyond the tokens and the type scale. The
site's current equivalent is a bare `h2` inside `.page-section`, which is why
Art, Lab and Writing all open differently.

Extract as `<SectionIntro number label heading>`. This is the cheapest item on
the list and the one that touches the most pages.

### 2. Work rail
`.rail-shell`, `.rail-head`, `.work-rail`, `.rail-item`, `.rail-controls`, plus
the first inline script (scroll-snap, previous/next, `n / total` position,
non-current items dimmed to 0.5 and their captions hidden).

Self-contained: it takes figures with a `--media-ratio` and a caption, and holds
no Marmalade data. It already degrades to a plain scrolling row when the script
does not run (`.is-enhanced` gates the controls), handles ArrowLeft/ArrowRight on
the rail itself, pauses a video when it leaves centre, and respects
`prefers-reduced-motion` for the scroll behaviour.

Extract as `<WorkRail>` with a slot. Dependencies: none outside the tokens.
Caveat: the enhanced state hides non-current captions, which suits a screening
and may not suit an index.

### 3. Related work index
`.work-index` — a `<nav>` of rows, each `title / detail / ↗`, divided by
hairlines, 76px minimum row height.

Pure markup and nine lines of CSS. It is a better version of three things the
site already has: `.catalogue` on /film, `.tool-links` on /tools and the pointer
paragraphs at the foot of /studio.

Extract as `<WorkIndex items>`.

### 4. Progressive reel player
The `[data-play]` script: a poster anchor whose href is the video file, which on
click swaps in a real `<video>`, and on failure puts the anchor back and writes
into a `role="status"` line. The "Open video directly" link is always present.

The mechanism is reusable and careful (modified clicks fall through, the play
call is made inside the original gesture, errors restore rather than strand).
Extract as `<ReelPlayer src poster label>`. The viewfinder dressing it is
wrapped in is not part of this — see below.

### 5. Credentials band
`src/components/ApplicationCredentials.astro` is already a component, already
generic, and currently has one caller. Nothing to extract; it can be used on
/studio as is. Its grid is `repeat(5)` down to 920px, which is tight for five
long titles between about 760 and 920px.

---

## Extract after a fix

### 6. Stamp adapter
`MarmaladeStamp.astro` reads `manifest.json` for each mark's `groundMethod`
(`currentColor`, `reverse-file`, `as-is`) and its measured min/max size, and
asserts the range at build.

The design is right and the theme handling is the best on the site. Two things
hold it back from being the shared stamp component: the manifest path is
hardcoded, and the currentColor rewriting is a second implementation of the
`monoSvg()` function in `src/pages/studio.astro`. Generalise to
`<Stamp manifest mark>` and have the studio wordmarks use the same resolver.

### 7. Visual studies (symbol equations)
`.symbol-equations`, `.equation-grid`, `.equation-pair`, `.equation-index`.

A yellow header band over a two-up grid of `cutout + cutout = meaning`. Reads
its images from `public/icons/index.json`, so it is already wired to the public
archive rather than to private assets.

Blocker: the palette is hardcoded (`#ffef00`, `#faf8f0`, `#252525`, `#171717`)
and does not follow the theme or the register. On a dark page it stays a light
card, which is a deliberate "printed insert" effect here and would need to be a
decision, not an accident, anywhere else. Tokenise before extracting.

### 8. Editorial two-column grid
`.editorial-grid` (1.2fr / 1fr, collapsing to one column at 700px) is the
generic one of the page's four grids and is worth having. `.opening`,
`.process` and `.tekspace-shots` are shaped around their specific content.

### 9. Disclosure note
`.build-receipt` — a hairline above a small graphite note saying what the
machine did ("I used Claude and Python to turn a table of shots into an edit").

The site has `.receipt` in `global.css`, but that is a definition list of
technical credits, a different thing. The disclosure note recurs in the essays
and should be one class.

---

## Marmalade only

- **The viewfinder.** `.field-ground`, `.grid-plane`, `.hud`, `.corners`,
  `.focus-gate`, `.scale`, `.proof`, `.play-strip`, `.exit-layer`,
  `.shutter-pulse`, and the `bird-register` / `target-register` /
  `gate-exposure` / `gate-polarity` keyframes. Around 60 lines of CSS built on
  container query units against a 9:16 box, plus an IntersectionObserver that
  runs the registration sequence once. It is a single piece of art direction for
  one reel. Do not generalise it; copy it if a second screening ever needs one.
- **The exposure pulse** on play (`.shutter-pulse`, `exposure-pulse`) is part of
  the same gesture.
- **Placements.** `.studio-pair` (a photograph with a negative-margin crop to
  trim its white backing), `.pair` / `.balance`, `.opening-flame`, `.wink`,
  `.imprint`, `.horses`, `.advertising-cutouts`. Hand-positioned against
  specific artwork.
- **`.recipient { color: #e5451a }`.** A hardcoded vermilion on a page whose
  register resolves `--accent` to ink. Intentional (the recipient's name is the
  one coloured thing on the page), and the reason it cannot use the token.
  Worth keeping as the documented exception rather than a pattern.

---

## Notes for whoever extracts these

- **There is no image enlargement.** The rails link a caption to the raw asset
  in a new tab and let a click on a non-current image advance the rail. No
  lightbox, no overlay. Anything calling for enlargement is new work.
- **The page sets its own focus ring** (`a:focus-visible { outline: 2px solid
  var(--ink); outline-offset: 3px }`). That is now the site default in
  `global.css`, so the local rule is redundant, not wrong.
- **`width` on the rail items comes from the image's own aspect ratio**
  (`--media-ratio` set inline from `image.width / image.height`). Any extracted
  version has to keep that, or portrait and landscape works stop sharing a row.
- **Section intros cap at 40rem**, which is the site's reading measure
  (`--measure`). That agreement is worth keeping explicit when the pattern moves.
