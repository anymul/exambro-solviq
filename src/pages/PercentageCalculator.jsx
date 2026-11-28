import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, X } from 'lucide-react';
import Navbar from '../componenets/Navbar';
import Footer from '../componenets/Footer';
import SEO from '../componenets/SEO';
import { buildBreadcrumbSchema, buildFaqSchema, SITE_URL } from '../componenets/Schema';
import { CtaBand, Hl } from '../componenets/prepone/ui';

const URL = `${SITE_URL}/tools/board-percentage-calculator`;
const TITLE = 'Board Percentage Calculator';
const DESCRIPTION = 'Free board percentage calculator for CBSE and Bihar Board. Enter marks per subject for your percentage, or find the marks you need for a target.';

const FAQS = [
    ['How is the board percentage calculated?', 'Add the marks you scored in every subject, divide by the total of the maximum marks, and multiply by 100. For example, 432 out of 500 is 432 / 500 x 100 = 86.4%.'],
    ['Does this calculator follow my board\'s best-of-five rule?', 'It can. Tick "Count only my best 5 subjects" to leave out the lowest-scoring subjects. CBSE has said it does not award an overall aggregate or division, and that an admitting institution or employer may calculate one, including which five subjects to count. So check the rule of the college or exam you are applying to.'],
    ['Can I work out the marks I need for a target percentage?', 'Yes. Use the second tool on this page: enter the total marks and the percentage you want, and it shows the marks you need.'],
    ['Is my data stored?', 'No. The calculation runs in your browser and nothing is sent anywhere.'],
];

const DEFAULT_ROWS = [
    { name: 'Physics', obtained: '', max: '100' },
    { name: 'Chemistry', obtained: '', max: '100' },
    { name: 'Mathematics', obtained: '', max: '100' },
    { name: 'English', obtained: '', max: '100' },
    { name: 'Hindi', obtained: '', max: '100' },
];

const num = (v) => (v === '' || Number.isNaN(Number(v)) ? null : Number(v));
const fmt = (n) => (Math.round(n * 100) / 100).toString();

const inputClass = 'w-full rounded-md border-2 border-ink bg-white px-3 py-2 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

