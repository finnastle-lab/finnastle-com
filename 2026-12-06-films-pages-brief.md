# Brief — /films listing and film pages

**Status:** ready to design. Build blocked on the stills pass and the data gaps in §5.
**Owner:** unassigned
**Design:** GPT designs the page. This brief is what it designs against.
**Date:** 2026-12-06

---

## 1. What this is

A film and animation listing at `/film`, and a page per film at `/film/<slug>`.

The six moving-image works are already published on finnastle.com as essays under
`/writing`, each with a YouTube iframe in the body. Those essays stay exactly where
they are. Nothing moves, nothing redirects.

The two page types do different jobs:

| | The essay (`/writing/<slug>`) | The film page (`/film/<slug>`) |
|---|---|---|
| What it is | The account of making it, in his voice | The record of the work |
| Written | 2026, retrospectively | Assembled from documents of the time |
| Carries | Why it happened, what it was about | Year, runtime, medium, credits, exhibition dates, stills, press |
| Reader | Arrives from the blog or the writing index | Arrives from `/film`, or from the essay wanting more |

A reader who has just finished the essay clicks through for the detail. A reader who
lands on the film page clicks through for the story. Both links are explicit.

## 2. Scope

**Films** (Finn Astle and Trent Crawford), each gets a page in build one:

- Phosphene
- After the Tone
- Downpour

**Animation**, below a divider on the same index page, listed but not given pages yet:

- It's our problem (2014, solo)
- Mind (2013, solo)
- Cordrazine (2015, two pieces, commissioned)

Animation rows link straight to their essays. They get their own film pages when there
is enough material to fill one.

Out of scope: *Let the world tell your story* (2019). Client work, essay still `draft:
true`, blocked on the GIF-to-video brief.

## 3. Routes and navigation

```
/film                  index, two sections
/film/phosphene       \
/film/after-the-tone   >  build one
/film/downpour        /
```

Linked from the top of `/work`, in the same position `/exhibitions` holds now. No new
top-level nav slot: `NAV` in `src/consts.ts` stays at three items.

Each film page carries a link to its essay. Each of the three essays gains one line at
the foot linking to its film page.

## 4. Content model

A new `films` collection in `src/content/config.ts`. Body is the synopsis and any
quoted wall text. Everything else is frontmatter, so the page can lay it out rather
than parse it out of prose.

```ts
const films = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    title: z.string(),              // the work's title, not the essay's title
    year: z.number(),               // the year of the WORK, not the upload
    kind: z.enum(['film', 'animation']).default('film'),
    youtubeId: z.string(),
    runtimeSeconds: z.number(),     // rendered as m:ss
    synopsis: z.string(),           // one or two sentences, the standfirst
    role: z.string(),               // "Co-director" etc
    collaborators: z.array(z.string()).default([]),
    medium: z.string().optional(),  // "Single-channel video and neon"
    format: z.string().optional(),  // "HD 1080p, colour, sound"
    locations: z.array(z.string()).default([]),
    exhibitions: z.array(z.object({
      year: z.number(), venue: z.string(), city: z.string().optional(),
      show: z.string().optional(), dates: z.string().optional(),
      href: z.string().url().optional(),
    })).default([]),
    awards: z.array(z.object({
      year: z.number(), name: z.string(), venue: z.string().optional(),
    })).default([]),
    essaySlug: z.string().optional(),       // the /writing page this pairs with
    poster: image(),                        // the facade still, required
    posterAlt: z.string(),
    stills: z.array(z.object({
      src: image(), alt: z.string(), caption: z.string().optional(),
    })).default([]),
    order: z.number(),                      // lower sits higher on /films
    draft: z.boolean().default(false),
  }),
});
```

`order`, not date, because the running order on the index is a judgement, the same
way `studio` and `poems` already work.

## 5. Per-film data sheet

Sourced from the repo, from the Drive archive, from the 2016 George Paton Gallery
media release, and from Finn on 2026-12-06. Gaps marked TODO.

**Credit line, all three films.** Written, directed and edited by Finn Astle and Trent
Crawford. Camera, Trent Crawford. Self-produced, self-funded.

Finn on the split: "He was primarily the camera operator, but we both directed and
wrote the film and edited it. So we kind of shared everything. And it was
self-produced, so we paid for everything ourselves across all films."

### Phosphene

