import { useMemo, useEffect, useState } from 'react';
import { useParams, useLocation, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, ArrowRight, ShieldAlert } from 'lucide-react';
import katex from 'katex';
import Navbar from '../componenets/Navbar';
import Footer from '../componenets/Footer';
import SEO from '../componenets/SEO';
import { buildArticleSchema, buildBreadcrumbSchema, buildFaqSchema } from '../componenets/Schema';
import { CtaBand, Hl } from '../componenets/prepone/ui';
import { CARD_BG } from '../componenets/prepone/tokens';

import { articleIndex, getArticleMeta, getArticle, loadArticle, getSeries, formatDate } from '../data/articles';

// The display face has no em dash glyph, so headings show a colon instead.
const displayTitle = (title) => title.replace(/\s*—\s*/g, ': ');

const PARTS_MARK = '<!--PARTS-->';

// Questions and answers from the visible FAQ block, for FAQPage structured data.
function extractFaqs(html) {
    const start = html.indexOf('Frequently Asked Questions');
    if (start < 0) return [];
    const text = (s) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const faqs = [];
    const re = /<summary[^>]*>([\s\S]*?)<\/summary>\s*<p[^>]*>([\s\S]*?)<\/p>/g;
    let m;
    while ((m = re.exec(html.slice(start)))) faqs.push({ q: text(m[1]), a: text(m[2]) });
    return faqs;
}

