// Article metadata ships in the bundle; article bodies are loaded one at a time.
//
// - Browser: bodies are fetched on demand as separate chunks (see loadArticle). main.jsx loads the
//   current page's body before hydrating so the first client render matches the prerendered HTML.
// - Prerender (entry-server.jsx): every body is registered up front with registerArticles, so
//   renderToString can read them synchronously.
import index from './blogs-index.json';

export const articleIndex = index;

const loaders = import.meta.glob('./articles-built/*.json', { import: 'default' });
const cache = new Map();

export function registerArticles(map) {
    for (const article of Object.values(map)) cache.set(article.slug, article);
}

export function getArticleMeta(slug) {
    return articleIndex.find((a) => a.slug === slug);
}

export function getArticle(slug) {
    return cache.get(slug);
}

export async function loadArticle(slug) {
    if (cache.has(slug)) return cache.get(slug);
    const load = loaders[`./articles-built/${slug}.json`];
    if (!load) return null;
    const article = await load();
    cache.set(slug, article);
    return article;
}

// Parts of a series (MCQ sets or chapters): the parent first, then its children in order.
export function getSeries(slug) {
    const meta = getArticleMeta(slug);
    if (!meta) return null;
    const parentSlug = meta.parent || meta.slug;
    const parts = articleIndex
        .filter((a) => a.slug === parentSlug || a.parent === parentSlug)
        .sort((a, b) => (a.partOrder || 1) - (b.partOrder || 1));
    if (parts.length < 2) return null;
    const parent = parts.find((p) => p.slug === parentSlug);
    return { parent, parts, kind: parent.partsKind };
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// ISO date -> "26 November 2026". Done by hand so server and browser always agree.
export function formatDate(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return `${d} ${MONTHS[m - 1]} ${y}`;
}
