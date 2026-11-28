// scripts/build-article-index.js
// Builds src/data/blogs-index.json (article metadata only) from src/data/articles/*.json.
// The index is small and ships in the main bundle; each article body is loaded on demand.
// Runs automatically before `npm run dev` and `npm run build`.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const articlesDir = path.resolve(__dirname, '../src/data/articles');
const indexPath = path.resolve(__dirname, '../src/data/blogs-index.json');

const files = fs.readdirSync(articlesDir).filter((f) => f.endsWith('.json'));
const entries = files.map((f) => {
  const meta = JSON.parse(fs.readFileSync(path.join(articlesDir, f), 'utf8'));
  delete meta.content;
  if (`${meta.slug}.json` !== f) throw new Error(`${f} does not match its slug "${meta.slug}"`);
  return meta;
});

// Parents keep their authored order; parts follow their parent in part order.
const baseId = (e) => parseInt(String(e.id).split('-')[0], 10);
entries.sort((a, b) => baseId(a) - baseId(b) || (a.partOrder || 1) - (b.partOrder || 1));

fs.writeFileSync(indexPath, JSON.stringify(entries, null, 2) + '\n', 'utf8');
console.log(`Article index: ${entries.length} entries -> src/data/blogs-index.json`);
