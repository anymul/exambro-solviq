import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, X } from 'lucide-react';
import Navbar from '../componenets/Navbar';
import Footer from '../componenets/Footer';
import SEO from '../componenets/SEO';
import { buildBreadcrumbSchema, buildFaqSchema, SITE_URL } from '../componenets/Schema';
import { CtaBand, Hl } from '../componenets/prepone/ui';

const PAGE_URL = `${SITE_URL}/tools/theory-marks-needed-calculator`;
const DESCRIPTION = 'Know your practical or internal marks? Find how many theory marks you need in each Class 12 subject to reach your target percentage.';

const FAQS = [
    ['How does this calculator work?', 'For each subject it takes your target percentage of the subject total (theory plus practical or internal), subtracts the practical or internal marks you already have, and shows the theory marks left to score. Nothing is stored or sent anywhere.'],
    ['What are the usual theory and practical marks?', 'Many Class 12 science subjects are 70 theory and 30 practical, and many other subjects are 80 theory and 20 internal. The boxes are editable because it differs by board, subject and stream, so enter what your school gives you.'],
    ['Does my board add all subjects into one percentage?', 'Not necessarily. CBSE has said it does not award an overall aggregate, division or distinction, and that an admitting institution or employer may calculate one, including which five subjects to count. Check the rule of the college or exam you are applying to.'],
    ['What does “already secured” mean?', 'Your practical or internal marks alone already reach the target for that subject, so any theory score keeps you at or above it.'],
    ['What does “not reachable” mean?', 'Even full marks in theory would leave you below the target in that subject. Lower the target, or check that you entered the maximum marks correctly.'],
];

const DEFAULT_ROWS = [
    { name: 'Physics', theoryMax: '70', pracMax: '30', prac: '' },
    { name: 'Chemistry', theoryMax: '70', pracMax: '30', prac: '' },
    { name: 'Mathematics', theoryMax: '80', pracMax: '20', prac: '' },
    { name: 'English', theoryMax: '80', pracMax: '20', prac: '' },
];

const num = (v) => (v === '' || Number.isNaN(Number(v)) ? null : Number(v));
const fmt = (n) => (Math.round(n * 100) / 100).toString();
const inputClass = 'w-full rounded-md border-2 border-ink bg-white px-3 py-2 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

