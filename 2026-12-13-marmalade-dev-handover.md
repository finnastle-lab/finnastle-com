# Dev handover: the Marmalade role page

**Created:** 2026-12-13. **Updated: 2026-12-14, and this supersedes the first
version entirely.** The first version described an unreleased page on an
architecture that has since been reversed. Do not work from a cached copy.

**Status: LIVE.** https://finnastle.com/review/marmalade
**Production:** `main` at `1ff382a`. **Branch:** `content/marmalade-role-page`
at `8c158e9`, level with main.

Companions in this repo: `2026-12-12-marmalade-role-page-brief.md` (the
situation), `2026-12-12-marmalade-design-brief.md` (design and interaction),
`marmalade-additional-assets-brief.md`. The artwork brief and its handover live
outside the repo in `~/Desktop/01_ART/art-edits/`.

---

## 1. What changed since the first version of this document

| Then | Now |
|---|---|
| Unreleased, on a branch | Live on production, released twice |
| 60 s reel with sound | V8: 25.83 s, **silent**, 5.9 MB, `?v=8` |
| Password gated behind a Beyond Bank wall | Open to anyone with the link |
| Two placement systems in contention | Settled: stamp component only |
| 14 field marks, no galleries | Five sections, galleries, Tekspace, credentials |

Two releases: `b4dd63a` (the page) and `1ff382a` (the section 01 and 02
reframe, plus the recipient colour). Both merged through PRs [#61](https://github.com/finnastle-lab/finnastle-com/pull/61) and [#62](https://github.com/finnastle-lab/finnastle-com/pull/62).

## 2. The page, as it stands

Five sections:

```
01 / Creative energy   video, words, image
02 / In the lab        visual experimentation and digital craft
03 / Process           How I work, with the horse visual studies
04 / In practice       Making things at Tekspace
05 / Index             More work
```

The opening is a camera viewfinder over the reel. The whole field is an
`<a href>` to the MP4. The handler intercepts it, creates an unmuted inline
`<video>` and calls `play()` **synchronously on the original gesture**, then
clears the layers over the top. That order is load bearing: a browser grants
playback only to a real user gesture, so playback must never wait on an
animation. A 4.8 s autofocus sweep runs once when a quarter of the field is in
view, then rests.

The reel is verified on disk and on production: 1080x1920, 30 fps, 25.833 s,
5,914,403 bytes, h264, and **no audio stream at all**. The copy says SILENT. If
you change the reel, bump `?v=8` on both the reel and the poster or returning
viewers keep the cached file.

## 3. Files

```
src/pages/review/marmalade.astro       the composition, ~550 lines
src/components/MarmaladeStamp.astro    the artwork adapter
src/components/ApplicationCredentials.astro
src/assets/marmalade/                  29 files, 948 KB: the art agent's 24
                                       devices + manifest.json
src/assets/review/marmalade/           23 files, 16 MB: gallery imagery,
                                       optimised by Astro at build
public/review/marmalade/               5 files, 6.3 MB: the reel, poster and
                                       three process cutouts, served as-is
functions/review/_middleware.js        the /review/ access gate
```

**The manifest is the source of truth for every artwork mark.** `minSize` is
the width below which a mark stops reading, measured by rendering. `maxSize` is
half the exported long edge. The page asserts every field width against that
range at build and **throws**. Keep that assertion.

**`MarmaladeStamp` reads `groundMethod` from the manifest** so no call site
decides theme handling: `currentColor` inlines an SVG that takes the page ink,
`reverse-file` renders a light/dark pair switched by `--show-light` /
`--show-dark`, `as-is` ships one file. Never filter an `as-is` mark to ink: it
would destroy the flame's vermilion and the magenta registration marks.

## 4. How a release actually works

Cloudflare Pages builds from `main`. There is no deploy script and no wrangler
config. **Merging a PR into `main` is the deploy.** It takes 100 to 140 seconds.

```sh
gh pr create --base main --head <branch> --title "..." --body "..."
gh pr checks --watch --interval 15     # build + Cloudflare, ~2.5 min
gh pr merge <n> --merge --delete-branch=false
```

Two checks run. `build` (`.github/workflows/build.yml`) compiles the site and
asserts on rendered pixels and computed styles in Chromium via Playwright, so a
broken sunmark fails the PR. Cloudflare Pages builds a **preview deployment for
every branch push**, which is the single most useful tool here:

**https://content-marmalade-role-page.finnastle-com.pages.dev/review/marmalade**

That preview runs the real middleware, the real headers and Cloudflare's own
media serving, and it is reachable from a phone off the local network. Use it
for review rather than the dev server. Rollback is
`git revert -m 1 <merge sha> && git push origin main`, or the previous
deployment from the Pages dashboard with no commit at all.

## 5. Decisions that are settled. Do not reopen without asking Finn

1. **Access: open, no password.** `functions/review/_middleware.js` gates
   everything under `/review/` except its `OPEN` list, and `/review/marmalade`
   is now in it. This matters: before the fix, production returned 401 and
   served a gate page branded *Beyond Bank · Bank on Purpose*, so the recipient
   would have hit another client's password wall. Leave the other review paths
   gated. `/review/bb-copywriting-acquisition` must keep returning 401.
2. **Unlisted stays unlisted**, by three independent mechanisms: the
   `X-Robots-Tag` header in `public/_headers`, the `noindex` prop on
   `BaseLayout`, and absence from both `NAV` and the sitemap's `STATIC`.
3. **Colour.** Magenta only ever appears as a registration mark. Vermilion
   appears once in the artwork, on the flame. Studio register, so `--accent`
   resolves to `--ink` and nothing in the chrome is coloured. **One deliberate
   exception:** `.recipient` sets `#e5451a` on "Marmalade's" in the h1, at
   Finn's instruction on 2026-12-14. That is the only coloured type on the
   page. This whole law overrode an earlier orange-field direction.
4. **The page names Marmalade. The CV goes in the email, not on the page.**
5. **No found culture.** Snoopy, Batman, Tabasco, the Coke can, Repsol, the
   Marlboro horses. Someone else's trademark in a document Marmalade will
   circulate internally. The reel already dropped a whole film over an
   uncleared Godspeed You! Black Emperor score, which is the standard.
6. **No AI-generated marks and no synthetic placeholders** in the artwork
   layer. The reader is testing whether this was made.
7. **The creative packages shipped deliberately low-resolution preview art.**
   It is not in the repo and must never be promoted to production.
8. **One placement system.** This flip-flopped once: an adapter reading
   `placements.json` from `public/` was committed and then reverted. The stamp
   component won because it was there first, it keeps Astro's image optimiser,
   and two systems against one manifest is duplication. Do not add a third.

## 6. What is still not verified

- **No browser has been driven against this page by an agent.** Finn has looked
  at it on desktop and phone and approved it. There are no screenshots, and no
  automated test of playback, pause, seek, replay or keyboard focus.
- iOS Safari and Android gesture behaviour for unmuted inline playback.
- The two lowercase display headlines at final size on a small screen.
- Reduced motion, JS disabled, and the error-recovery path that restores the
  link when playback fails.
- 44px touch targets.

## 7. Traps

- **The desktop app's preview tools cannot run under `~/Desktop`.** macOS
  denies the subprocess: `EPERM: process.cwd failed ... uv_cwd`. Run
  `npm run dev` through a shell instead. Attaching an in-app browser to a
  running server is also unavailable on this install.
- **The dev server binds IPv6 localhost only.** Use `http://localhost:4321`.
  `127.0.0.1` gets nothing. Add `--host` for phone testing.
- **Mobile scroll snapping back to the top on the dev server is HMR, not a
  bug.** The Vite websocket drops when a phone screen dims or wifi blips, and
  on reconnect Vite does a full page reload. It does not happen on the Pages
  preview. This was diagnosed and confirmed on 2026-12-14; do not go hunting
  for it in the page's scroll code, which contains nothing that scrolls the
  document.
- **Range requests return 200, not 206, with no `Accept-Ranges`.** True for
  every asset on the site including one that has been in front of a client for
  weeks, so it is Cloudflare's behaviour and not something this page
  introduced. Practical cost on a 5.9 MB file is that scrubbing may wait on the
  full download.
- **The zone injects a managed robots.txt** with `Allow: /` above every
  hostname's own. robots.txt is not and never will be what keeps this page out
  of search. The header and the meta tag are the entire protection and neither
  can be removed.
- **The Wrangler token can deploy Pages and nothing else.** No DNS, no rules.
  Zone-level work is dashboard only.
- `.git` is large and this page added about 23 MB of imagery to it.

## 8. What is left

1. **A real browser pass on the live URL**, desktop and iPhone: playback,
   pause, seek, replay, the direct link, keyboard focus, reduced motion, JS
   disabled, both themes.
2. **Screenshots**, which nobody has produced.
3. Send the link to Alex Haigh at Marmalade with the CV attached.

Items 1 and 2 are the whole outstanding risk. Everything else is done.