| Field | Value | Source |
|---|---|---|
| Year | 2018. See conflict 5 in §6 | essay, YouTube title |
| YouTube | `r6sTBTJXmzw` | on site |
| Runtime | 9:32 (572 s) | yt-dlp, 2026-12-06 |
| Locations | Kangbashi, Ordos, Inner Mongolia; Beijing | essay |
| Released | Beijing, in the country it was shot in | Finn |
| Exhibition | Aotu Studio, Beijing, 2018 | essay |
| Exhibition | KINGS Artist-Run Initiative, Black_Box, West Melbourne, 29 Jun to 20 Jul 2019 | essay |
| Exhibition | Testing Grounds, Southbank, Melbourne | Finn, `/exhibitions` |
| Stills | Exhibition photographs exist on Trent Crawford's website | Finn |
| Master | `Phosphene (Final)-Scaled.mp4`, 2.0 GB, Drive `FINN ASTLE FILM WORK` | Drive |
| Medium | TODO | |

Finn on the subject, 2026-12-06, worth using near verbatim: the film explores the
effect of mass migration and the abandonment of cities built fast around mining
reserves that then dry up, so the cities go vacant. "It was almost like we had to
travel there to film the idea."

### After the Tone

| Field | Value | Source |
|---|---|---|
| Year | 2016 (film). Neon dated 26.11.15 | Drive folder, media release caption |
| YouTube | `frZ1hjWl49U` | on site |
| Runtime | 8:16 (496 s) | yt-dlp, 2026-12-06 |
| Work title | The sculpture's title is the number itself: `0457 088 071` | media release |
| Medium | Neon flex LED strip, blue. About 10 m of flex bent to form a number spanning about 5 m, suspended over a freeway | Finn, 2026-12-06 |
| Exhibition | George Paton Gallery, Entrance Gallery, Union House, University of Melbourne, 4 to 13 May 2016. Closing event Wed 11 May, 5 to 7pm | media release |
| Exhibition | Melbourne University annual student exhibition | Finn |
| Exhibition | Courthouse Gallery, Newcastle. See conflict 2 | Finn, `/exhibitions` |
| Award | Best 3D artwork in category, Tertiary Arts Grant. See conflict 2 | Finn |
| Master | `After the tone_Apple_ProRes_422_HqLT-HD 1080p.mov`, 1.3 GB | Drive |
| Format | Apple ProRes 422 HQ LT, HD 1080p | the master's filename |
| Press | Media release and gallery entrance text, both transcribed | Drive |
| Shoot location | TODO. A road sign is legible in the film's own frames, see §5 note | |

The film's own frames may settle the shoot location. A wide night shot of the number
over the freeway has a road sign in the lower left, legible at master resolution. Pull
that frame from the ProRes master during the stills pass and read it.

Two lines worth setting on the page, both written in 2016:

> 1,888 days are spent talking on a phone in an average Australian's life.

> Remember the last time you were hung up on. We spend so much of our time trying to
> connect with that silence. Speaking on and on, avoiding the beep. But when the world
> hangs up, what will be left to hear the message?

### Downpour

| Field | Value | Source |
|---|---|---|
| Year | 2015 | Drive folder, media release, Finn |
| YouTube | `ywT9gDH1TC8` | on site |
| Runtime | 7:22 (442 s) | yt-dlp, 2026-12-06. Finn's figure was right |
| Note | Their first collaboration. They met in first year of art school | media release |
| Route | Melbourne, Adelaide, Coober Pedy, Woomera, Uluru, Alice Springs, Lambert Centre | Finn, 2026-12-06 |
| Country | Provisional mapping in §11, unverified | |
| Exhibition | Melbourne University annual student exhibition | Finn |
| Medium | Short film and sculpture | Drive folder name |
| Master | `Downpour.mov`, 9.5 GB | Drive |

### It's our problem (animation)

Listed below the divider, no page in build one. It now has enough material for one if
Finn wants it promoted.

| Field | Value | Source |
|---|---|---|
| Year | 2014 | essay, Finn |
| YouTube | `qjkUrTdpR2I` | on site |
| Runtime | 6:40 (400 s) | yt-dlp, 2026-12-06 |
| Made at | VCA painting department | Finn |
| Exhibition | Margaret Lawrence Gallery, VCA. Second-year graduation project | Finn |
| Credit | Animation and sketches, Finn Astle. Music, Dead Flag Blues, Godspeed You! Black Emperor | essay |
| Dedication | Mitch Callaghan | essay |

