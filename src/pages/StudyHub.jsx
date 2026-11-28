import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Navbar from '../componenets/Navbar';
import Footer from '../componenets/Footer';
import SEO from '../componenets/SEO';
import { buildBreadcrumbSchema, buildFaqSchema, SITE_URL } from '../componenets/Schema';
import { CtaBand, Hl } from '../componenets/prepone/ui';
import { CARD_BG } from '../componenets/prepone/tokens';
import { articleIndex, formatDate } from '../data/articles';

// The study guides for one Bihar Board class, grouped by subject, with every question set and chapter page linked.
// Content comes from the article index, so a new guide shows up here once its slug matches a group.

const HUBS = {
    12: {
        path: '/bihar-board/class-12',
        title: 'Bihar Board Class 12 Study Material',
        seoTitle: 'BSEB Class 12 Study Material: Notes, MCQs, VVI',
        seoDescription: 'Free BSEB Class 12 study material: notes, 300-question MCQ banks, chapter-wise subjective questions, VVI questions and derivations.',
        headline: <>Bihar Board <Hl>Class 12</Hl> study material</>,
        intro: 'Notes, objective question banks, chapter-wise subjective questions and VVI questions for BSEB Class 12 Science, built around the OMR section and the 2 and 5 mark answers. Everything here is free to read and print.',
        groups: [
            { name: 'Physics', test: (s) => s.includes('physics') && !s.includes('chemistry') },
            { name: 'Chemistry', test: (s) => s.includes('chemistry') && !s.includes('physics') },
            { name: 'Mathematics', test: (s) => s.includes('maths') },
            { name: 'Biology', test: (s) => s.includes('biology') },
            { name: 'Hindi and English', test: (s) => s.includes('hindi') || s.includes('english') },
            { name: 'Exam strategy and practicals', test: (s) => /vvi-important|sure-shot|previous-year|practical/.test(s) },
        ],
        scope: (a) => a.slug.includes('class-12') || a.slug.includes('bihar-board-class-12') || a.slug.includes('bseb-cbse-class-12'),
        faqs: [
            ['Is this Bihar Board Class 12 material free?', 'Yes. Every guide on this page is free to read, and each one has a print button if you want a PDF copy.'],
            ['Which subjects are covered?', 'Physics, Chemistry, Mathematics and Biology have notes or question banks, and Hindi and English have 100-mark VVI question banks. Practical viva questions and the most expected derivations are also included.'],
            ['How do I check my written answers?', 'Write the answer on paper, photograph it and upload it in the PrepOne app. PrepOne gives step marks against the board scheme in about a minute.'],
        ],
    },
    10: {
        path: '/bihar-board/class-10',
        title: 'Bihar Board Class 10 Study Material',
        seoTitle: 'Bihar Board Class 10 Study Material: VVI MCQs',
        seoDescription: 'Free BSEB Class 10 (Matric) study material: 200 VVI objective questions each for Science and Maths, with answers.',
        headline: <>Bihar Board <Hl>Class 10</Hl> study material</>,
        intro: 'VVI objective question banks for BSEB Class 10 (Matric) Science and Mathematics, with answers, so you can practise for the OMR paper. Free to read and print.',
        groups: [
            { name: 'Science (Vigyan)', test: (s) => s.includes('science') },
            { name: 'Mathematics', test: (s) => s.includes('maths') },
        ],
        scope: (a) => a.slug.includes('class-10'),
        faqs: [
            ['Is this Bihar Board Class 10 material free?', 'Yes. The question banks are free to read, and each has a print button if you want a PDF copy.'],
            ['Which Class 10 subjects are covered?', 'Science (physics, chemistry and biology) and Mathematics, with 200 VVI objective questions each and answers.'],
            ['Can PrepOne help with Class 10?', 'Yes. PrepOne covers Bihar Board Class 10 and 12 and CBSE Class 12, with chapter-wise practice and handwritten answer marking.'],
        ],
    },
};