export default function PercentageCalculator() {
    const [rows, setRows] = useState(DEFAULT_ROWS);
    const [bestFive, setBestFive] = useState(false);
    const [target, setTarget] = useState({ total: '500', percent: '85' });

    const update = (i, key, value) => setRows((r) => r.map((row, j) => (j === i ? { ...row, [key]: value } : row)));

    const result = useMemo(() => {
        let filled = rows
            .map((r) => ({ obtained: num(r.obtained), max: num(r.max) }))
            .filter((r) => r.obtained !== null && r.max !== null && r.max > 0);
        if (filled.length === 0) return null;
        if (bestFive && filled.length > 5) {
            filled = [...filled].sort((a, b) => b.obtained / b.max - a.obtained / a.max).slice(0, 5);
        }
        const obtained = filled.reduce((s, r) => s + r.obtained, 0);
        const max = filled.reduce((s, r) => s + r.max, 0);
        return { obtained, max, percent: (obtained / max) * 100, subjects: filled.length };
    }, [rows, bestFive]);

    const needed = useMemo(() => {
        const total = num(target.total);
        const percent = num(target.percent);
        if (total === null || percent === null || total <= 0 || percent < 0 || percent > 100) return null;
        return Math.ceil((total * percent) / 100 * 100) / 100;
    }, [target]);

    return (
        <div className="min-h-screen bg-wash font-body selection:bg-sun selection:text-ink">
            <SEO
                title="Board Percentage Calculator: CBSE and Bihar Board"
                description={DESCRIPTION}
                canonicalUrl={URL}
                schema={[
                    {
                        "@context": "https://schema.org",
                        "@type": "WebApplication",
                        "name": TITLE,
                        "url": URL,
                        "description": DESCRIPTION,
                        "applicationCategory": "EducationalApplication",
                        "operatingSystem": "Any (runs in the browser)",
                        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
                        "author": { "@id": `${SITE_URL}/#organization` }
                    },
                    buildBreadcrumbSchema([
                        { name: 'Home', url: '/' },
                        { name: 'Study Hub', url: '/blog' },
                        { name: TITLE, url: '/tools/board-percentage-calculator' }
                    ]),
                    buildFaqSchema(FAQS.map(([q, a]) => ({ q, a })))
                ]}
            />
            <Navbar />
            <main>
                <header className="graph-paper bg-brand pb-14 pt-28 text-white lg:pb-20 lg:pt-36">
                    <div className="mx-auto max-w-4xl px-4 sm:px-6">
                        <h1 className="font-display lining-nums text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
                            Board <Hl>percentage</Hl> calculator
                        </h1>
                        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                            Enter your marks for each subject to get your total and percentage, or work out the marks you need to reach a target. Free, and nothing leaves your browser.
                        </p>
                    </div>
                </header>

                <div className="bg-white">
                    <div className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6 lg:py-20">
                        <section aria-labelledby="calc-heading" className="sticker bg-butter p-6 text-ink sm:p-8">
                            <h2 id="calc-heading" className="font-display text-2xl font-bold">Your percentage</h2>
                            <div className="mt-6 space-y-3">
                                <div className="hidden grid-cols-[1fr_7rem_7rem_2.5rem] gap-3 text-xs font-extrabold uppercase tracking-wide sm:grid">
                                    <span>Subject</span><span>Marks scored</span><span>Out of</span><span />
                                </div>
                                {rows.map((row, i) => (
                                    <div key={i} className="grid grid-cols-[1fr_5rem_5rem_2.5rem] items-center gap-2 sm:grid-cols-[1fr_7rem_7rem_2.5rem] sm:gap-3">
                                        <input aria-label={`Subject ${i + 1} name`} className={inputClass} value={row.name} onChange={(e) => update(i, 'name', e.target.value)} />
                                        <input aria-label={`${row.name || `Subject ${i + 1}`} marks scored`} inputMode="decimal" className={inputClass} value={row.obtained} onChange={(e) => update(i, 'obtained', e.target.value)} />
                                        <input aria-label={`${row.name || `Subject ${i + 1}`} maximum marks`} inputMode="decimal" className={inputClass} value={row.max} onChange={(e) => update(i, 'max', e.target.value)} />
                                        <button type="button" aria-label={`Remove ${row.name || `subject ${i + 1}`}`} onClick={() => setRows((r) => r.filter((_, j) => j !== i))} className="flex h-10 w-10 items-center justify-center rounded-md hover:bg-ink/10">
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                                <button type="button" onClick={() => setRows((r) => [...r, { name: '', obtained: '', max: '100' }])} className="sticker-sm flex items-center bg-white px-3.5 py-2 text-sm font-extrabold">
                                    <Plus className="mr-1.5 h-4 w-4" /> Add subject
                                </button>
                                <label className="flex items-center gap-2 text-sm font-bold">
                                    <input type="checkbox" checked={bestFive} onChange={(e) => setBestFive(e.target.checked)} className="h-4 w-4" />
                                    Count only my best 5 subjects
                                </label>
                            </div>

                            <div className="mt-8 border-t-2 border-dashed border-ink/25 pt-6" aria-live="polite">
                                {result ? (
                                    <p className="font-display text-3xl font-bold sm:text-4xl">
                                        {fmt(result.percent)}%
                                        <span className="ml-3 text-base font-bold text-ink/70">
                                            {fmt(result.obtained)} out of {fmt(result.max)} across {result.subjects} {result.subjects === 1 ? 'subject' : 'subjects'}
                                        </span>
                                    </p>
                                ) : (
                                    <p className="text-base font-bold text-ink/70">Enter your marks to see the result.</p>
                                )}
                            </div>
                        </section>

                        <section aria-labelledby="target-heading" className="sticker bg-skywash p-6 text-ink sm:p-8">
                            <h2 id="target-heading" className="font-display text-2xl font-bold">Marks needed for a target</h2>
                            <div className="mt-6 grid gap-4 sm:grid-cols-2">
                                <label className="text-sm font-extrabold">
                                    Total marks of all subjects
                                    <input inputMode="decimal" className={`${inputClass} mt-1.5`} value={target.total} onChange={(e) => setTarget((t) => ({ ...t, total: e.target.value }))} />
                                </label>
                                <label className="text-sm font-extrabold">
                                    Target percentage
                                    <input inputMode="decimal" className={`${inputClass} mt-1.5`} value={target.percent} onChange={(e) => setTarget((t) => ({ ...t, percent: e.target.value }))} />
                                </label>
                            </div>
                            <p className="mt-6 font-display text-2xl font-bold" aria-live="polite">
                                {needed !== null ? `You need ${fmt(needed)} out of ${fmt(Number(target.total))} marks.` : 'Enter a total and a target between 0 and 100.'}
                            </p>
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
                                Aiming higher? See the <Link to="/bihar-board/class-12" className="font-bold underline decoration-sun decoration-2 underline-offset-4">Bihar Board Class 12 study material</Link> or the <Link to="/blog" className="font-bold underline decoration-sun decoration-2 underline-offset-4">full study hub</Link>.
                            </p>
                        </section>
                    </div>
                </div>

                <CtaBand
                    placement="percentage_calculator"
                    title={<>Find where the <Hl>marks</Hl> go.</>}
                    body="PrepOne marks your handwritten answers step by step, so you can see which steps cost you marks before the board does."
                    points={['Free to download', 'CBSE and Bihar Board', 'Android']}
                />
            </main>
            <Footer />
        </div>
    );
}