function SeriesNav({ series, current }) {
    const isMcq = series.kind === 'mcq';
    const parts = isMcq ? series.parts : series.parts.filter((p) => p.slug !== series.parent.slug);
    return (
        <nav aria-label={isMcq ? 'Question sets' : 'Chapters'} className="my-8">
            <h2 className="font-display text-xl font-bold text-ink">{isMcq ? 'Jump to a question set' : 'Choose a chapter'}</h2>
            <ul className="mt-4 flex flex-wrap gap-2.5">
                {parts.map((p) => (
                    <li key={p.slug}>
                        <Link
                            to={`/study-material/${p.slug}`}
                            aria-current={p.slug === current ? 'page' : undefined}
                            className={`sticker-sm block px-3.5 py-1.5 text-xs font-extrabold text-ink ${p.slug === current ? 'bg-sun' : 'bg-white'}`}
                        >
                            {p.partLabel}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

function SeriesPager({ series, current }) {
    const isMcq = series.kind === 'mcq';
    const parts = isMcq ? series.parts : series.parts.filter((p) => p.slug !== series.parent.slug);
    const i = parts.findIndex((p) => p.slug === current);
    const prev = i > 0 ? parts[i - 1] : null;
    const next = i >= 0 && i < parts.length - 1 ? parts[i + 1] : null;
    const showHub = !isMcq || current !== series.parent.slug;
    return (
        <div className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-ink/25 pt-8">
            {prev ? (
                <Link to={`/study-material/${prev.slug}`} className="sticker-sm flex items-center bg-white px-4 py-2 text-sm font-extrabold text-ink">
                    <ArrowLeft className="mr-1.5 h-4 w-4" /> {prev.partLabel}
                </Link>
            ) : <span />}
            {showHub && (
                <Link to={`/study-material/${series.parent.slug}`} className="text-sm font-extrabold text-ink underline decoration-sun decoration-2 underline-offset-4">
                    {isMcq ? 'Full question bank' : 'All chapters'}
                </Link>
            )}
            {next ? (
                <Link to={`/study-material/${next.slug}`} className="sticker-sm flex items-center bg-sun px-4 py-2 text-sm font-extrabold text-ink">
                    {next.partLabel} <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
            ) : <span />}
        </div>
    );
}

export default function DynamicArticlePage() {
    const { slug } = useParams();
    const { pathname } = useLocation();
    const [securityWarning, setSecurityWarning] = useState(false);
    const [, setLoaded] = useState(0);

    const meta = getArticleMeta(slug);
    const article = getArticle(slug);

    // On a client-side navigation the body is not in memory yet; main.jsx pre-loads it for direct visits.
    useEffect(() => {
        if (meta && !getArticle(slug)) loadArticle(slug).then(() => setLoaded((n) => n + 1));
    }, [slug, meta]);

    // Enforce Anti-Copy, Anti-Right Click, and DevTools/Shortcut Protection
    useEffect(() => {
        const triggerWarning = () => {
            setSecurityWarning(true);
            setTimeout(() => setSecurityWarning(false), 2500);
        };

        const handleContextMenu = (e) => {
            e.preventDefault();
            triggerWarning();
            return false;
        };

        const handleCopy = (e) => {
            e.preventDefault();
            triggerWarning();
            if (e.clipboardData) {
                e.clipboardData.setData('text/plain', 'Content protected by Enevor Labs PrepOne. Copying is disabled.');
            }
            return false;
        };

        const handleCut = (e) => {
            e.preventDefault();
            triggerWarning();
            return false;
        };

        const handleKeyDown = (e) => {
            // Block Ctrl+C, Ctrl+A, Ctrl+U (view source), Ctrl+S (save page), Ctrl+P (optional bypass), F12, Ctrl+Shift+I
            const isCtrlOrCmd = e.ctrlKey || e.metaKey;
            if (
                (isCtrlOrCmd && ['c', 'a', 'u', 's'].includes(e.key.toLowerCase())) ||
                e.key === 'F12' ||
                (isCtrlOrCmd && e.shiftKey && ['i', 'j', 'c'].includes(e.key.toLowerCase()))
            ) {
                e.preventDefault();
                triggerWarning();
                return false;
            }
        };

        document.addEventListener('contextmenu', handleContextMenu);
        document.addEventListener('copy', handleCopy);
        document.addEventListener('cut', handleCut);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('contextmenu', handleContextMenu);
            document.removeEventListener('copy', handleCopy);
            document.removeEventListener('cut', handleCut);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const processedContent = useMemo(() => {
        const rawContent = article?.content || '';
        if (!rawContent) return '';
        try {
            const cleanLatex = (eq) => {
                return eq.trim()
                    .replace(/&amp;/g, '&')
                    .replace(/&#039;/g, "'")
                    .replace(/&apos;/g, "'")
                    .replace(/&quot;/g, '"')
                    .replace(/&lt;/g, '<')
                    .replace(/&gt;/g, '>')
                    .replace(/\\ओमेगा/g, '\\omega')
                    .replace(/\\गामा/g, '\\gamma')
                    .replace(/\\लॉग/g, '\\log')
                    .replace(/\\गुना/g, '\\times')
                    .replace(/\\कप/g, '\\cup');
            };

            // 1. Display math: $$ ... $$ and \[ ... \]
            let res = rawContent.replace(/\$\$([\s\S]+?)\$\$/g, (_, eq) => {
                return katex.renderToString(cleanLatex(eq), { displayMode: true, throwOnError: false });
            }).replace(/\\\[([\s\S]+?)\\\]/g, (_, eq) => {
                return katex.renderToString(cleanLatex(eq), { displayMode: true, throwOnError: false });
            });

            // 2. Inline math: \( ... \) and $ ... $
            res = res.replace(/\\\(([\s\S]+?)\\\)/g, (_, eq) => {
                return katex.renderToString(cleanLatex(eq), { displayMode: false, throwOnError: false });
            }).replace(/\$([^$\n]+?)\$/g, (_, eq) => {
                return katex.renderToString(cleanLatex(eq), { displayMode: false, throwOnError: false });
            });

            // Clean any residual HTML numeric entities in surrounding text
            res = res.replace(/&#039;/g, "'");

            return res;
        } catch {
            return rawContent;
        }
    }, [article?.content]);

    // /blogs/:slug is an old alias of /study-material/:slug.
    if (pathname.startsWith('/blogs/')) {
        return <Navigate to={`/study-material/${slug}`} replace />;
    }

    if (!meta) {
        return (
            <div className="min-h-screen bg-wash font-body">
                <SEO title="Guide not found | Enevor Labs" description="This study guide does not exist." canonicalUrl={null} robots="noindex, follow" />
                <Navbar />
                <main className="graph-paper flex min-h-screen flex-col items-center justify-center bg-brand px-4 text-center text-white">
                    <h1 className="font-display text-4xl font-bold sm:text-5xl">Guide not found</h1>
                    <p className="mb-8 mt-4 text-white/85">The study material you are looking for does not exist.</p>
                    <Link to="/blog" className="sticker bg-sun px-7 py-3.5 font-extrabold text-ink">Back to the study hub</Link>
                </main>
            </div>
        );
    }

    const articleUrl = `https://enevorlabs.com/study-material/${meta.slug}`;
    // Brand suffix only while the whole title still fits in a search result.
    const metaTitle = meta.seoTitle.length + ' | PrepOne'.length <= 60 ? `${meta.seoTitle} | PrepOne` : meta.seoTitle;
    const series = getSeries(meta.slug);
    const rootSlug = meta.parent || meta.slug;

    const articleSchemas = [
        buildArticleSchema({
            title: meta.title,
            description: meta.seoDescription,
            url: articleUrl,
            datePublished: meta.datePublished,
            dateModified: meta.dateModified,
            authorName: meta.author,
            category: meta.category
        }),
        buildBreadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Study Hub', url: '/blog' },
            ...(meta.parent
                ? [{ name: getArticleMeta(meta.parent).title, url: `/study-material/${meta.parent}` }]
                : []),
            { name: meta.title, url: `/study-material/${meta.slug}` }
        ])
    ];
    const faqs = article ? extractFaqs(article.content) : [];
    if (faqs.length) articleSchemas.push(buildFaqSchema(faqs));

    // Other guides, same category first. Parts of a series are reached from their parent guide.
    const relatedArticles = articleIndex
        .filter((b) => !b.parent && b.slug !== rootSlug)
        .sort((a, b) => Number(b.category === meta.category) - Number(a.category === meta.category))
        .slice(0, 3);

    const [contentBefore, contentAfter] = processedContent.split(PARTS_MARK);
    const hasParts = series && contentAfter !== undefined;

    return (
        <div className="min-h-screen bg-wash font-body selection:bg-sun selection:text-ink">
            <SEO
                title={metaTitle}
                description={meta.seoDescription}
                canonicalUrl={articleUrl}
                ogType="article"
                author={meta.author}
                schema={articleSchemas}
            />
            <Navbar />

            {/* Content Protection Warning Toast */}
            {securityWarning && (
                <div role="alert" className="sticker fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-3 bg-coral px-4 py-3 text-ink">
                    <ShieldAlert className="h-5 w-5 shrink-0" />
                    <div className="text-xs">
                        <div className="font-extrabold">Content protected</div>
                        <div className="font-medium">Copying and right-click are disabled to protect this study material.</div>
                    </div>
                </div>
            )}

            <main>
                <header className="graph-paper bg-brand pb-12 pt-28 text-white lg:pb-16 lg:pt-36">
                    <div className="mx-auto max-w-4xl px-4 sm:px-6">
                        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center text-sm font-bold text-white/85">
                            <Link to="/blog" className="flex items-center underline decoration-sun decoration-2 underline-offset-4 hover:text-sun">
                                <ArrowLeft className="mr-1 h-4 w-4" /> Study hub
                            </Link>
                            <span className="mx-2 text-white/50">/</span>
                            {meta.parent ? (
                                <Link to={`/study-material/${meta.parent}`} className="underline decoration-sun decoration-2 underline-offset-4 hover:text-sun">
                                    {series?.parent.category}
                                </Link>
                            ) : (
                                <span>{meta.category}</span>
                            )}
                        </nav>
                        <h1 className="font-display lining-nums text-balance text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
                            {displayTitle(meta.title)}
                        </h1>
                        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-bold text-white/85">
                            <span className="sticker-sm -rotate-1 bg-white px-3 py-1 text-xs font-extrabold text-ink">{meta.author}</span>
                            <span className="flex items-center">
                                <Calendar className="mr-1.5 h-4 w-4" /> Last updated <time dateTime={meta.dateModified} className="ml-1">{formatDate(meta.dateModified)}</time>
                            </span>
                            <span className="flex items-center"><Clock className="mr-1.5 h-4 w-4" /> {meta.readTime}</span>
                        </div>
                    </div>
                </header>

                <div className="bg-white">
                <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
                    {!article ? (
                        <p className="mx-auto max-w-3xl text-lg text-ink/70" role="status">Loading the guide...</p>
                    ) : hasParts ? (
                        <div className="article-content protected-content mx-auto max-w-3xl select-none text-lg leading-relaxed text-ink/85">
                            <div dangerouslySetInnerHTML={{ __html: contentBefore }} />
                            <SeriesNav series={series} current={meta.slug} />
                            <div dangerouslySetInnerHTML={{ __html: contentAfter }} />
                        </div>
                    ) : (
                        <div
                            className="article-content protected-content mx-auto max-w-3xl select-none text-lg leading-relaxed text-ink/85"
                            dangerouslySetInnerHTML={{ __html: processedContent }}
                        />
                    )}

                    {article && series && <SeriesPager series={series} current={meta.slug} />}

                    {/* Related articles for the internal link graph */}
                    <div className="mx-auto mt-16 max-w-3xl border-t-2 border-dashed border-ink/25 pt-10">
                        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">More study guides</h2>
                        <div className="mt-6 grid gap-5 md:grid-cols-3">
                            {relatedArticles.map((rel, i) => (
                                <Link
                                    key={rel.id}
                                    to={`/study-material/${rel.slug}`}
                                    className={`sticker flex flex-col p-5 text-ink ${CARD_BG[i % CARD_BG.length]}`}
                                >
                                    <span className="sticker-sm mb-3 inline-block self-start bg-white px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide">{rel.category}</span>
                                    <h3 className="font-display line-clamp-3 text-base font-bold leading-snug">{displayTitle(rel.title)}</h3>
                                    <span className="mt-4 flex items-center text-sm font-extrabold">Read <ArrowRight className="ml-1 h-4 w-4" /></span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </article>
                </div>

                <CtaBand
                    placement="article"
                    title={<>Now <Hl>write</Hl> it and get it marked.</>}
                    body="Attempt a board question on paper, upload a photo, and PrepOne gives you step marks against the CBSE or Bihar Board scheme in about a minute."
                    points={['Free to download', 'CBSE and Bihar Board', 'Android']}
                />
            </main>

            <Footer />
        </div>
    );
}
