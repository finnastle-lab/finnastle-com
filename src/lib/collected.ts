// What the collected objects in the margins are.
//
// The marginalia carried a group tag and nothing else: CAMPAIGNS, WORDS + FORM.
// The tag says which drawer a piece came out of, not what the piece is. This
// names the object, and links it to its entry in the archive where the two are
// the same piece.
//
// What is NOT here, deliberately: year created, year collected, origin and the
// circumstances of finding it. Nothing in the repository records any of them,
// and a date invented to fill a field is worse than an empty field. The slots
// exist in the catalogue's own `record` (see docs/cutout-record-fields.md) and
// are Finn's to fill.
//
// `object` is a description of the artwork, taken from its alt text and, where
// the piece is in the public catalogue, from the name the catalogue already
// gives it. `catalogueId` is set only where the home asset and the catalogue
// family share an id, which is how this repository asserts that two files are
// the same piece.
import type { CutoutName } from '../components/home/cutout-images';

export type CollectedRecord = {
  /** What it depicts, in the archive's own words where it has them. */
  object: string;
  /** Family id in public/icons/index.json, where this is that same piece. */
  catalogueId?: string;
  /** The artwork spells its own name. A caption reading INTERMISSION under a
      picture of the word INTERMISSION is a label on a label, so the margin
      note shows the tag alone and the name stays here for everything else. */
  selfNaming?: boolean;
};

export const COLLECTED: Partial<Record<CutoutName, CollectedRecord>> = {
  'billboard-spokane': { object: 'Damaged Spokane billboard', catalogueId: 'billboard-spokane' },
  'super-starliner': { object: 'Super Starliner', catalogueId: 'super-starliner', selfNaming: true },
  'union-lettering': { object: 'UNION', catalogueId: 'union-lettering', selfNaming: true },
  'ned-kelly': { object: 'Ned Kelly ink collage', catalogueId: 'ned-kelly' },
  hopelessness: { object: 'HOPE / LESS / NESS', catalogueId: 'hopelessness', selfNaming: true },
  timelessness: { object: 'TIME / LESS / NESS', catalogueId: 'timelessness', selfNaming: true },
  // In the Studio File and the homepage margins, not in the public catalogue.
  // No catalogueId: a piece with a similar subject under a different id is a
  // resemblance, not a match, and this file does not guess at identity.
  'baseball-advertising': { object: 'Night stadium hoardings' },
  'vegas-print-ad': { object: 'Free Las Vegas Vacation advertisement' },
  'sun-newsprint': { object: 'Sun drawn on newsprint' },
  'falcon-drawing': { object: 'Falcon, sun and cloud' },
  'greyhound-drawing': { object: 'Running greyhound' },
  'landscape-drawing': { object: 'Mesa under a long cloud' },
  'converse-collage': { object: 'Converse over a drawn skyline' },
  'lucky-cat': { object: 'Maneki-neko' },
  'intermission-lettering': { object: 'INTERMISSION', selfNaming: true },
};

/** Where a piece's archive entry lives, when it has one. */
export const archiveHref = (record?: CollectedRecord) =>
  record?.catalogueId ? `/tools/collage-cutouts#${record.catalogueId}` : undefined;
