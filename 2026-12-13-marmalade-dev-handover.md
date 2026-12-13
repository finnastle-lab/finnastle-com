# Dev handover: the Marmalade role page

**Date:** 2026-12-13
**For:** whoever takes over implementation of finnastle.com from here.
**Branch:** `content/marmalade-role-page`, HEAD `c80aa32`, pushed to
`finnastle-lab/finnastle-com`. Not merged to `main`. Not deployed.
**Route:** `/review/marmalade`, unlisted.

Companions in this repo: `2026-12-12-marmalade-role-page-brief.md` (the
situation), `2026-12-12-marmalade-design-brief.md` (design and interaction).
The artwork brief and its handover live outside the repo in
`~/Desktop/01_ART/art-edits/`.

---

## 1. Where it stands

The page is built, it builds clean, and it has never been looked at by a human
in a browser. That last point is the single most important thing in this
document. Everything below it is detail.

| | |
|---|---|
| Route, indexing, headers | Done, verified by build and curl |
| Reel and poster in repo | Done, range requests verified |
| 24 artwork assets and manifest | In `src/assets/marmalade/` |
| Stamp adapter | `src/components/MarmaladeStamp.astro` |
| Viewfinder composition, 14 field marks | Built, unverified visually |
| Copy | Written, no editorial pass |
| Browser QA | **None** |
| Deployment | Not done |

## 2. The repo

Astro 4.16, no UI framework, deployed to Cloudflare Pages.

```sh
npm run dev      # :4321
npm run build    # -> dist/
npm run preview  # serves dist/
```

`astro.config.mjs` sets `trailingSlash: 'never'` and `build.format: 'file'`, so
a page emits `route.html` and is served at `/route`. `/review/marmalade/` with
a trailing slash 404s, and that is correct and matches every other route.

`BaseLayout` props: `title`, `description`, `register: 'art' | 'studio'`,
`noindex`, `image`, `imageAlt`, `ogType`, `publishedTime`, `wide`.

Tokens are in `src/styles/global.css`. Three type voices held apart: Instrument
Serif italic for display, Cousine for body and technical, Inter for interface
chrome. Light and dark both ship with a toggle and a no-flash inline script.

## 3. How the page is put together

```
src/pages/review/marmalade.astro     the composition
src/components/MarmaladeStamp.astro  the artwork adapter
src/assets/marmalade/                24 devices + manifest.json
public/review/marmalade/             fa-hype-reel.mp4, fa-hype-reel-poster.jpg
```

**`fieldArt` in the page frontmatter is the composition.** Fourteen marks: the
bird and the unsplit registration block (both drift under the reticle), one
flame, four falcon positions, and the FA stamp seven times at 18 and 40px.
Three editorial echoes sit beside the Paid social, Made with Claude and More
work headings.

**The manifest is the source of truth for every mark.** `minSize` is the width
below which a mark stops reading, measured by rendering, not guessed. `maxSize`
is half the exported long edge. The page asserts every field width against that
range at build and **throws**, so a bad placement fails the build rather than
shipping small. Keep that assertion.

**`MarmaladeStamp` handles the theme**, reading `groundMethod` from the
manifest so no call site decides it:

- `currentColor`. SVG, inlined with fills forced to currentColor, takes the
  page ink and follows the toggle.
- `reverse-file`. A light/dark pair, both rendered, `--show-light` /
  `--show-dark` picks. No JS involved.
- `as-is`. One file. Anything Finn painted a colour into lives here. Never
  filter these to ink: it would destroy the flame's vermilion and the magenta
  registration marks.

**The opening interaction.** The whole field is an `<a href>` to the MP4. The
handler intercepts it, creates an unmuted inline `<video>`, and calls `play()`
synchronously on the original gesture, then clears the layers over the top. The
order matters: the browser only grants sound to a real user gesture, so playback
must never wait on an animation. A 4.8s autofocus sweep runs once when a
quarter of the field is in view, then rests.

## 4. Decisions that are settled. Do not reopen without asking Finn

Several of these were argued once already. The arguments are in the briefs and
in the git log.