export default function StudyHub({ level }) {
    const hub = HUBS[level];
    const guides = articleIndex.filter((a) => !a.parent && hub.scope(a));
    const groups = hub.groups
        .map((g) => ({ ...g, items: guides.filter((a) => g.test(a.slug)) }))
        .filter((g) => g.items.length > 0);
    const lastUpdated = guides.map((a) => a.dateModified).sort().pop();
    const url = `${SITE_URL}${hub.path}`;
    const faqs = hub.faqs.map(([q, a]) => ({ q, a }));

    return (
        <div className="min-h-screen bg-wash font-body selection:bg-sun selection:text-ink">
            <SEO
                title={`${hub.seoTitle} | PrepOne`}
                description={hub.seoDescription}
                canonicalUrl={url}
                schema={[
                    {
                        "@context": "https://schema.org",
                        "@type": "CollectionPage",
                        "@id": `${url}#collection`,
                        "url": url,
                        "name": hub.title,
                        "description": hub.seoDescription,
                        "dateModified": lastUpdated,
                        "mainEntity": {
                            "@type": "ItemList",
                            "itemListElement": guides.map((g, i) => ({
                                "@type": "ListItem",
                                "position": i + 1,
                                "url": `${SITE_URL}/study-material/${g.slug}`,
                                "name": g.title
                            }))
                        }
                    },
                    buildBreadcrumbSchema([
                        { name: 'Home', url: '/' },
                        { name: 'Study Hub', url: '/blog' },
                        { name: hub.title, url: hub.path }
                    ]),
                    buildFaqSchema(faqs)
                ]}
            />
            <Navbar />
            <main>
                <header className="graph-paper bg-brand pb-14 pt-28 text-white lg:pb-20 lg:pt-36">
                    <div className="mx-auto max-w-4xl px-4 sm:px-6">
                        <nav aria-label="Breadcrumb" className="mb-6 text-sm font-bold text-white/85">
                            <Link to="/blog" className="underline decoration-sun decoration-2 underline-offset-4 hover:text-sun">Study hub</Link>
                            <span className="mx-2 text-white/50">/</span>
                            <span>Bihar Board</span>
                        </nav>
                        <h1 className="font-display lining-nums text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">{hub.headline}</h1>
                        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">{hub.intro}</p>
                        <p className="mt-5 text-sm font-bold text-white/80">
                            By Anmol Kumar, IITGN. Last updated <time dateTime={lastUpdated}>{formatDate(lastUpdated)}</time>.
                        </p>
                    </div>
                </header>

                <div className="bg-white">
                    <div className="mx-auto max-w-5xl space-y-14 px-4 py-14 sm:px-6 lg:py-20">
                        {groups.map((group) => (
                            <section key={group.name} aria-labelledby={`g-${group.name}`}>
                                <h2 id={`g-${group.name}`} className="font-display text-2xl font-bold text-ink sm:text-3xl">{group.name}</h2>
                                <div className="mt-6 grid gap-6 md:grid-cols-2">
                                    {group.items.map((guide, i) => {
                                        const parts = articleIndex.filter((p) => p.parent === guide.slug);
                                        return (
                                            <article key={guide.slug} className={`sticker flex flex-col p-6 text-ink ${CARD_BG[i % CARD_BG.length]}`}>
                                                <h3 className="font-display lining-nums text-lg font-bold leading-snug">
                                                    <Link to={`/study-material/${guide.slug}`} className="underline decoration-sun decoration-2 underline-offset-4">
                                                        {guide.seoTitle}
                                                    </Link>
                                                </h3>
                                                <p className="mt-2 flex-grow text-sm leading-relaxed text-ink/75">{guide.seoDescription}</p>
                                                {parts.length > 0 && (
                                                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${guide.seoTitle}: sets and chapters`}>
                                                        {parts.map((p) => (
                                                            <li key={p.slug}>
                                                                <Link to={`/study-material/${p.slug}`} className="sticker-sm block bg-white px-2.5 py-1 text-[11px] font-extrabold text-ink">
                                                                    {p.partLabel}
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}
                                                <span className="mt-4 flex items-center text-sm font-extrabold">
                                                    <Link to={`/study-material/${guide.slug}`} className="flex items-center">Open guide <ArrowRight className="ml-1 h-4 w-4" /></Link>
                                                </span>
                                            </article>
                                        );
                                    })}
                                </div>
                            </section>
                        ))}

                        <section aria-labelledby="exam-heading" className="max-w-3xl">
                            <h2 id="exam-heading" className="font-display text-2xl font-bold text-ink sm:text-3xl">Exam 2027 status</h2>
                            {level === 12 ? (
                                <p className="mt-4 leading-relaxed text-ink/80">The Class 12 sent-up exam ran from 19 to 28 November 2026, and we could not find a published BSEB date sheet for the annual exam yet. See <Link to="/exams/bihar-board-class-12-exam-2027" className="font-bold underline decoration-sun decoration-2 underline-offset-4">Bihar Board Class 12 exam 2027</Link> for what is confirmed. Taking CBSE? Read the <Link to="/exams/cbse-class-12-date-sheet-2027" className="font-bold underline decoration-sun decoration-2 underline-offset-4">CBSE Class 12 date sheet 2027</Link>.</p>
                            ) : (
                                <p className="mt-4 leading-relaxed text-ink/80">The Matric sent-up exam ran from 23 to 27 November 2026, according to a FirstBihar report of 31 October 2026 that attributes it to BSEB. We could not find a published date sheet for the annual Class 10 exam yet, and we will not guess one. The official date sheet will appear on the BSEB portal, biharboardonline.bihar.gov.in.</p>
                            )}
                        </section>

                        <section aria-labelledby="faq-heading" className="max-w-3xl">
                            <h2 id="faq-heading" className="font-display text-2xl font-bold text-ink sm:text-3xl">Common questions</h2>
                            <dl className="mt-6 space-y-5">
                                {hub.faqs.map(([q, a]) => (
                                    <div key={q}>
                                        <dt className="font-extrabold text-ink">{q}</dt>
                                        <dd className="mt-1 leading-relaxed text-ink/80">{a}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p className="mt-8 text-sm text-ink/70">
                                Planning your preparation? Use the <Link to="/tools/board-revision-planner" className="font-bold underline decoration-sun decoration-2 underline-offset-4">revision planner</Link>, the <Link to="/tools/theory-marks-needed-calculator" className="font-bold underline decoration-sun decoration-2 underline-offset-4">theory marks calculator</Link> and the <Link to="/tools/board-percentage-calculator" className="font-bold underline decoration-sun decoration-2 underline-offset-4">percentage calculator</Link>.
                            </p>
                        </section>
                    </div>
                </div>

                <CtaBand
                    placement="bihar_board_hub"
                    title={<>Now <Hl>write</Hl> it and get it marked.</>}
                    body="Attempt a board question on paper, upload a photo, and PrepOne gives you step marks against the CBSE or Bihar Board scheme in about a minute."
                    points={['Free to download', 'CBSE and Bihar Board', 'Android']}
                />
            </main>
            <Footer />
        </div>
    );
}
