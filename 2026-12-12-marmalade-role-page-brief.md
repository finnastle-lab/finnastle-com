# Brief — Marmalade role page

**Status:** ready to design. Build unblocked; every asset named here exists on disk.
**Date:** 2026-12-12
**For:** the finnastle.com environment chats. Design the page against this, then build it.

---

## 1. What this is

One unlisted page on finnastle.com, made for a single reader, linked from an email
reply. Marmalade (B2B payments, Melbourne) is hiring a Social and Content Manager.
Finn was invited to apply by an old contact who now runs marketing there. The hiring
manager is Alex Haigh.

Their line in the ad: *"Your portfolio matters most: video, photography and graphics
you made yourself. Send us a link to your portfolio, showreel or work, with your CV.
Call out how you've used AI."*

So the page has one job: be the link in that reply, and answer that sentence. It is
not a CV and not a new section of the site. It is a reply, published.

## 2. Who reads it, and when

One person, probably on a phone, probably between other things, probably for under
two minutes. Everything the page asks of them competes with closing the tab.

They are hiring AI-first and say so four times in the ad. They run on Claude. They
will notice whether the page was made or assembled, and that judgement is the whole
test.

## 3. The interaction

Finn wants an interactive animation the reader has to click to open. The creative
idea for it is the environment chat's to make. These are the constraints it has to
survive:

- **One gesture, not a puzzle.** Click, tap, done. Anything needing instructions has
  already failed, and anything that reads as a trick costs more goodwill than the
  reveal earns.
- **Phone first.** Assume a thumb on a 390px viewport, not a mouse.
- **It degrades.** No JS, reduced motion, or a dead tap and the content is simply
  there. `index.astro` already arms its reveal behind a `prefers-reduced-motion`
  check with a 2.5s failsafe; follow that pattern rather than inventing one.
- **It opens onto the reel.** The thing behind the click is the 60 seconds of work,
  not another layer of interface.

## 4. The reel

Built 2026-12-12 at `~/Desktop/01_ART/art-edits/hype-reel-build/`. 1080×1920, 30 fps,
59.70 s. Its own build notes are in that folder.

| File | Use |
|---|---|
| `fa-hype-reel-v1-sound-web.mp4` | 7.5 MB, faststart. The one to ship. |
| `fa-hype-reel-v1-web.mp4` | 7.2 MB, silent. |
| `fa-hype-reel-poster.jpg` | 130 KB poster frame, Downpour. |
| `fa-hype-reel-v1-sound.mp4` | 18.1 MB master, CRF 18. Not for the page. |

It is a mash-up by design: three short films, seven campaign headlines, two client
TVCs, five paintings. Vertical, because the role is social-first.

**Where it lives: settled 2026-12-12.** Committed in-repo at
`public/review/marmalade/fa-hype-reel.mp4` (the sound web cut) with
`fa-hype-reel-poster.jpg` beside it. 7.5 MB against a 372 MB `.git` is 2%, Pages allows
25 MB a file, and off-repo hosting would need R2 or Stream, which the Wrangler token
cannot reach. Faststart confirmed: `moov` sits in the first 64 bytes. The silent cut is
not shipped, because a `muted` attribute silences the sound cut anyway.

**Register and colour: settled 2026-12-13 by Finn.** Studio register, so the chrome is
monochrome and `--accent` resolves to `--ink`. On top of that, the artwork set's own
law: magenta only ever appears as a registration mark, vermilion appears once, on the
flame, and the rest is ink on paper. The reel's vermilion sits outside that count
because it is inside the video.

This overrides §02 of Finn's creative note, which asked the orange to operate as a field
of ink or a colour separation. He withdrew it in favour of the artwork rule.

## 5. Route and indexing

Recommended: `src/pages/review/marmalade.astro`, building to `/review/marmalade/`.

`public/_headers` already sets `X-Robots-Tag: noindex, nofollow, noarchive` on
`/review/*`, which is exactly the precedent (`/review/beyond-bank-landing-page`,
`/review/bb-copywriting-acquisition` are unlisted client pages). An Astro page under
that path inherits the rule and gets the layout and design system, which those static
drops do not.

Do not add it to `NAV` in `src/consts.ts`. Do not add it to the `STATIC` array in
`src/pages/sitemap.xml.ts`. `BaseLayout` also takes a `noindex` prop; passing it is
belt and braces and costs nothing.

