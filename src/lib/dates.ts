// One place the site formats a date. The same two-line helper was declared in
// src/pages/writing/index.astro and src/pages/writing/[...slug].astro, and a
// third shape in FeaturedWriting, so an index and the article it pointed at
// could disagree about the same essay.
//
// Long form on an essay and its index row, bare year anywhere a date is
// provenance rather than news (a featured list, a film, an exhibition).
const LONG = new Intl.DateTimeFormat('en-AU', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

export const formatDate = (d: Date) => LONG.format(d);
export const formatYear = (d: Date) => String(d.getFullYear());

// `datetime` wants the date, not the millisecond the build ran a Date through
// toISOString. YYYY-MM-DD is a valid HTML date string on its own.
export const machineDate = (d: Date) => d.toISOString().slice(0, 10);
