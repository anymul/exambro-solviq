// scripts/prerender.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';
import { build } from 'vite';
import { COACHONE_POSTS } from '../src/data/coachoneBlog.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const ssrDir = path.resolve(rootDir, 'dist-ssr');
const blogsPath = path.resolve(rootDir, 'src/data/blogs-index.json');

const blogs = JSON.parse(fs.readFileSync(blogsPath, 'utf8'));

// 1. All routes to prerender. Aliases (/blogs, /study-material, /blogs/:slug) are not prerendered:
// nginx redirects them (deploy/nginx-seo.conf) and the app redirects them client-side.
const staticRoutes = [
  '/',
  '/prepone',
  '/coachone',
  '/about',
  '/blog',
  '/test-management',
  '/student-analytics',
  '/ai-evaluation',
  '/institute-operations',
  '/book-demo',
  '/prepone/mock-tests',
  '/prepone/pyqs',
  '/prepone/ai-evaluation-students',
  '/prepone/revision-notes',
  '/workshops',
  '/workshops/register',
  '/bihar-board/class-12',
  '/bihar-board/class-10',
  '/tools/board-percentage-calculator',
  '/contact',
  '/exams/cbse-class-12-date-sheet-2027',
  '/exams/bihar-board-class-12-exam-2027',
  '/tools/theory-marks-needed-calculator',
  '/tools/board-revision-planner',
  '/coachone/schools',
  '/coachone/schools/pricing',
  '/coachone/pricing',
  '/coachone/coaching-institute-management-software',
  '/coachone/vs-excel-and-whatsapp',
  '/team',
  '/coachone/blog',
  ...COACHONE_POSTS.map(post => `/coachone/blog/${post.slug}`),
  '/editorial-policy',
  '/terms-of-service',
  '/privacy-policy'
];

// Pages that should not appear in the sitemap.
const noindexRoutes = new Set(['/workshops/register']);

const blogRoutes = blogs.map(b => `/study-material/${b.slug}`);

const allRoutes = [...new Set([...staticRoutes, ...blogRoutes])];

// Sitemap lastmod: the article's own date, or the last git commit that touched the page's source.
const routeSources = {
  '/': ['src/App.jsx'],
  '/prepone': ['src/PrepOne.jsx'],
  '/coachone': ['src/CoachOne.jsx'],
  '/about': ['src/pages/About.jsx'],
  '/test-management': ['src/pages/TestManagement.jsx'],
  '/student-analytics': ['src/pages/StudentAnalytics.jsx'],
  '/ai-evaluation': ['src/pages/AIEvaluationWorkflow.jsx'],
  '/institute-operations': ['src/pages/InstituteOperations.jsx'],
  '/book-demo': ['src/pages/BookDemo.jsx'],
  '/prepone/mock-tests': ['src/pages/MockTest.jsx'],
  '/prepone/pyqs': ['src/pages/pyq.jsx'],
  '/prepone/ai-evaluation-students': ['src/pages/AutoScoreAI.jsx'],
  '/prepone/revision-notes': ['src/pages/Revision.jsx'],
  '/workshops': ['src/pages/Workshops.jsx', 'src/data/workshops.js'],
  '/bihar-board/class-12': ['src/pages/StudyHub.jsx'],
  '/bihar-board/class-10': ['src/pages/StudyHub.jsx'],
  '/tools/board-percentage-calculator': ['src/pages/PercentageCalculator.jsx'],
  '/contact': ['src/pages/Contact.jsx'],
  '/exams/cbse-class-12-date-sheet-2027': ['src/pages/ExamDates.jsx', 'src/data/examDates.js'],
  '/exams/bihar-board-class-12-exam-2027': ['src/pages/ExamDates.jsx', 'src/data/examDates.js'],
  '/tools/theory-marks-needed-calculator': ['src/pages/TheoryMarksCalculator.jsx'],
  '/tools/board-revision-planner': ['src/pages/RevisionPlanner.jsx'],
  '/coachone/schools': ['src/pages/CoachOneSchools.jsx'],
  '/coachone/schools/pricing': ['src/pages/CoachOneSchoolsPricing.jsx', 'src/data/schoolPricing.js'],
  '/coachone/pricing': ['src/pages/CoachOneGuide.jsx', 'src/data/coachonePricing.js'],
  '/coachone/coaching-institute-management-software': ['src/pages/CoachOneGuide.jsx'],
  '/coachone/vs-excel-and-whatsapp': ['src/pages/CoachOneGuide.jsx'],
  '/coachone/blog': ['src/data/coachoneBlog.js'],
  ...Object.fromEntries(COACHONE_POSTS.map(post => [`/coachone/blog/${post.slug}`, ['src/data/coachoneBlog.js']])),
  '/team': ['src/pages/Trust.jsx'],
  '/editorial-policy': ['src/pages/Trust.jsx'],
  '/terms-of-service': ['src/pages/Terms.jsx'],
  '/privacy-policy': ['src/pages/Privacy.jsx']
};

function gitDate(files) {
  try {
    const out = execSync(`git log -1 --format=%cs -- ${files.join(' ')}`, { cwd: rootDir, encoding: 'utf8' }).trim();
    return out || null;
  } catch {
    return null;
  }
}

const latestArticleDate = blogs.map(b => b.dateModified).sort().pop();

function lastmodFor(route) {
  if (route === '/blog') return latestArticleDate;
  const sources = routeSources[route];
  return (sources && gitDate(sources)) || new Date().toISOString().split('T')[0];
}

const sitemapEntries = [
  ...staticRoutes
    .filter(r => !noindexRoutes.has(r))
    .map(r => ({ url: `https://enevorlabs.com${r === '/' ? '/' : r}`, lastmod: lastmodFor(r) })),
  ...blogs.map(b => ({ url: `https://enevorlabs.com/study-material/${b.slug}`, lastmod: b.dateModified }))
];

