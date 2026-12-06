# Brief — spacing and design lift, level 2 and 3 pages

**Status:** scanned, diagnosed, not started.
**Trigger:** Finn on `/studio/fearless-answers`, 2026-12-06: it "left a little to be
desired after the great spacing of the home page."
**Date:** 2026-12-06.

---

## 1. The finding

The homepage has a vertical rhythm. No other page on the site has one.

`home.css` sets `.home-section { padding-block: 5.5rem }`, rising to `10rem` above the
wide breakpoint, with a `1.75rem` gap inside each column. That is a section-scale
rhythm, and it is what makes the homepage breathe.

Everywhere else, `main` sets `padding: 3rem 1.5rem 5rem` and then stops. Below that,
the only vertical spacing on the entire site comes from heading and paragraph margins:

```
h2   margin: 2.5rem 0 0.75rem
h3   margin: 2rem 0 0.4rem
p    margin: 0 0 1.15rem
```

**The largest gap available to an inner page is 2.5rem.** The homepage's smallest
section gap is 5.5rem. A level 3 page is working with less than half the rhythm of the
page the reader just came from, which is precisely the drop Finn felt.

## 2. Two more things the scan turned up

**The spacing vocabulary is accretion, not a scale.** `global.css` uses 22 distinct rem
values across margin, padding and gap: 0.2, 0.35, 0.4, 0.5, 0.55, 0.6, 0.7, 0.75, 0.8,
0.85, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5, 4, 5. The three most common are
1.5rem (16 uses), 2rem (14) and 2.5rem (11), so a scale is trying to emerge, but 0.55
and 0.85 and 1.1 are each one decision somebody made once.

**There are no spacing tokens at all.** The design system tokenises colour (`--ink`,
`--line`, `--accent`), type (`--serif`, `--mono`, `--sans`) and one width (`--maxw`).
Spacing is the only axis with no vocabulary, which is why every page invents its own.
`fearless-answers.astro` alone declares `1.5rem`, `1.75rem`, `2rem`, `2.5rem`, `0.9rem`
and `0.75rem` in 51 lines of inline CSS.

## 3. Scope

Level 1 is out of scope. The homepage is the reference, not the patient.

| Level | Page | Sections | Inline CSS | Priority |
|---|---|---|---|---|
| 3 | `/tools/design-system` | 7 h2, 23 h3, 8 sections | 268 lines | **high**, worst case on the site |
| 3 | `/studio/fearless-answers` | 5 h2, 3 h3, 1 hr | 51 lines | **high**, the reported one |
| 2 | `/studio` | 1 h1, 1 hr, case list | 174 lines | high |
| 3 | `/tools/almanac` | 3 h2, 1 h3, 1 hr | 104 lines | medium |
| 2 | `/writing` | era groups | none | medium |
| 2 | `/work` | card grid | none | medium |
| 3 | `/work/[chapter]` | key image, thumb strip | none | medium |
| 3 | `/writing/[slug]` | essay body | none | medium |
| 2 | `/exhibitions` | one list | none | low, short page |
| 2 | `/tools` | 1 h2 | none | low |
| 3 | `/tools/collage-cutouts` | 1 h2 | 33 lines | low |
| 2 | `/poems`, `/personal`, `/fast-as` | short | none | low |
| 3 | `/poems/[slug]` | poem body | none | low, spacing is the work |

`/poems/[slug]` is deliberately excluded from any rhythm change. The line breaks are
authored and `remark-poem-lines` exists to protect them.

`/film` and `/film/<slug>` are being designed now and should be built against whatever
comes out of this, not retrofitted after.

## 4. The proposal

Three steps, in order. Step one is the one that matters.

### Step 1. Give spacing a vocabulary

Add a spacing scale to `:root` next to the colour tokens. Six steps, derived from the
values already in heaviest use rather than invented:

```css
--space-2xs: 0.4rem;
--space-xs:  0.75rem;
--space-s:   1.25rem;
--space-m:   2rem;
--space-l:   3.5rem;
--space-xl:  5.5rem;    /* the homepage's section gap */
```

The point of `--space-xl` existing is that an inner page can reach for it. Right now it
cannot, because it does not exist.

### Step 2. Give inner pages a section rhythm

Introduce one class, `.page-section`, that does for inner pages what `.home-section`
does for the homepage: `padding-block: var(--space-l)`, going to `var(--space-xl)` above
640px. Apply it to the pages in the high and medium rows.

The h2 margin of `2.5rem` then stops being the only tool and goes back to doing what it
should, which is separating a heading from the paragraph before it inside a section.

### Step 3. Pull the inline CSS back where it duplicates the system

`studio.astro`, `design-system.astro`, `almanac.astro` and `fearless-answers.astro`
carry 557 lines of inline CSS between them. Not all of it should move. Page-specific
components belong on the page. But every `margin: 1.5rem 0 2rem` in there is a spacing
decision that should be a token, and the duplicated hairline-plus-padding patterns are
the certificate receipt in four slightly different costumes.

## 5. Per-page notes from the scan

**`/studio/fearless-answers`** is the clearest case. Five h2 sections, 3 h3 sections, a
prongs grid, a disclosure list, a client pill list and an hr, all separated by at most
2.5rem. The page has six distinct content modes and reads as one undifferentiated
column. It also mixes two separator strategies in one page: `.fa-prongs` and
`.fa-skills` both use `border-top: 1px solid var(--line)`, while the end of the page
uses a bare `<hr />`. Pick one.

**`/tools/design-system`** has 23 h3s and 8 sections in one page, with no section
rhythm at all. It is the site's own design system reference, so a page that does not
demonstrate its own spacing is a specific kind of embarrassing.

**`/studio`** carries the most inline CSS of any level 2 page at 174 lines, and the
cases are anchors on one page rather than routes, so section rhythm is doing the work
that navigation would otherwise do. It needs the rhythm more than most.

## 6. Verification

- `npm run build` clean.
- Walk `/` then `/studio` then `/studio/fearless-answers` in one pass. The drop in
  rhythm at each step should be a change of scale, not a cliff.
- Both themes.
- 375px and 1280px.
- Diff the CSS: the count of distinct rem values in `global.css` should go down, not up.

## 7. Out of scope

Colour, type scale, the nav, the homepage, and anything that changes what a page says.
This is spacing and separation only. If a page needs rewriting, that is a different
brief.
