# Brief for GPT: Marmalade role page, design and interaction

**Date:** 2026-12-12
**Companion to:** `2026-12-12-marmalade-role-page-brief.md` (the situation brief).
**Your job:** the creative idea, the layout, and the opening interaction. The route,
the assets, the indexing and the build are done and verified. You are designing into a
page that already runs.

You do not have the repo. Everything you need to design against is in this document.

---

## 1. The one job

One unlisted page on finnastle.com, made for one reader, linked from an email reply.
Marmalade (B2B payments, Melbourne) is hiring a Social and Content Manager. The hiring
manager is Alex Haigh. Their ad says:

> "Your portfolio matters most: video, photography and graphics you made yourself. Send
> us a link to your portfolio, showreel or work, with your CV. Call out how you've used AI."

The page is that link. It is a reply, published. Not a CV, not a new section of the site.

They say AI-first four times in the ad and they run on Claude. They will read the page
as evidence of whether it was made or assembled. That judgement is the whole test, and
it is a judgement about craft, not about effort.

**Read like this:** one person, on a phone, between other things, under two minutes.
Everything the page asks for competes with closing the tab.

---

## 2. What is already built (do not redesign these)

| Thing | State |
|---|---|
| Route | `src/pages/review/marmalade.astro` → served at `/review/marmalade` |
| Reel | `public/review/marmalade/fa-hype-reel.mp4`, 7.5 MB, faststart verified |
| Poster | `public/review/marmalade/fa-hype-reel-poster.jpg`, 130 KB, 1080×1920 |
| Unlisted | `public/_headers` sets `X-Robots-Tag: noindex, nofollow, noarchive` on `/review/*`; the page also passes `noindex` to the layout |
| Not listed | Absent from the site nav and from the sitemap. Keep it that way. |
| Build | `npm run build` passes. `/review/marmalade` returns 200; the mp4 returns 200 with range support (206). |

A scaffold page is in place with a working poster-then-click player and the outbound
links. Replace its body wholesale. It exists so the plumbing is real while you design.

**Settled since the situation brief was written:**

- The page names Marmalade and addresses them directly.
- The CV is attached to the email, not linked from the page.
- The video is committed in-repo at the path above. Not hosted off-repo. Do not design
  around a CDN or a streaming embed.

**Still yours to decide:** the creative idea, the interaction, the register, the layout,
and how much the page writes.

---

## 3. The reel

The thing behind the click. Built 2026-12-12. 1080×1920, 30 fps, 59.70 s, h264, AAC
48 kHz stereo.

| | |
|---|---|
| 0.0–5.2 | Open. Downpour punch, three painting stingers, name card |
| 5.2–19.7 | Film. Phosphene · After the Tone · Downpour, title card and two punches each |
| 19.7–33.9 | Words. Seven headline cards, two client TVCs |
| 33.9–49.9 | Paint. Five pieces, close-up pulling back to the reveal |
| 49.9–59.7 | Close. Burst of twelve, end card |

Facts that constrain the design:

- **Vertical, 9:16.** On a 390×844 phone, full-width is 390×693. That is 82% of the
  viewport height. The open state is effectively a full screen of video, whatever you
  decide to call it. The scaffold caps it at `78vh` to keep it one screen; a full-bleed
  treatment is also legitimate. Pick one on purpose.
- **Sound matters and only a browser gesture unlocks it.** Roughly 17 of the 60 seconds
  carries sound, all of it Finn's own audio from his own films. Autoplay with sound is
  blocked everywhere. A click is what buys the audio. That is the structural reason the
  interaction earns its place, so do not design a click that opens onto a muted video.
- **Colour. Settled 2026-12-13 by Finn, and this overrides his own earlier note.**
  His creative direction asked the orange to operate as a field of ink or a colour
  separation. That is withdrawn. The law is now the one the artwork set ships with:

  > **Magenta is the registration mark and only ever appears as one** (the targets
  > inside the bird, the crosses on the horse, the strokes off the block).
  > **Vermilion appears once, on the flame.** The rest is ink on paper.

  The reel's own vermilion `#E5451A` sits outside that count, because it is inside the
  video. So the page runs in **studio register**, where `global.css` resolves `--accent`
  to `--ink` and nothing in the chrome is coloured. Every colour a reader sees comes
  from something Finn painted: the magenta registration marks, the one flame, and the
  reel. No orange field, no coloured ground, no accent borrowed from the tokens.
- **Its type is a near-miss.** The cards were set in Didot and Courier New because the
  real fonts are not installed on that Mac. The page has Instrument Serif and Cousine.
  Expect a small mismatch between the video's type and the page's; do not try to hide
  it by matching the page to Didot.

---

## 4. The interaction

Finn wants an interactive animation the reader has to click to open. The creative idea
is yours. These are the constraints it has to survive.

1. **One gesture, not a puzzle.** Click, tap, done. Anything needing instructions has
   already failed. Anything that reads as a trick costs more goodwill than the reveal
   earns.