export default function TheoryMarksCalculator() {
    const [rows, setRows] = useState(DEFAULT_ROWS);
    const [target, setTarget] = useState('90');
    const update = (i, key, value) => setRows((r) => r.map((row, j) => (j === i ? { ...row, [key]: value } : row)));

    const results = useMemo(() => {
        const t = num(target);
        if (t === null || t < 0 || t > 100) return null;
        const per = rows.map((r) => {
            const theoryMax = num(r.theoryMax);
            const pracMax = num(r.pracMax);
            const prac = num(r.prac);
            if (theoryMax === null || pracMax === null || prac === null || theoryMax <= 0 || prac < 0 || prac > pracMax) return { ...r, status: 'incomplete' };
            const total = theoryMax + pracMax;
            const needed = Math.ceil(((t * total) / 100 - prac) * 100) / 100;
            const status = needed <= 0 ? 'secured' : needed > theoryMax ? 'unreachable' : 'needed';
            return { ...r, theoryMax, pracMax, prac, total, needed: Math.max(needed, 0), status };
        });
        const ready = per.filter((p) => p.status !== 'incomplete');
        let overall = null;
        if (ready.length > 0) {
            const total = ready.reduce((s, p) => s + p.total, 0);
            const theoryMax = ready.reduce((s, p) => s + p.theoryMax, 0);
            const prac = ready.reduce((s, p) => s + p.prac, 0);
            const needed = Math.ceil(((t * total) / 100 - prac) * 100) / 100;
            overall = { subjects: ready.length, theoryMax, needed: Math.max(needed, 0), reachable: needed <= theoryMax };
        }
        return { per, overall };
    }, [rows, target]);

    return (
        <div className="min-h-screen bg-wash font-body selection:bg-sun selection:text-ink">
            <SEO
                title="Theory Marks Needed Calculator for Class 12"
                description={DESCRIPTION}
                canonicalUrl={PAGE_URL}
                schema={[
                    {
                        "@context": "https://schema.org",
                        "@type": "WebApplication",
                        "name": 'Theory marks needed calculator',
                        "url": PAGE_URL,
                        "description": DESCRIPTION,
                        "applicationCategory": "EducationalApplication",
                        "operatingSystem": "Any (runs in the browser)",
                        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
                        "author": { "@id": `${SITE_URL}/#organization` }
                    },
                    buildBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Study Hub', url: '/blog' }, { name: 'Theory marks needed calculator', url: '/tools/theory-marks-needed-calculator' }]),
                    buildFaqSchema(FAQS.map(([q, a]) => ({ q, a })))
                ]}
            />
            <Navbar />
            <main>
                <header className="graph-paper bg-brand pb-14 pt-28 text-white lg:pb-20 lg:pt-36">
                    <div className="mx-auto max-w-4xl px-4 sm:px-6">
                        <h1 className="font-display lining-nums text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
                            How many <Hl>theory marks</Hl> do I need?
                        </h1>
                        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                            Practical and internal marks are usually known before the theory paper. Enter them and your target percentage, and see what you still have to score in each subject. Free, and nothing leaves your browser.
                        </p>
                    </div>
                </header>

                <div className="bg-white">
                    <div className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6 lg:py-20">
                        <section aria-labelledby="calc-heading" className="sticker bg-butter p-6 text-ink sm:p-8">
                            <h2 id="calc-heading" className="font-display text-2xl font-bold">Your target and marks</h2>
                            <label className="mt-5 block max-w-xs text-sm font-extrabold">
                                Target percentage in each subject
                                <input inputMode="decimal" className={`${inputClass} mt-1.5`} value={target} onChange={(e) => setTarget(e.target.value)} />
                            </label>

                            <div className="mt-6 space-y-3">
                                <div className="hidden grid-cols-[1fr_5rem_5rem_6rem_2.5rem] gap-3 text-xs font-extrabold uppercase tracking-wide sm:grid">
                                    <span>Subject</span><span>Theory max</span><span>Practical max</span><span>Practical scored</span><span />
                                </div>
                                {rows.map((row, i) => (
                                    <div key={i} className="grid grid-cols-2 items-center gap-2 rounded-md border-2 border-ink/15 p-2 sm:grid-cols-[1fr_5rem_5rem_6rem_2.5rem] sm:gap-3 sm:border-0 sm:p-0">
                                        <input aria-label={`Subject ${i + 1} name`} className={`${inputClass} col-span-2 sm:col-span-1`} value={row.name} onChange={(e) => update(i, 'name', e.target.value)} />
                                        <input aria-label={`${row.name || `Subject ${i + 1}`} theory maximum marks`} inputMode="decimal" className={inputClass} value={row.theoryMax} onChange={(e) => update(i, 'theoryMax', e.target.value)} />
                                        <input aria-label={`${row.name || `Subject ${i + 1}`} practical maximum marks`} inputMode="decimal" className={inputClass} value={row.pracMax} onChange={(e) => update(i, 'pracMax', e.target.value)} />
                                        <input aria-label={`${row.name || `Subject ${i + 1}`} practical marks scored`} inputMode="decimal" placeholder="Scored" className={inputClass} value={row.prac} onChange={(e) => update(i, 'prac', e.target.value)} />
                                        <button type="button" aria-label={`Remove ${row.name || `subject ${i + 1}`}`} onClick={() => setRows((r) => r.filter((_, j) => j !== i))} className="flex h-10 w-10 items-center justify-center rounded-md hover:bg-ink/10">
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                            <button type="button" onClick={() => setRows((r) => [...r, { name: '', theoryMax: '70', pracMax: '30', prac: '' }])} className="sticker-sm mt-5 flex items-center bg-white px-3.5 py-2 text-sm font-extrabold">
                                <Plus className="mr-1.5 h-4 w-4" /> Add subject
                            </button>
                        </section>

                        <section aria-labelledby="result-heading" className="sticker bg-skywash p-6 text-ink sm:p-8" aria-live="polite">
                            <h2 id="result-heading" className="font-display text-2xl font-bold">What you need in theory</h2>
                            {!results ? (
                                <p className="mt-4 font-bold text-ink/70">Enter a target between 0 and 100.</p>
                            ) : (
                                <>
                                    <ul className="mt-5 space-y-3">
                                        {results.per.map((p, i) => (
                                            <li key={i} className="flex flex-wrap items-baseline justify-between gap-x-4 border-b-2 border-dashed border-ink/20 pb-3">
                                                <span className="font-extrabold">{p.name || `Subject ${i + 1}`}</span>
                                                <span className="text-base">
                                                    {p.status === 'incomplete' && <span className="text-ink/60">Fill in the marks</span>}
                                                    {p.status === 'secured' && <span className="font-extrabold">Already secured</span>}
                                                    {p.status === 'unreachable' && <span className="font-extrabold text-[#B42318]">Not reachable: need {fmt(p.needed)}, theory max is {fmt(p.theoryMax)}</span>}
                                                    {p.status === 'needed' && <span><strong>{fmt(p.needed)}</strong> out of {fmt(p.theoryMax)} <span className="text-ink/60">({fmt((p.needed / p.theoryMax) * 100)}% of theory)</span></span>}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                    {results.overall && (
                                        <p className="mt-5 text-base leading-relaxed">
                                            <strong>Across the {results.overall.subjects} {results.overall.subjects === 1 ? 'subject' : 'subjects'} you filled in:</strong>{' '}
                                            {results.overall.reachable
                                                ? `${fmt(results.overall.needed)} out of ${fmt(results.overall.theoryMax)} theory marks in total, to reach ${fmt(Number(target))}% overall.`
                                                : `${fmt(Number(target))}% overall is not reachable even with full theory marks.`}
                                        </p>
                                    )}
                                </>
                            )}
                        </section>

                        <section aria-labelledby="faq-heading" className="max-w-3xl">
                            <h2 id="faq-heading" className="font-display text-2xl font-bold text-ink sm:text-3xl">Common questions</h2>
                            <dl className="mt-6 space-y-5">
                                {FAQS.map(([q, a]) => (
                                    <div key={q}>
                                        <dt className="font-extrabold text-ink">{q}</dt>
                                        <dd className="mt-1 leading-relaxed text-ink/80">{a}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p className="mt-8 text-sm text-ink/70">
                                Also try the <Link to="/tools/board-percentage-calculator" className="font-bold underline decoration-sun decoration-2 underline-offset-4">percentage calculator</Link> and the <Link to="/tools/board-revision-planner" className="font-bold underline decoration-sun decoration-2 underline-offset-4">revision planner</Link>.
                            </p>
                        </section>
                    </div>
                </div>

                <CtaBand
                    placement="theory_marks_calculator"
                    title={<>Turn the target into <Hl>marks</Hl>.</>}
                    body="PrepOne marks your handwritten answers step by step, so you can see which steps cost you marks before the board does."
                    points={['Free to download', 'CBSE and Bihar Board', 'Android']}
                />
            </main>
            <Footer />
        </div>
    );
}