1. **Colour.** Magenta only ever appears as a registration mark. Vermilion
   appears once, on the flame. The rest is ink on paper. Studio register, so
   `--accent` resolves to `--ink` and nothing in the chrome is coloured. The
   reel's own vermilion sits inside the video and outside the count. This
   overrode Finn's earlier orange-field direction and he confirmed it on
   2026-12-13. The film cell is kept out of the editorial echoes for this
   reason: it carries a painted orange indicator dot.
2. **The page names Marmalade and addresses Alex directly.**
3. **The CV goes in the email, not on the page.**
4. **The reel is committed in-repo**, sound cut only. Off-repo hosting needs R2
   or Stream, which the Wrangler token cannot reach. A `muted` attribute
   silences the sound cut, so the silent cut would be 7.2 MB of duplicate.
5. **Unlisted three ways** and it stays that way: the `_headers` rule, the
   `noindex` prop, and absence from both `NAV` and the sitemap's `STATIC`.
6. **No found culture.** Snoopy, Batman, Tabasco, the Coke can, Repsol, the
   Marlboro horses. Someone else's trademark in a document Marmalade will
   circulate internally. The reel already dropped a whole film over an uncleared
   Godspeed You! Black Emperor score, which is the standard.
7. **No AI-generated marks and no synthetic placeholders.** The reader is
   testing whether this was made.
8. **The creative packages shipped deliberately low-resolution preview art.**
   It is not in the repo and must never be promoted to production.
9. **One placement system, not two.** This flip-flopped: an adapter reading
   `placements.json` from `public/` was committed in `28d6668` and reverted in
   `c80aa32`. The stamp component won because it was there first, it keeps
   Astro's image optimisation, and two systems against one manifest is the
   duplication the integration review warned about. Do not add a third.

## 5. What is not verified

Treat all of this as untested until someone has actually looked.

- **Nothing has been seen in a browser.** No visual check of the composition,
  the sweep, the clearing animation or the dark theme on the real route.
- iOS Safari and Android gesture behaviour, which is where unmuted inline
  playback most often breaks.
- Whether sound actually starts on the tap on a real phone.
- Reduced motion, JS disabled, and the error-recovery path that restores the
  link when playback fails.
- 44px touch targets.
- Optical balance of 14 marks at phone width. Fourteen is a lot and the field
  may be overloaded. This is a design judgement that needs eyes.
- Deployed media behaviour and range requests on Cloudflare Pages.

## 6. Traps on this machine and this zone

- **The desktop app's preview tools cannot run under `~/Desktop`.** macOS
  denies the subprocess and you get `EPERM: process.cwd failed ... uv_cwd`. Run
  `npm run dev` through a shell instead. Attaching the in-app browser to an
  already-running server is also unavailable on this install.
- **The dev server binds IPv6 localhost only.** Use `http://localhost:4321`, or
  `http://[::1]:4321` from curl. `127.0.0.1` gets nothing. For phone testing,
  restart with `--host`.
- **The Wrangler token can deploy Pages and nothing else.** No DNS, no rules.
  Anything at the zone level is dashboard-only.
- **The zone injects a managed robots.txt** that puts `Allow: /` above every
  hostname's own robots.txt. So robots.txt is not what keeps this page out of
  search and never will be. The protection is entirely the `X-Robots-Tag`
  header in `public/_headers` and the `noindex` meta tag. Do not "simplify" by
  relying on robots.txt, and do not remove either of the other two.
- `.git` is already 372 MB. The reel added 7.5 MB to that, deliberately.

## 7. What is left

1. **Look at it.** `npm run dev`, then the route, then the same thing on a
   phone. Everything else is downstream of this.
2. **Editorial pass on the copy.** It is written but unreviewed. Finn's writing
   rules are strict and in his global context: near-zero em dashes, state the
   fact and stop, no appraisal clauses, no openers, his words before yours.
3. **Decide whether 14 marks is too many**, and whether any of the eight
   unplaced devices belong. The unplaced ones are the horse procession, the
   crossed horse, the slide frame, the film cell, RESTLESSNESS, the seated
   figure, the second shooting star and the remaining falcon.
4. **Full QA** against the list in §5.
5. **Deploy**, then send the link.

Nothing goes to Alex until 1, 2 and 4 are done.