The Margaret Lawrence row is not on `/exhibitions` and should be added there too.

## 6. Conflicts to settle

1. **Downpour, the fountain.** The essay says an antique Greco-Roman water fountain,
   bought. The media release says "a solar powered water fountain". Both may be true.
2. **After the Tone in Newcastle.** Three versions of one event. The essay says the 3D
   artwork prize at the National Campus Art Prize, Watt Space Gallery, 2016.
   `/exhibitions` says 2017, The Lockup / Courthouse Gallery, via a University of
   Newcastle Tertiary Arts Grant. Finn on 2026-12-06 says Courthouse Gallery, and the
   award was best 3D artwork in category for the Tertiary Arts Grant. Needs one venue,
   one year, one award name.
3. **Downpour, the geography.** Settled 2026-12-06. The route is the Stuart Highway
   corridor: Melbourne, Adelaide, Coober Pedy, Woomera, Uluru, Alice Springs, then the
   **Lambert Centre**, the geographic centre of Australia, about 200 km south of Alice
   Springs. Not the Dig Tree. Finn: "the Dig Tree was part of the research leading up
   to it, and our water fountain was a symbol to that extent."

   Two earlier claims fall away. There is no Western Australia on this route, and no
   Simpson Desert either: the Stuart Highway runs well west of the Simpson. The
   essay's "middle of the Simpson Desert" is wrong and needs correcting to the Lambert
   Centre.
4. **The upload-year rule does not hold.** Verified upload dates on 2026-12-06:
   It's our problem 2014-09-09, After the Tone 2016-07-25, Downpour 2017-05-03,
   Phosphene 2019-01-12. Two of the four are uploads of older work. Downpour is a 2015
   film uploaded in 2017, and Phosphene is a 2018 film uploaded in 2019. Both already
   carry the right year in this brief. Worth noting that the Phosphene essay's date,
   2018-01-12, is exactly one year before the upload, so one of the two is a
   transcription slip. The film's own title says 2018 and it showed in Beijing in 2018,
   so 2018 stands and the essay date is the one to re-check.
5. **Downpour, the video ID.** The site embeds `ywT9gDH1TC8`. The link supplied on
   2026-12-06 was `qjkUrTdpR2I`, which is *It's our problem*. Taking the site's ID.

## 7. The player

No autoloading iframe. A poster-first facade:

- The page renders Finn's own still at the film's aspect ratio, with a play control.
- On click, the still is replaced with the `youtube-nocookie.com/embed/<id>?autoplay=1`
  iframe. Nothing contacts YouTube before that click.
- Keyboard reachable, real `<button>`, visible focus ring, `aria-label` naming the film.
- Below the player: a plain external link to the YouTube page, for anyone who wants it
  there instead.

Self-hosting is not an option. Cloudflare Pages caps a single file at 25 MiB and these
run seven to ten minutes. If that changes, Cloudflare Stream is the route, not the
repo.

## 8. Stills pipeline

None of the three has a stills set. The hero images in `src/assets/writing/<slug>/` are
the only frames on the site, one or two per film.

1. `brew install yt-dlp`. Not installed. `ffmpeg` and `ffprobe` are.
2. Pull the 1080p source for each of the three film IDs. The YouTube upload is enough
   for web stills. The Drive masters are 1.3 to 9.5 GB and are the fallback if a
   specific frame needs to be clean.
3. `ffmpeg` scene-change detection to a contact sheet, roughly 40 candidates a film.
4. Finn picks. Target six to eight per film, one of which is the poster.
5. Process to webp at the site's widths, write to `src/assets/film/<slug>/`, with the
   poster at `poster.webp`.
6. Alt text and captions written per still, not generated from the filename.
7. Upload the picked set to Figma so the same frames are reusable off-site.

**The contact sheet is itself a deliverable.** Finn, 2026-12-06: the sheets work as
assets in their own right. One 12-frame sheet per film, no more, picked for a range of
colours, crops and styles, set at the foot of that film's essay and reusable on the
film page. Published sheets carry no timecode labels. Ground is `--ink`, which is what
`.essay-film` already uses behind the player.

Drive already holds stills worth folding in: `Phosphene_TG_2/5/6` (Testing Grounds),
`After the Tone Finn Astle Film Exit.jpeg`, and the Phosphene film GIFs.

## 9. What GPT is designing

