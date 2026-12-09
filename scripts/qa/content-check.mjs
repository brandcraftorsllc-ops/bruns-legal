// Usage: node scripts/qa/content-check.mjs
// Checks every content page: word count (>= 450), title (< 60) and description (< 160)
// length and uniqueness, banned words, section sizes, related links, and sentences
// repeated across pages (no copy-pasted paragraphs or FAQ answers).
import { contentPages, linkFor, placeholderPages } from '../../src/content/registry.js';
import { BANNED_WORDS } from '../../src/content/schema.js';

const problems = [];
const bad = (p, msg) => problems.push(`${p.path}: ${msg}`);

function strings(v, out = []) {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => strings(x, out));
  return out;
}
const TEXT_KEYS = ['h1', 'sub', 'introTitle', 'intro', 'handles', 'helps', 'steps', 'local', 'faq', 'groups', 'why', 'focus', 'landmarks', 'landmarksTitle', 'areas', 'after', 'ready', 'responseNote', 'afterTitle', 'readyTitle'];
const textOf = (p) => strings(TEXT_KEYS.map((k) => (k === 'groups' ? p.groups?.map((g) => [g.title, g.intro]) : k === 'areas' ? p.areas?.map((a) => a.text) : p[k])));

// Rendered words also include the cards of linked pages (hub grids, related).
function words(p) {
  const own = textOf(p).join(' ');
  const linked = [
    ...(p.related || []),
    ...(p.groups || []).flatMap((g) => g.slugs),
    ...(p.focus?.slugs || []),
  ].map((s) => `${linkFor(s).name} ${linkFor(s).card || ''}`).join(' ');
  return (own + ' ' + linked).split(/\s+/).filter(Boolean).length;
}

const titles = new Map();
const descs = new Map();
const sentences = new Map();
for (const p of contentPages) {
  const n = words(p);
  // Overview and contact pages render cards and the form as well; their word count is measured by crawl.mjs.
  if (n < 450 && !['practice-overview', 'areas-overview', 'contact'].includes(p.kind)) bad(p, `only ${n} words`);
  if (p.title.length >= 60) bad(p, `title ${p.title.length} chars: ${p.title}`);
  if (p.description.length >= 160) bad(p, `description ${p.description.length} chars`);
  if (!/James Burns/.test(p.title)) bad(p, 'title lacks "James Burns"');
  if (titles.has(p.title)) bad(p, `duplicate title with ${titles.get(p.title)}`);
  if (descs.has(p.description)) bad(p, `duplicate description with ${descs.get(p.description)}`);
  titles.set(p.title, p.path);
  descs.set(p.description, p.path);
  for (const s of [p.title, p.description, p.card || '', ...textOf(p)]) {
    const m = s.match(BANNED_WORDS);
    if (m) bad(p, `banned word "${m[0]}" in: ${s.slice(0, 80)}`);
  }
  if (p.kind === 'service') {
    const [h, he, st, f, r] = [p.handles, p.helps, p.steps, p.faq, p.related].map((a) => a?.length || 0);
    if (h < 4 || h > 8) bad(p, `${h} handles`);
    if (he < 3 || he > 4) bad(p, `${he} helps`);
    if (st < 4 || st > 5) bad(p, `${st} steps`);
    if (f < 4 || f > 6) bad(p, `${f} faq`);
    if (r < 3 || r > 4) bad(p, `${r} related`);
    if (p.intro.length !== 2) bad(p, 'intro must be two paragraphs');
  }
  if (p.faq && (p.faq.length < 4 || p.faq.length > 6)) bad(p, `${p.faq.length} faq`);
  for (const s of [...(p.related || []), ...(p.focus?.slugs || [])]) {
    try { linkFor(s); } catch (e) { bad(p, e.message); }
  }
  // sentence-level duplicate detection (8+ words)
  for (const block of textOf(p)) {
    for (const s of block.split(/(?<=[.!?])\s+/)) {
      const key = s.toLowerCase().replace(/[^a-z ]/g, '').trim();
      if (key.split(' ').length < 8) continue;
      const prev = sentences.get(key);
      if (prev && prev !== p.path) bad(p, `sentence also on ${prev}: "${s.slice(0, 90)}"`);
      else sentences.set(key, p.path);
    }
  }
}
console.log(`${contentPages.length} content pages, ${placeholderPages.length} placeholders remaining`);
const wc = contentPages.map((p) => words(p));
console.log(`words per page: min ${Math.min(...wc)}, max ${Math.max(...wc)}`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):\n` + problems.join('\n'));
  process.exitCode = 1;
} else console.log('content check passed');
