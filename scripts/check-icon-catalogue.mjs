import {readFileSync, existsSync, statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const c=JSON.parse(readFileSync('public/icons/index.json','utf8'));
const ids=new Set();
const flat=c.families.flatMap(f=>f.variants);
assert.equal(c.familyCount,c.families.length);
assert.equal(c.count,flat.length);
assert.equal(c.icons.length,flat.length);
assert.equal(new Set(c.families.map(f=>f.id)).size,c.familyCount);
for(const family of c.families){
 assert(family.variants.some(v=>v.id===family.defaultVariant),family.id);
 for(const v of family.variants){
  assert(!ids.has(v.id),`Duplicate ${v.id}`); ids.add(v.id);
  assert(v.file.startsWith('/icons/')&&!v.file.includes('..'),v.id);
  assert(existsSync('public'+v.file),`Missing ${v.file}`);
  assert.equal(statSync('public'+v.file).size,v.bytes);
  assert(v.width>1&&v.height>1&&v.alt&&v.label,v.id);
  assert(['light','dark','checker'].includes(v.background),v.id);
  assert(c.icons.some(i=>i.name===v.id&&i.url==='https://finnastle.com'+v.file&&i.familyId===family.id),v.id);
  if(v.source.kind==='figma'){
   assert.equal(createHash('sha256').update(readFileSync(v.source.master)).digest('hex'),v.source.masterSha256);
   assert(v.source.url.includes(v.source.nodeId.replace(':','-')),v.id);
  }
 }
}
console.log(`Validated ${c.familyCount} families, ${c.count} variants and all Figma master hashes.`);

// --- Optional `record` (schemaVersion 3) -------------------------------------
// The record is the collector's note on a piece: what it depicts, what family
// of symbol it belongs to, where it came from and where it has been used. Every
// field is optional, and an absent field means nothing is recorded — never
// "unknown, fill it in later with a guess". These assertions exist to keep that
// true: an unknown key, an empty string or a placeholder fails the build rather
// than reaching the page as invented provenance.
const RECORD_FIELDS = new Set([
 'object','motif','associations','origin','yearCreated','yearCollected','discovery','relatedWorks',
]);
const PLACEHOLDERS = new Set(['unknown','n/a','na','tbc','tbd','?','-','—','circa','various']);
const text = (v, where) => {
 assert.equal(typeof v, 'string', `${where} must be a string`);
 assert.equal(v, v.trim(), `${where} has stray whitespace`);
 assert(v.length > 0, `${where} is empty — omit the field instead`);
 assert(!PLACEHOLDERS.has(v.toLowerCase()), `${where} is a placeholder ("${v}") — omit the field instead`);
};
let records = 0, works = 0;
for (const family of c.families) {
 const r = family.record;
 if (r === undefined) continue;
 records++;
 assert(r && typeof r === 'object' && !Array.isArray(r), `${family.id}: record must be an object`);
 assert(Object.keys(r).length > 0, `${family.id}: empty record — omit it instead`);
 for (const key of Object.keys(r)) {
  assert(RECORD_FIELDS.has(key), `${family.id}: unknown record field "${key}"`);
 }
 for (const key of ['object','motif','origin','yearCreated','yearCollected','discovery']) {
  if (key in r) text(r[key], `${family.id}.record.${key}`);
 }
 if ('associations' in r) {
  assert(Array.isArray(r.associations) && r.associations.length > 0, `${family.id}: associations must be a non-empty array`);
  r.associations.forEach((a, i) => text(a, `${family.id}.record.associations[${i}]`));
 }
 if ('relatedWorks' in r) {
  assert(Array.isArray(r.relatedWorks) && r.relatedWorks.length > 0, `${family.id}: relatedWorks must be a non-empty array`);
  r.relatedWorks.forEach((w, i) => {
   works++;
   const at = `${family.id}.record.relatedWorks[${i}]`;
   for (const key of Object.keys(w)) assert(['where','detail','href'].includes(key), `${at}: unknown key "${key}"`);
   text(w.where, `${at}.where`);
   if ('detail' in w) text(w.detail, `${at}.detail`);
   // A related work points at a page of this site, so the link can be checked.
   if ('href' in w) assert(/^\//.test(w.href), `${at}.href must be a site-relative path`);
  });
 }
}
console.log(`Validated ${records} records and ${works} related-work references.`);