// React 19 renders <title>, <meta>, <link> and JSON-LD <script> tags at the very start of the rendered markup,
// and react-helmet-async leaves its context empty. Left in place they end up inside <div id="root"> in <body>,
// where Google ignores a canonical or robots tag. Move that leading run into <head>. On hydration React 19
// finds the tags already in <head> and reuses them.
const HOISTED_RUN = /^(?:\s*(?:<link\b[^>]*>|<meta\b[^>]*>|<title\b[^>]*>[\s\S]*?<\/title>|<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>))*/;
function splitHoisted(appHtml) {
  const hoisted = appHtml.match(HOISTED_RUN)[0];
  return { hoisted, body: appHtml.slice(hoisted.length) };
}

async function prerender() {
  console.log('🚀 Starting Static Site Prerendering (SSG)...');

  // Step A: Build SSR bundle
  console.log('📦 Building SSR entry...');
  await build({
    ssr: {
      noExternal: ['react-helmet-async', 'lucide-react', 'react-router-dom', '@emailjs/browser']
    },
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: 'dist-ssr',
      rollupOptions: {
        output: {
          format: 'esm'
        }
      }
    }
  });

  const ssrEntryPath = path.resolve(ssrDir, 'entry-server.js');
  const { render } = await import(ssrEntryPath);

  // Read base template
  const templatePath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Please run vite build first.');
  }
  const rawTemplate = fs.readFileSync(templatePath, 'utf8');

  // Clean raw template of static title, description, og, twitter, and canonicals
  const cleanTemplate = rawTemplate
    .replace(/<title>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta\s+name=["'](title|description|keywords|author|robots|googlebot)["'][^>]*\/?>\s*/gi, '')
    .replace(/<meta\s+property=["'](og:[^"']+|twitter:[^"']+)["'][^>]*\/?>\s*/gi, '')
    .replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*\/?>\s*/gi, '')
    .replace(/<link\s+rel=["']canonical["'][^>]*\/?>\s*/gi, '');

  const katexCss = fs.readdirSync(path.resolve(distDir, 'assets')).find(f => /^ArticlePage-.*\.css$/.test(f));

  console.log(`⚡ Prerendering ${allRoutes.length} static and dynamic routes...`);

  const failed = [];
  for (const url of allRoutes) {
    try {
      const { appHtml: renderedHtml, helmet } = render(url);
      const { hoisted, body: appHtml } = splitHoisted(renderedHtml);

      let headTags = hoisted + '\n';
      if (helmet) {
        if (helmet.title) headTags += helmet.title.toString() + '\n';
        if (helmet.meta) headTags += helmet.meta.toString() + '\n';
        if (helmet.link) headTags += helmet.link.toString() + '\n';
        if (helmet.script) headTags += helmet.script.toString() + '\n';
      }

      // Inject rendered app HTML into root div
      let html = cleanTemplate.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

      // Article pages are full of KaTeX markup; link its stylesheet so the maths is styled before any JS runs.
      if (url.startsWith('/study-material/') && katexCss) {
        headTags += `<link rel="stylesheet" href="/assets/${katexCss}">\n`;
      }

      // Inject head tags right before </head>
      html = html.replace('</head>', `${headTags}\n</head>`);

      // Inject HTML attributes if any
      if (helmet && helmet.htmlAttributes) {
        const htmlAttrs = helmet.htmlAttributes.toString();
        if (htmlAttrs) {
          html = html.replace('<html', `<html ${htmlAttrs}`);
        }
      }

      // Determine output filepath
      const routePath = url === '/' ? 'index.html' : `${url.replace(/^\//, '')}/index.html`;
      const filePath = path.resolve(distDir, routePath);
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.writeFileSync(filePath, html, 'utf8');
      console.log(`  ✓ Generated: ${url} -> ${path.relative(distDir, filePath)}`);
    } catch (err) {
      console.error(`  ✗ Error rendering ${url}:`, err);
      failed.push(url);
    }
  }
  if (failed.length) throw new Error(`Prerender failed for ${failed.length} route(s): ${failed.join(', ')}`);

  // Step B: 404 page (served by nginx for unknown URLs with a real 404 status)
  {
    const { appHtml: renderedHtml, helmet } = render('/__not-found__');
    const { hoisted, body: appHtml } = splitHoisted(renderedHtml);
    let headTags = hoisted + '\n';
    if (helmet) {
      headTags += [helmet.title, helmet.meta, helmet.link].filter(Boolean).map(x => x.toString()).join('\n');
    }
    const html = cleanTemplate
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
      .replace('</head>', `${headTags}\n</head>`);
    fs.writeFileSync(path.resolve(distDir, '404.html'), html, 'utf8');
    console.log('  ✓ Generated: 404.html');
  }

  // Step C: Generate sitemap.xml (dist only; lastmod comes from article dates and git history)
  console.log('🗺️  Generating sitemap.xml...');
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map(r => `  <url>
    <loc>${r.url}</loc>
    <lastmod>${r.lastmod}</lastmod>
  </url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log(`  ✓ Written dist/sitemap.xml (${sitemapEntries.length} URLs)`);

  // Step D: Clean up SSR build dir
  if (fs.existsSync(ssrDir)) {
    fs.rmSync(ssrDir, { recursive: true, force: true });
    console.log('🧹 Cleaned up temporary SSR build directory.');
  }

  console.log('🎉 Prerender complete! All pages now serve static, SEO-indexed, AI-readable HTML before JS hydration.');
}

prerender().catch(err => {
  console.error('Fatal Prerender Error:', err);
  process.exit(1);
});
