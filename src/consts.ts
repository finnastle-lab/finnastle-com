export const SITE = {
  title: 'Finn Astle',
  description: "What's irreducible in human making, and how you'd know.",
  url: 'https://finnastle.com',
  locale: 'en-AU',
} as const;

// The published contact address. Already in plain text on /studio and on the
// screening pages, so the footer link exposes nothing new.
export const CONTACT = {
  email: 'finnastle@gmail.com',
} as const;

// The one social account that gets linked from the writing. Handle sourced from
// the salvaged astlecreative.com contact block.
export const SOCIAL = {
  instagram: 'https://www.instagram.com/finnastle/',
  instagramHandle: '@finnastle',
} as const;

type NavLink = { href: string; label: string };
type NavItem = {
  label: string;
  href?: string;
  // Secondary destinations under a hero item. `kind` separates the rooms a
  // reader chooses between from the individual tools inside one of them, so
  // the mobile panel can rank them instead of listing them flat.
  items?: (NavLink & { kind?: 'section' | 'tool' })[];
};

// Four top-level items, two of which open. Art is making, Studio is the
// register that pays, Writing is the explaining register, Lab is building.
//
// Writing was inside Lab until 2026-12-14. It is a register of its own, not a
// tool, and it was two clicks from every page while the tools were one. It now
// takes a slot.
//
// Art opens because Film is a second route into the same room: the moving-image
// work was reachable only from a line of text on /work. Exhibitions keeps that
// in-page link rather than a third row, so the menu stays one screen.
//
// Studio stays a single link. A dropdown there means listing cases, and the
// cases are anchors on one page rather than routes, so the menu would fill
// with rows pointing at the same URL.
//
// `/fast-as` stays out until it has paying customers (per plan).
export const NAV: NavItem[] = [
  {
    label: 'Art',
    items: [
      { href: '/work', label: 'Art', kind: 'section' },
      { href: '/film', label: 'Film', kind: 'section' },
    ],
  },
  { label: 'Studio', href: '/studio' },
  { label: 'Writing', href: '/writing' },
  {
    // Lab is the label everywhere; /tools is still the slug. That slug move is
    // deferred, not cancelled, so treat /tools as a URL that moves once.
    label: 'Lab',
    items: [
      { href: '/tools', label: 'Lab', kind: 'section' },
      { href: '/tools/almanac', label: 'FA Almanac', kind: 'tool' },
      { href: '/tools/collage-cutouts', label: 'Collage cutouts', kind: 'tool' },
    ],
  },
];