2. **Phone first.** A thumb on a 390px viewport, not a mouse. Tap targets at 44px
   minimum. Nothing load-bearing in the top 20% of the screen, where a thumb does not
   reach. No hover state carrying information a tap cannot get.
3. **It degrades, three ways.** No JS, `prefers-reduced-motion: reduce`, and a tap that
   silently does nothing. In all three the reel must still be playable and the content
   must simply be there. The failure mode to design out is a blank page.
4. **It opens onto the reel.** The thing behind the click is the 60 seconds of work, not
   another layer of interface. One gesture to the video, never two.
5. **Nothing downloads before the gesture.** 7.5 MB must not be fetched for a reader who
   only scrolls. The poster is the only media on first load.

### The two patterns the site already uses. Follow these rather than inventing.

**Reveal, armed before the body parses, with a failsafe.** This is the homepage's
pattern. The attribute is never set under reduced motion or without JS, so every
section is simply there, and the timeout un-arms it if the module that lands the blocks
never runs:

```html
<script is:inline>
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var root = document.documentElement;
    root.setAttribute('data-reveal-armed', '');
    setTimeout(function () {
      if (!document.querySelector('[data-reveal][data-landed]')) {
        root.removeAttribute('data-reveal-armed');
      }
    }, 2500);
  }
</script>
```

Blocks then carry `data-reveal` with a `--reveal-i` stagger index, and a scroll handler
sets `data-landed` on anything above 88% of the viewport height. One-way: once landed,
landed. It uses a position test rather than an IntersectionObserver because a jump (a
long flick, a hash link, a restored scroll position) can carry a block past the fold
without the observer ever seeing it intersect.

**Player built on click, never before.** This is the film pages' pattern, already in the
scaffold:

```ts
document.addEventListener('click', (event) => {
  const btn = (event.target as HTMLElement)?.closest('[data-reel] button');
  if (!btn) return;
  const reel = btn.closest<HTMLElement>('[data-reel]');
  const src = reel?.dataset.src;
  if (!reel || !src) return;
  const video = document.createElement('video');
  video.src = src;
  video.controls = true;
  video.autoplay = true;
  video.playsInline = true;
  reel.replaceChildren(video);
  video.focus();
});
```

The markup before the click is a poster `<img>` and a real `<button>`. With no JS the
button does nothing, so whatever you design must put a plain playable `<video controls
poster preload="none">` within reach in that case, or make the button a link to the mp4.
Decide which and say so.

---

## 5. The design system you are designing into

Astro, no UI framework. The page sits inside `BaseLayout`, which gives it the site nav,
the footer, the light/dark toggle, the fonts and the tokens. Scoped `<style>` in the page
file, plus the shared classes below. One precedent for a bespoke one-off page with its
own structure and scoped styles: `/studio/fearless-answers`.

**Tokens** (CSS custom properties, light values then the dark mirror):

```
--ink        #0f0f0e   →  #eeece6
--graphite   #6f6b63   →  #a29d94
--paper      #faf9f6   →  #121211
--card       #ffffff   →  #171716
--line       #e6e3db   →  #2c2b27
--line-strong #d3cfc5  →  #3a3934
--accent     #d9360f   →  #e5451a      (vermilion, the one guest)
--accent-press #a82908 →  #f0673d
```

Spacing: `--space-2xs` 0.4rem, `--space-xs` 0.75rem, `--space-s` 1.25rem, `--space-m`
2rem, `--space-l` 3.5rem, `--space-xl` 5.5rem. Content column `--maxw` 62rem inside a
78rem paper frame with hairline side rules. Prose measures are held at 40rem.

**Registers.** `<html data-register="art|studio">`. Studio resolves `--accent` to
`--ink` and `--accent-press` to `--graphite`, so the business register is monochrome.
Art keeps the vermilion. The two registers are kept apart on principle and never merged.
**This page is studio**, per the colour law in §3. Do not reach for `--accent` expecting
colour: on this page it is ink.

**Three type voices, held apart:**

- **Instrument Serif, italic**. Display only: `h1`, `h2`. Never body.
- **Cousine** (monospace). The body and technical voice. Site default, 0.98rem/1.65.
- **Inter**. Interface chrome: `h3`, labels, meta, nav, figcaption, tags. `h3` is
  0.82rem, 600, uppercase, 0.08em tracking, set in graphite.

**Dark mode is not optional.** Both themes ship, with a toggle in the nav and a no-flash
inline script. Every colour you use must be a token or resolve through one.

**Shared classes worth reusing rather than reinventing:** `.page-section`,
`.page-section--close`, `.meta`, `.receipt` / `.receipt--dated` (technical detail in
Cousine at 0.72rem between two hairlines, no box), `.stamp`, `.tag`, `.catalogue`.

**House visual grammar:** monochrome ground, one vermilion guest used once and never
twice in the same unit, hairline rules instead of boxes, hand-drawn marks led by the FA
sun signature, and type-as-structure. No shadows, no gradients, no rounded cards.

