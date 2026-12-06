import { defineCollection, z } from 'astro:content';

// Essays — the monthly tier of the cascade. Canonical home lives here;
// Medium/LinkedIn are syndication only.
const essays = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      pubDate: z.coerce.date(),
      // Set when an essay is materially rewritten rather than corrected. Shown
      // next to the publication date so a 2015 piece carrying 2026 thinking says
      // so, instead of a line at the foot repeating the date already at the top.
      updatedDate: z.coerce.date().optional(),
      // Where this was syndicated, so canonical stays pointed home.
      canonicalUrl: z.string().url().optional(),
      // Which platform the copy came from, for the provenance line.
      syndicatedFrom: z.enum(['medium', 'linkedin']).optional(),
      draft: z.boolean().default(false),
      // Closing Instagram line, written per essay. Falls back to a default.
      instagramCta: z.string().optional(),
      // art = the making register (films, animations, flowers). craft = the
      // working one (advertising, AI, the studio). Only the art pieces carry
      // the poems sign-off; the poems have no business under a Gemini post.
      register: z.enum(['art', 'craft']).default('craft'),
      heroImage: image().optional(),
      heroImageAlt: z.string().optional(),
    }),
});

// Poems — the art register. A sequence, not a feed: these are ordered by hand
// (`order`), never by date, because the running order is part of the work.
// `draft` defaults to true so nothing goes live until it has had a pass.
const poems = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    // Lower sits higher on the index. Leave gaps so a poem can be slotted in.
    order: z.number(),
    // Cycle this belongs to, e.g. 'True Fiction'. Shown as a quiet label.
    cycle: z.string().optional(),
    // Free text, not a date — "2019, Victory St" carries more than a timestamp.
    // Reader-facing: only facts about the work itself, never where the file came
    // from. Shown on the poem page.
    provenance: z.string().optional(),
    // Where the text was transcribed from. A private record for Finn — never
    // rendered, so filing paths and note titles stay off the live site.
    source: z.string().optional(),
    draft: z.boolean().default(true),
  }),
});

// Studio case studies — the business register. One entry per client case,
// ordered by hand so the strongest work leads. Body is three fixed sections:
// The brief / The execution / What I wrote. A section is omitted rather than
// invented when the source material doesn't support it.
const studio = defineCollection({
  type: 'content',
  schema: z.object({
    // Brand as it should read on the row, and the type that stands in for a logo.
    brand: z.string(),
    // Logo keys -> src/assets/studio/logos/<key>.(svg|png|webp). A key with no
    // file falls back to the brand in type. Only genuine marks go in that folder:
    // the ones sourced in Oct 2026 were approximations and were not used.
    logos: z.array(z.string()).default([]),
    // The campaign's platform line. Omitted where the work had no public line.
    line: z.string().optional(),
    // Discipline tag (Copywriting, Branding, UX Writing…). Every case carries one.
    tag: z.string().optional(),
    // Agency · role · year, each part verified against a source document.
    meta: z.string().optional(),
    // Lower sits higher on the page.
    order: z.number(),
    // Filename in src/assets/studio. Cases without a usable image omit it.
    hero: z.string().optional(),
    // Supporting shots below the write-up, same folder as the hero. Use it when
    // one image can't carry the work — Welly ran two tones of voice, so the kids
    // and adult ranges need showing side by side. Caption names what's shown.
    gallery: z.array(z.object({ src: z.string(), caption: z.string().optional() })).default([]),
    draft: z.boolean().default(false),
  }),
});

// Film — the moving-image works. Separate from `essays` on purpose: the essay is
// the account of making it, written in 2026; the film page is the record of the
// work, assembled from documents of the time. Both exist, each links to the other.
// Singular name, so the collection, the route and the asset folder all read the
// same: `film`, `/film`, `src/assets/film/`.
const film = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // The year of the WORK, not of the upload. Two of the four were uploaded
      // years after they were made, so these never derive from YouTube.
      year: z.number(),
      youtubeId: z.string(),
      runtimeSeconds: z.number(),
      synopsis: z.string(),
      // Credits as ordered rows, not a sentence, so the page can set them as a
      // record. Omit a row rather than guess at it.
      credits: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      exhibitions: z.array(z.object({ year: z.string(), venue: z.string() })).default([]),
      awards: z.array(z.object({ year: z.string(), name: z.string(), href: z.string().url().optional() })).default([]),
      // Acknowledgement of the lands a work crossed. Rendered only when written,
      // because a placeholder here is worse than an absence.
      country: z.string().optional(),
      // The /writing entry that pairs with this film.
      essaySlug: z.string(),
      poster: image(),
      posterAlt: z.string(),
      contactSheet: image().optional(),
      contactSheetAlt: z.string().optional(),
      // Lower sits higher on /film. Hand-ordered, not by date, so the strongest
      // work can lead.
      order: z.number(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { essays, poems, studio, film };
