// scripts/build-articles.js
// Source of truth: src/data/articles/<slug>.json (metadata + raw body, edited by hand).
// Builds two things from it, before `npm run dev` and `npm run build`:
//   1. src/data/blogs-index.json  - metadata only (small, ships in the main bundle, committed).
//      dateModified comes from the article file's last git commit, so "Last updated" is real.
//      `related` links MCQ sets and chapter pages that cover the same chapter.
//   2. src/data/articles-built/<slug>.json - the same articles with the maths already rendered
//      to KaTeX HTML (gitignored), so neither the prerender nor the browser needs KaTeX at runtime.
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import katex from 'katex';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const articlesDir = path.join(rootDir, 'src/data/articles');
const builtDir = path.join(rootDir, 'src/data/articles-built');
const indexPath = path.join(rootDir, 'src/data/blogs-index.json');

function gitDate(file) {
  try {
    return execSync(`git log -1 --format=%cs -- "${file}"`, { cwd: rootDir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() || null;
  } catch {
    return null;
  }
}

const cleanLatex = (eq) => eq.trim()
  .replace(/&amp;/g, '&').replace(/&#039;/g, "'").replace(/&apos;/g, "'").replace(/&quot;/g, '"')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/\\ओमेगा/g, '\\omega').replace(/\\गामा/g, '\\gamma').replace(/\\लॉग/g, '\\log')
  .replace(/\\गुना/g, '\\times').replace(/\\कप/g, '\\cup');

const tex = (eq, displayMode) => katex.renderToString(cleanLatex(eq), { displayMode, throwOnError: false, strict: 'ignore' });

function renderMath(raw) {
  let res = raw
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, eq) => tex(eq, true))
    .replace(/\\\[([\s\S]+?)\\\]/g, (_, eq) => tex(eq, true));
  res = res
    .replace(/\\\(([\s\S]+?)\\\)/g, (_, eq) => tex(eq, false))
    .replace(/\$([^$\n]+?)\$/g, (_, eq) => tex(eq, false));
  return res.replace(/&#039;/g, "'");
}

const files = fs.readdirSync(articlesDir).filter((f) => f.endsWith('.json'));
const articles = files.map((f) => {
  const article = JSON.parse(fs.readFileSync(path.join(articlesDir, f), 'utf8'));
  if (`${article.slug}.json` !== f) throw new Error(`${f} does not match its slug "${article.slug}"`);
  article.dateModified = gitDate(`src/data/articles/${f}`) || article.dateModified;
  return article;
});

// --- related links between MCQ sets and chapter pages -----------------------------------------
const norm = (s) => s.toLowerCase().replace(/\s+/g, ' ').replace(/[^a-z0-9 ]/g, '').trim();
const topicsOf = (a) => {
  const counts = new Map();
  for (const m of a.content.matchAll(/Q\d+ • [^<]*?<\/span>\s*<span[^>]*>\s*([^<]+?)\s*<\/span>/g)) {
    counts.set(norm(m[1]), (counts.get(norm(m[1])) || 0) + 1);
  }
  return counts;
};
const chapters = articles.filter((a) => a.parent && a.partsKind === 'chapter');
const mcqSets = articles.filter((a) => a.partsKind === 'mcq');
const chapterKey = (a) => norm(a.partLabel);
const subjectOf = (a) => (a.slug.match(/physics|chemistry|maths|biology/) || [])[0];

const related = new Map();
const add = (slug, rel) => related.set(slug, [...new Set([...(related.get(slug) || []), rel])]);
for (const set of mcqSets) {
  const topics = [...topicsOf(set).entries()].sort((a, b) => b[1] - a[1]);
  for (const [topic] of topics) {
    const chapter = chapters.find((c) => subjectOf(c) === subjectOf(set) && (chapterKey(c) === topic || topic.startsWith(chapterKey(c)) || chapterKey(c).startsWith(topic)));
    if (!chapter) continue;
    add(set.slug, chapter.slug);
    add(chapter.slug, set.slug);
  }
}

// --- write -------------------------------------------------------------------------------------
fs.rmSync(builtDir, { recursive: true, force: true });
fs.mkdirSync(builtDir, { recursive: true });
for (const a of articles) {
  fs.writeFileSync(path.join(builtDir, `${a.slug}.json`), JSON.stringify({ ...a, content: renderMath(a.content) }), 'utf8');
}

// Parents keep their authored order; parts follow their parent in part order.
const baseId = (e) => parseInt(String(e.id).split('-')[0], 10);
const entries = articles
  .map(({ content, ...meta }) => (related.has(meta.slug) ? { ...meta, related: related.get(meta.slug).slice(0, 4) } : meta)) // eslint-disable-line no-unused-vars
  .sort((a, b) => baseId(a) - baseId(b) || (a.partOrder || 1) - (b.partOrder || 1));
fs.writeFileSync(indexPath, JSON.stringify(entries, null, 2) + '\n', 'utf8');
console.log(`Articles: ${entries.length} built, ${[...related.keys()].length} cross-linked -> src/data/blogs-index.json, src/data/articles-built/`);