---

## 6. What the page can draw on

The page should link into the published work rather than restate it. Every row below is
live on finnastle.com.

| What the ad asks for | What answers it | Where |
|---|---|---|
| Video, photography, graphics made yourself | Three short films with credits, exhibitions, awards | `/film` |
| Short-form editing | The reel; the Instagram art reels | this page; `@finnastle` |
| AI-native, Claude daily | un-write, the FA Almanac, the collage cutouts | `/tools` |
| Campaign and copy range | Sixteen studio cases, Afterpay to Coca-Cola | `/studio` |
| Strategy and commercial reasoning | Fearless & Answers | `/studio/fearless-answers` |
| Grew social for a brand | 7-Eleven, shot twice a day and earmarked by time variable | `/studio/fearless-answers` |
| B2B and financial services | Afterpay; the Beyond Bank review builds | `/studio`, `/review/*` |
| AI in production | The Tekspace Cyber Lab's agentic pipeline, which doubled output sprint over sprint on no extra budget, and was cited in Google's AI Overview | `/studio` |

### Paid social: there is a receipt, and it is not on the site yet

The situation brief called paid social the one gap. That was wrong, and the correction
matters because Marmalade name cost per customer first under how they measure success.
Finn ran Tekspace's LinkedIn campaigns:

- **$5,000 a week** in spend.
- **1.75% average CTR across six assets**, reached by a run of tests.
- Owned creative production, targeting, the testing reports, the campaign
  infrastructure, and reporting to the CEO.
- His own paid work on Meta and Instagram, where promoted posts proved a useful strategy
  on both platforms.

None of this is published anywhere on finnastle.com. The Tekspace case on the site
covers the Cyber Lab research program and says nothing about paid. So this is the one
block on the page that is genuinely new writing rather than a link out, and it is the
block most directly aimed at the thing they measure.

**Hold the line on what it proves.** He optimised to CTR and owned the infrastructure
and the reporting. He has not reported a campaign against a cost-per-customer target.
Write the receipt, not the inference. Do not let the page imply a CAC number exists.

### Answering "call out how you've used AI"

The strongest available answer is the artefact itself. The reel was not edited in a
timeline. It was built by a Python pipeline Finn wrote with Claude: the cut is a `SEQ`
data table, and `python3 timeline.py` rebuilds the picture while `python3 audio.py`
rebuilds the track and muxes it. Changing the edit means editing a table and re-running.
Every crop was previewed as a still at final framing before any motion was rendered, and
the whole cut was read back at 1 fps to check the arc.

Two treatments carry the 16:9 sources into 9:16, chosen per shot rather than globally: a
*punch* is a full-bleed window with its horizontal centre set by hand (never a centre
crop, because Downpour frames the figure off-centre in about half its shots), and a
*card* holds the whole 16:9 frame in a band with type beneath. 720p client spots are
never cropped and upscaled, because 1280 wide has no 9:16 to give without a 2.7× blow-up,
so they sit in the band at native scale.

One film was deliberately excluded: *It's our problem* (2014) carries an uncleared
Godspeed You! Black Emperor score. Fine as an archival essay on the site, not in
something sent to a company.

That is a decision log, which is what an AI-first team is actually testing for. Whether
the page shows any of it, and how much, is your call. It is the best material available
for the ad's last sentence.

---

## 7. Writing rules, if the page writes anything

The reader is a copywriter's audience and Finn will read every line.

- Em dashes near zero. Full stops, commas, colons, parentheses.
- State the fact and stop. No closing line telling the reader what the fact meant.
- No caveats or framing asides.
- Titles use a phrase he actually said, never a constructed literary one.
- His words first: lift from what is already published before writing a new line.
- Cutting for length cuts your added colour first, not his wording.

---

## 8. What must be true before it ships

- [ ] One gesture from landing to video playing, with sound, on a phone.
- [ ] Nothing fetches the 7.5 MB file before that gesture.
- [ ] With JS disabled: content present, reel reachable.
- [ ] Under `prefers-reduced-motion: reduce`: no animation, content present, reel
      reachable.
- [ ] If the interaction silently fails: the page still reads as finished.
- [ ] Legible and correct in both light and dark theme.
- [ ] Every colour is a token. No hardcoded hex outside the reel's own frames.
- [ ] Nothing in the top 20% of a 390×844 viewport that a thumb has to reach.
- [ ] No claim the work does not support, the paid-social block included.

## 9. What to hand back

A single Astro page body for `src/pages/review/marmalade.astro`: frontmatter, markup,
scoped `<style>`, and the page `<script>`. Use `BaseLayout` with `register`,
`title`, `description` and `noindex`. Reference the reel at
`/review/marmalade/fa-hype-reel.mp4` and the poster at
`/review/marmalade/fa-hype-reel-poster.jpg`.

State your four decisions at the top, in one line each: the creative idea, the register,
the degradation path when JS is off, and how much of the page is new writing.