Two layouts. Everything below is a constraint, not a suggestion.

**`/film` index.** Three film entries, a divider, three animation entries. Films are
the hero tier and should not look like a blog list. Animation rows are quieter. Each
film entry needs: poster, title, year, runtime, one-line synopsis, collaborator credit.

**`/film/<slug>`.** Poster-first player at the top. Then title, year, runtime, role
and collaborator. Then the synopsis. Then the stills. Then a credits and exhibition
block set as a record, not as prose. Then the link to the essay. The pattern to beat is
the certificates receipt (`.certs-receipt` in `global.css`): technical detail set in
Cousine between two rules, not boxed into cards.

**System constraints.**

- Tokens only, from `src/styles/global.css`: `--ink` `--graphite` `--paper` `--card`
  `--line` `--line-strong` `--accent` `--serif` `--mono` `--sans` `--maxw`. No new
  colours.
- Three type voices, held apart: Instrument Serif italic, Cousine, Inter. Cousine is
  the body and technical voice.
- `register="art"`, so vermilion is available as the one guest. Use it once at most.
- Light and dark both ship. Every colour comes from a token, so dark follows for free.
  Posters and stills are photographic and do not invert.
- Content column is `--maxw` 62rem, prose caps at 40rem. The one mobile breakpoint in
  use is 640px.
- No JavaScript beyond the facade click handler.
- The page must not shift on load. Every image declares width, height and
  `aspect-ratio`, the way `work/[chapter].astro` does.

## 10. Open questions for Finn

1. Medium and format lines for Phosphene and Downpour.
2. Where After the Tone was shot. The number hung over a freeway, but no city is
   recorded anywhere.
3. The conflicts still open in §6.
4. Whether *It's our problem* gets promoted to a full page. It now has as much
   material as Downpour.

## 11. Country, for Downpour

Finn asked for the Indigenous names of the lands the film crossed. The route came in
on 2026-12-06. The mapping below is **provisional and unverified**, and no part of it
goes on the site until it has been checked against the AIATSIS map of Indigenous
Australia and, where the wording matters, the relevant land council.

A wrong name on a work whose stated subject is Indigenous water access and a
reparation that does not exist is worse than no name at all.

| Stop | Provisional Country | Confidence |
|---|---|---|
| Melbourne | Wurundjeri Woi Wurrung and Bunurong, Kulin Nation | high, and already used in the 2016 George Paton release |
| Adelaide | Kaurna | high |
| Coober Pedy | Antakirinja Matu-Yankunytjatjara | medium |
| Woomera | Kokatha | medium, Barngarla also hold interests in the region |
| Uluru | Aṉangu, Pitjantjatjara and Yankunytjatjara | high |
| Alice Springs (Mparntwe) | Arrernte | high |
| Lambert Centre | Southern Arrernte / Pertame, Finke region | low, verify before use |

The last row is the one that matters most and the one least settled. The end point is
now confirmed as the Lambert Centre, so this is a research question, not a question
for Finn.

Acknowledgement wording follows the same rule. The 2016 George Paton media release
carries a model Finn has already put his name to, naming the Wurundjeri people of the
Kulin Nation as Traditional Owners of the land the work was developed and presented on.


## 12. Content resolution, 6 December 2026

- After the Tone: 2016 National Campus Art Prize, Watt Space Gallery, Newcastle; first prize for 3D artwork (category confirmed by Finn, exact official category wording not independently recovered). Trent Crawford’s CV and KINGS archive corroborate year, venue and first place: https://trentcrawford.net/curriculumvitae and https://www.kingsartistrun.org.au/program/black_box-phosphene/. TAG is Tertiary Access Group, now Student Experience Network: https://studentexperiencenetwork.com.au/about-us/. The obsolete 2017 Courthouse/Lockup grant claim is removed from the exhibition page; no separate exhibition there established. Melbourne filming location confirmed by Finn’s art CV; specific freeway not confirmed.
- Downpour: Finn confirms Open Borders, ASRC fundraising event (2016), and George Paton Gallery, University of Melbourne (year not supplied). Geographic country Australia; a general acknowledgement is used without naming unverified individual Countries. Section 11’s provisional names remain unpublished. The essay’s Simpson Desert reference is corrected to Lambert Centre.
- Phosphene: short film and screen installation, custom LED screen using Raspberry Pi and Changhong television (artist-supplied hardware description; brand spelling standardised, model unverified).
