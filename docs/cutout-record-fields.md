# The record on a cutout — 14 December 2026

Companion to `cutout-library-curation.md`. That document decided what is in the
library. This one is about what the library knows about each piece.

## The field

`public/icons/index.json` is at `schemaVersion: 3`. A family may carry an
optional `record`:

```json
{
  "id": "billboard-spokane",
  "title": "Damaged Spokane billboard",
  "category": "Found culture",
  "keywords": ["billboard", "spokane"],
  "rationale": "Recognisable advertising, popular culture or everyday material.",
  "variants": [ … ],
  "defaultVariant": "billboard-spokane",
  "record": {
    "relatedWorks": [
      { "where": "Homepage margin", "detail": "CAMPAIGNS rotation", "href": "/" }
    ]
  }
}
```

| Field | What goes in it | Who can fill it |
|---|---|---|
| `object` | What the image depicts, as a name | Anyone looking at it |
| `motif` | The broader symbolic family it belongs to — star, sun, horse, flame | Finn |
| `keywords` | Already a top-level field; search and retrieval | Anyone |
| `associations` | Array. What it can be made to mean next to other material | Finn |
| `origin` | The original source of the found object, where known | Finn |
| `yearCreated` | When the object was made. A string, so "c. 1962" and "1960s" are sayable | Finn |
| `yearCollected` | When it entered the collection | Finn |
| `discovery` | How it was encountered | Finn |
| `relatedWorks` | Array of `{ where, detail?, href? }` — where it appears in the practice | Read off the site |

Every field is optional. **An absent field means nothing is recorded.** It does
not mean unknown-but-guessable, and nothing downstream should render a blank
row, an em dash or the word "unknown" in its place: the card simply does not
draw that line.

## The rule this encodes

Never invent provenance, a date or a circumstance. A plausible year is still a
made-up one, and once it is in the JSON it will be read as fact by the page, by
the next agent and eventually by Finn.

`scripts/check-icon-catalogue.mjs` enforces it as far as a script can:

- an unknown field name fails
- an empty string fails — omit the field instead
- the placeholders `unknown`, `n/a`, `tbc`, `tbd`, `?`, `-`, `—`, `circa`,
  `various` fail
- `relatedWorks[].href` must be a site-relative path

Run it with `npm run check:catalogue`.

## What is populated today

Nine families, `relatedWorks` only:

| Family | Where it appears |
|---|---|
| `billboard-spokane` | Homepage margin (CAMPAIGNS), homepage footer, /studio note |
| `super-starliner` | Homepage margin (WORDS + FORM), homepage footer, /studio/fearless-answers note |
| `union-lettering` | Homepage margin (WORDS + FORM), homepage footer |
| `hopelessness`, `timelessness` | Homepage margin (WORDS + FORM) |
| `ned-kelly` | Homepage margin (BRAND + CULTURE) |
| `digital-horse-running-pink`, `sun-newspaper`, `clipping-collage-botanical-mixed` | FA Design System motif plates |

These are facts read out of `src/lib/home-atmosphere.ts` and the
`<EditorialNote>` calls, not interpretation.

Nothing else is filled, because nothing else is known. 101 families carry no
record at all.

## Recommendations

**1. The highest-value field is `yearCollected`, and only Finn has it.**
Everything else about a found object can be approximated by looking at it. When
it entered the collection cannot. A date beside a cutout is what turns a grid of
pictures into an archive, and it is the single field most worth a pass.

**2. Fill `motif` before `associations`.** Motif is nearly mechanical — a
starburst is a star, a bottlebrush is a flower — and it is what makes the
"once you've collected a star you start noticing all the other stars" premise
visible: pieces can be grouped by motif across categories. Associations are
writing, and they will be slower.

**3. Do not backfill `origin` from reverse image search.** For the found
advertising in particular, a confident-looking attribution is the easiest thing
in this archive to get wrong, and the catalogue's own note already says no
blanket licence is implied. Leave it empty until a source is actually known.

**4. `relatedWorks` should stay generated, not hand-maintained.** It is
derivable from the codebase and it will drift the moment a placement changes.
It is written by hand today because there are fourteen of them. Past about
thirty, write the script.

**5. The three asset systems should be reconciled before the metadata grows.**
There are four parallel registries with four conventions:

| Registry | What it holds | Metadata |
|---|---|---|
| `public/icons/index.json` | 110 families, 131 variants — the public archive | id, title, category, keywords, rationale, record |
| `src/assets/home/sources.json` | 13 homepage cutouts | name, group, alt, Figma node, export parameters |
| `src/assets/cutouts/sources.json` | ~30 isolated renders | name, nodeId |
| `src/assets/elements/roster.csv` | ~100 shared elements | filename, keywords, palette, treatment, alt |

`billboard-spokane` exists in three of them under the same id and in none of
them as the same record. Six home cutouts share an id with a catalogue family
and the rest do not, which is why `src/lib/collected.ts` links only those six:
a similar subject under a different id is a resemblance, not a match.

The reconciliation is a real piece of work and out of scope here. The cheap
first step is a single `id` namespace across all four, so a piece can be
followed between them without a human deciding each time.

**6. `discovery` wants a sentence, not a field value.** "Found in a box of
negatives at the Camberwell market" is the kind of thing that earns a line on
the page. "Market" is not. Treat it as the one place in the record where prose
belongs, and leave it empty rather than terse.

## Marginalia

`src/lib/collected.ts` is the marginalia's own small record: the object name for
each cutout used in a margin, and the catalogue id where the home asset and the
catalogue family are provably the same piece. It deliberately carries no dates.

`selfNaming: true` marks a piece whose artwork spells its own name — UNION,
INTERMISSION, TIME / LESS / NESS. Those show the group tag alone, because a
caption reading INTERMISSION under a picture of the word INTERMISSION is a
label on a label.

## Open questions for Finn

1. Is the homepage `sun-newsprint` the same artwork as the catalogue's
   `sun-newspaper`? Likewise `falcon-drawing` / `falcon-sun`,
   `greyhound-drawing` / `runnin-dog`, `intermission-lettering` /
   `intermission-text`. They are not linked, because the ids differ and the
   repository treats the id as the identity.
2. `baseball-advertising`, `vegas-print-ad`, `converse-collage` and `lucky-cat`
   are in the homepage margins but not in the public archive. Deliberate, or
   missed by the October curation pass?
3. TIME / LESS / NESS is a paper-backed scan, so on a dark page it reads as a
   bright card rather than a mark on the ground. The homepage margins already
   do this and it looks intentional; `/poems` now does it too. Keep, or reserve
   the paper-backed pieces for light grounds?