## 6. What links out, and where

The page should link into the real work rather than restate it. The ad's criteria map
onto what is already published:

| What Marmalade asks for | What proves it | Where |
|---|---|---|
| Video, photography, graphics made yourself | Three short films with credits, exhibitions, awards | `/film` |
| Short-form editing | The reel; the Instagram art reels | this page; `@finnastle` |
| AI-native, uses Claude daily | un-write, FA Almanac, collage cutouts | `/tools` |
| Campaign and copy range | 16 studio cases, Afterpay to Coca-Cola | `/studio` |
| Strategy and commercial reasoning | Fearless & Answers | `/studio/fearless-answers` |
| Grew social for a brand | 7-Eleven, shot twice a day and earmarked by time variable | `/studio/fearless-answers` |
| B2B and financial services | Afterpay; the Beyond Bank review builds | `/studio`; `/review/*` |

**Paid social. Corrected 2026-12-12 by Finn.** This section originally called paid
social the one gap, on the grounds that nothing on the site evidences campaigns run
against a cost target. The second half of that is still true, the first half is not.

Finn ran Tekspace's LinkedIn campaigns: $5,000 a week, 1.75% average CTR across six
assets reached by a run of tests, and he owned creative production, targeting, the
testing reports, the campaign infrastructure and the reporting to the CEO. Separately,
his own paid work on Meta and Instagram, where promoted posts proved a useful strategy
on both platforms.

None of it is published on finnastle.com. The Tekspace case covers the Cyber Lab
research program and says nothing about paid, so this is the one block on the role page
that is new writing rather than a link out.

The limit to hold: he optimised to CTR and owned the infrastructure and the reporting.
He has not reported a campaign against a cost-per-customer target, which is the figure
Marmalade name first. Write the receipt, not the inference.

## 7. Build facts for this repo

- Astro. `npm run dev` on :4321, `npm run build` to `dist/`. Remote is
  `finnastle-lab/finnastle-com`, currently on `main`.
- `BaseLayout` props: `title`, `description`, `register: 'art' | 'studio'`, `noindex`.
- Tokens in `src/styles/global.css`: `--ink` `#0F0F0E`, `--paper` `#FAF9F6`,
  `--accent` `#D9360F`, dark mirror `#EEECE6` / `#121211` / `#E5451A`.
  Type is three separated voices: Instrument Serif, Cousine, Inter.
- `src/pages/studio/fearless-answers.astro` is the precedent for a bespoke one-off
  page with its own structure and scoped styles. Read it before starting.
- The reel's cards were set in Didot and Courier New, because Instrument Serif and
  Cousine are not installed on the Mac. The page itself has the real fonts, so expect
  a small mismatch between the video's type and the page's.

## 8. What the environment chat decides

1. The creative idea for the whole page, and what the click opens onto.
2. Art register or studio register, per §4.
3. Where the video file lives, per §4.
4. How much writing the page carries, and whether any of it is new or all of it is
   lifted from what he has already published.

## 9. Answered by Finn, 2026-12-12

- **Paid social.** Not a gap. See the correction in §6, and write the receipt rather
  than the inference.
- **CV.** Attached to the email. Not linked from the page.
- **Naming.** The page names Marmalade and addresses them directly.

## 10. Built 2026-12-12

Branch `content/marmalade-role-page`. Route, assets and indexing are done and verified;
the design and the interaction are not.

- `src/pages/review/marmalade.astro` is a scaffold: a working poster-then-click player
  and the outbound links, to be replaced body and all once the design lands.
- `npm run build` passes. `/review/marmalade` serves 200 as HTML, the mp4 serves 200
  with range support (206), and `/review/marmalade/` 404s like every other route under
  `trailingSlash: 'never'`. No collision between `marmalade.html` and the sibling
  `marmalade/` asset directory.
- Absent from `NAV` and from the sitemap's `STATIC`. `noindex` is passed to
  `BaseLayout`, which emits `noindex, follow`; the `_headers` rule says
  `noindex, nofollow, noarchive`. Both say noindex and the stricter one governs.
- The design and interaction brief for the environment chat is
  `2026-12-12-marmalade-design-brief.md`.
