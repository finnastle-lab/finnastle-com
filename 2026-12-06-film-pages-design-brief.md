# Design brief — /film

**For:** GPT, designing two page layouts.
**From:** Finn Astle (finnastle.com).
**Date:** 2026-12-06.
**Companion:** `2026-12-06-films-pages-brief.md` holds the data model, the content
audit and the build plan. You do not need it. Everything you need is here.

---

## 1. What you are designing

Two layouts for an existing site.

1. **`/film`**. An index of six moving-image works, in two tiers.
2. **`/film/<slug>`**. One page per film. Three to build.

You are not designing the site. The site exists, has a design system, and the new
pages have to look like they were always there. Treat every token and rule in §4 as
fixed.

## 2. Whose site this is

Finn Astle. Copywriter by trade, practising visual artist. The site runs two registers
and never mixes them: an **art** register for the making, and a **studio** register for
the business. These pages are art register.

The house style is monochrome, typographically driven, and allergic to decoration that
is not doing a job. Cards with drop shadows, pill badges, gradient fills, icon sets:
all wrong here. The existing pages get their structure from rules, type scale and white
space.

## 3. The content, exactly as it will be

Design against this, not against placeholder text. The lengths are real.

### 3.1 The index

Page title: **Film**
Standfirst: one line, to be written. Assume 90 characters.

**Tier one, three films.** Each entry has a 16:9 poster still, and:

| | Phosphene | After the Tone | Downpour |
|---|---|---|---|
| Year | 2018 | 2016 | 2015 |
| Runtime | 9:32 | 8:16 | 7:22 |
| Credit | Trent Crawford and Finn Astle | Trent Crawford and Finn Astle | Trent Crawford and Finn Astle |
| Synopsis | A television carried into the abandoned cities of Inner Mongolia and into Beijing, still playing, with nobody there to watch it. | Ten metres of neon flex bent into a working mobile number and hung over a freeway. The people who called became the soundtrack. | An antique water fountain carried by hand from Melbourne to the geographic centre of Australia. |

**A divider.** Then **tier two, three animations**, quieter, no posters required:

| Title | Year | Runtime |
|---|---|---|
| It's our problem | 2014 | 6:40 |
| In order to propose (Cordrazine) | 2015 | two pieces |
| To be kept in Mind | 2013 | unconfirmed |

Tier two rows link out to existing essays. Tier one entries link to the film pages.

### 3.2 A film page, worked through with Downpour

This is the full content of one page. Nothing is optional unless marked.

- **Player.** A 16:9 poster still with a play control. Clicking it swaps in a YouTube
  iframe. The still is the dominant element on the page.
- **Title:** Downpour
- **Meta line:** 2015 · 7:22 · Short film and sculpture
- **Synopsis:** An antique water fountain carried by hand from Melbourne to the
  geographic centre of Australia, along the route Burke and Wills got lost on.
- **Credits block.** Five rows:
  - Written, directed and edited by: Finn Astle and Trent Crawford
  - Camera: Trent Crawford
  - Production: Self-produced
  - Medium: Short film and sculpture
  - Route: Melbourne, Adelaide, Coober Pedy, Woomera, Uluru, Alice Springs, Lambert Centre
- **Country.** A short acknowledgement naming the lands crossed. Two to four lines.
  This is not a footnote and must not be styled as fine print.
- **Exhibitions.** A list, year and venue per row. Downpour has one confirmed so far;
  design for up to five, and for zero.
- **Awards.** Same shape. After the Tone has one, the others none. Must degrade to
  nothing without leaving a hole.
- **Contact sheet.** A 12-frame still grid, supplied as a single pre-rendered image at
  2010 × 868 on a near-black ground. You are laying out an image, not building a grid.
- **Link to the essay**, which is the written account of making it. One line, but it
  should be found, not buried.

Longest single string on the page is the route, at 88 characters. Longest body
paragraph is around 320 characters.

## 4. The system. All of this is fixed.

### 4.1 Tokens

Use these by name. Do not introduce a colour.

```
--ink          #0f0f0e    body text, dark grounds
--graphite     #6f6b63    secondary text, metadata
--paper        #faf9f6    page ground
--card         #ffffff    raised ground
--line         #e6e3db    hairlines
--line-strong  #d3cfc5    emphasised hairlines
--accent       #d9360f    vermilion. ONE guest appearance per page, at most.
--accent-press #a82908
--maxw         62rem      content column
```

Dark mode flips all of them. Because every value is a token, dark follows for free,
**provided you never hardcode a colour**. The vermilion is the only chromatic note on
the site. On a page carrying photographic stills, consider using it zero times.

### 4.2 Three type voices, held apart

```
--serif   Instrument Serif, ITALIC ONLY, 400.   h1 and h2. Display.
--mono    Cousine.                              Body text, and all technical detail.
--sans    Inter.                                h3, labels, metadata, nav. Interface.
```

This is unusual and deliberate: **the body voice is a monospace.** Do not substitute a
humanist sans for running text. Existing scale:

```
h1   clamp(2.6rem, 7vw, 4.4rem)   serif italic, margin 0 0 1rem
h2   clamp(1.7rem, 4vw, 2.4rem)   serif italic, margin 2.5rem 0 0.75rem
h3   0.82rem, 600, uppercase, letter-spacing 0.08em, colour --graphite
p    0.98rem / 1.65, margin 0 0 1.15rem, max-width 40rem
```

### 4.3 Layout

```
.frame   78rem   page shell, hairline border each side
main     62rem   content column, padding 3rem 1.5rem 5rem
prose    40rem   running text caps here
```

One breakpoint in real use: **640px**. Do not invent a four-breakpoint system.

### 4.4 The reference to beat

The closest existing thing to the credits block is a component called the
*certificate receipt*: a run of technical detail set in Cousine at 0.72rem, colour
`--graphite`, line-height 1.7, enclosed by a single hairline above and below. No box,
no card, no background fill. It reads as a record rather than a UI element.

That is the register for credits, exhibitions and awards. Reach for rules and
alignment before you reach for containers.

## 5. Hard constraints

1. **No JavaScript** beyond one click handler that swaps the poster for the iframe.
2. **Nothing loads from YouTube before that click.** The poster is a local image.
3. **No layout shift.** Every image declares width, height and `aspect-ratio`.
4. **Light and dark both ship.** Test both. Photographic stills do not invert.
5. **No new colours, no new fonts, no new breakpoints.**
6. The play control must be a real `<button>`, keyboard reachable, with a visible focus
   ring and an `aria-label` naming the film.
7. Horizontal scrolling on the page body is a bug. Wide content scrolls inside its own
   container.

## 6. The two questions worth your judgement

Everything above is settled. These are not, and they are the reason a designer is
looking at this rather than a developer guessing.

1. **How does tier two sit under tier one without looking like an afterthought?** The
   animations are earlier, rougher, mostly solo work. They are not lesser, they are a
   different thing. A divider and a smaller type size is the obvious answer and
   probably the wrong one.

2. **Where does the contact sheet go, and how big?** It is twelve frames on a
   near-black ground. Put it at prose width and it is a thumbnail strip. Let it run the
   full 62rem and it competes with the player at the top of the page. There is a right
   answer and I do not know what it is.

## 7. What to deliver

HTML and CSS. Not Figma, not a picture of a page.

- Two files, or one file with both layouts.
- CSS custom properties from §4.1 by name, declared at the top so the page can be
  dropped into the real stylesheet.
- Both layouts at 375px and at 1280px.
- Both themes.
- Real content from §3. No lorem.

Annotate anything where you deliberately broke a rule above, and say why.
