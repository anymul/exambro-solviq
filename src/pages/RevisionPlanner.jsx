import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../componenets/Navbar';
import Footer from '../componenets/Footer';
import SEO from '../componenets/SEO';
import { buildBreadcrumbSchema, buildFaqSchema, SITE_URL } from '../componenets/Schema';
import { CtaBand, Hl } from '../componenets/prepone/ui';
import { articleIndex, formatDate } from '../data/articles';
import { CBSE_ROWS } from '../data/examDates';

const PAGE_URL = `${SITE_URL}/tools/board-revision-planner`;
const DESCRIPTION = 'Free Class 12 revision planner. Pick a subject and your exam date, tick the chapters you have finished, and get a day-by-day plan with practice questions for each chapter.';
const STORAGE_KEY = 'enevor_planner_v1';

const FAQS = [
    ['How does the planner build my schedule?', 'It counts the days from today to the day before your exam and keeps the last days for full revision. With “Finish early” it gives you a new chapter every two study days, so the syllabus is done well before the exam and the remaining days go to past papers. “Spread evenly” uses every study day instead. Sundays can be left free.'],
    ['Where do the exam dates come from?', 'The CBSE dates are from the official CBSE date sheet released on 6 November 2026. For the Bihar Board, enter your own date once BSEB publishes the date sheet.'],
    ['Which chapters are listed?', 'The chapters from our chapter-wise question banks for Physics, Chemistry, Mathematics and Biology. Each one links to practice questions with model answers.'],
    ['Is my plan saved?', 'Only in your own browser, so you can come back and tick off chapters. Nothing is sent to us.'],
];

const SUBJECTS = {
    Physics: { parent: 'class-12-physics-chapterwise-subjective-questions-bank-pdf', cbse: '2027-02-16' },
    Chemistry: { parent: 'class-12-chemistry-chapterwise-subjective-questions-bank-pdf', cbse: '2027-02-27' },
    Mathematics: { parent: 'class-12-maths-chapterwise-subjective-questions-bank-pdf', cbse: '2027-03-09' },
    Biology: { parent: 'class-12-biology-chapterwise-subjective-questions-bank-pdf', cbse: '2027-03-25' },
};

// Keep the planner's CBSE dates tied to the verified date sheet in src/data/examDates.js.
const cbseDateFor = (subject) => {
    const row = CBSE_ROWS.find(([name]) => name.startsWith(subject === 'Mathematics' ? 'Mathematics' : subject));
    return row ? row[1] : SUBJECTS[subject].cbse;
};

const toDay = (iso) => { const [y, m, d] = iso.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 86400000); };
const fromDay = (n) => new Date(n * 86400000).toISOString().slice(0, 10);
const weekday = (n) => ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date(n * 86400000).getUTCDay()];

const inputClass = 'w-full rounded-md border-2 border-ink bg-white px-3 py-2 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

export default function RevisionPlanner() {
    const [subject, setSubject] = useState('Physics');
    const [board, setBoard] = useState('cbse');
    const [customDate, setCustomDate] = useState('');
    const [revisionDays, setRevisionDays] = useState(2);
    const [skipSundays, setSkipSundays] = useState(true);
    const [pace, setPace] = useState('early');
    const [done, setDone] = useState({});
    const [today, setToday] = useState(null);

    // Browser only: today's date and the saved plan. The prerendered page shows the empty form.
    /* eslint-disable react-hooks/set-state-in-effect -- browser-only date and saved plan: they must not run during prerender */
    useEffect(() => {
        const now = new Date();
        setToday(Math.round(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000));
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
            if (saved) {
                if (SUBJECTS[saved.subject]) setSubject(saved.subject);
                if (saved.board === 'cbse' || saved.board === 'custom') setBoard(saved.board);
                if (typeof saved.customDate === 'string') setCustomDate(saved.customDate);
                if (Number.isInteger(saved.revisionDays)) setRevisionDays(saved.revisionDays);
                if (typeof saved.skipSundays === 'boolean') setSkipSundays(saved.skipSundays);
                if (saved.pace === 'early' || saved.pace === 'even') setPace(saved.pace);
                if (saved.done && typeof saved.done === 'object') setDone(saved.done);
            }
        } catch {
            // no saved plan, or storage blocked
        }
    }, []);
    /* eslint-enable react-hooks/set-state-in-effect */

    useEffect(() => {
        if (today === null) return;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({ subject, board, customDate, revisionDays, skipSundays, pace, done }));
        } catch {
            // storage blocked: the plan simply is not saved
        }
    }, [today, subject, board, customDate, revisionDays, skipSundays, pace, done]);

    const chapters = useMemo(
        () => articleIndex.filter((a) => a.parent === SUBJECTS[subject].parent).sort((a, b) => a.partOrder - b.partOrder),
        [subject]
    );
    const examIso = board === 'cbse' ? cbseDateFor(subject) : customDate;
    const remaining = chapters.filter((c) => !done[c.slug]);

    const plan = useMemo(() => {
        if (today === null || !examIso) return null;
        const exam = toDay(examIso);
        const daysLeft = exam - today;
        if (daysLeft <= 0) return { error: 'This exam date has passed or is today. Pick a later date.' };
        const all = Array.from({ length: daysLeft }, (_, i) => today + i);
        const studyWindow = all.slice(0, Math.max(0, all.length - revisionDays));
        const studyDays = skipSundays ? studyWindow.filter((d) => new Date(d * 86400000).getUTCDay() !== 0) : studyWindow;
        if (remaining.length === 0) return { daysLeft, studyDays: studyDays.length, schedule: [], finished: true };
        if (studyDays.length === 0) return { daysLeft, error: 'There are no study days before your revision days. Lower the revision days or untick “Keep Sundays free”.' };
        const schedule = studyDays.map((d) => ({ day: d, chapters: [] }));
        // "early": a chapter every two study days when there is room, so the syllabus is done well before the exam and
        // the days after it go to past papers. Otherwise, and for "even", spread the chapters across all study days.
        const gap = pace === 'early' ? Math.min(2, Math.floor(studyDays.length / remaining.length)) : 1;
        remaining.forEach((c, i) => {
            const slot = gap >= 2 ? i * gap : Math.floor((i * studyDays.length) / remaining.length);
            schedule[slot].chapters.push(c);
        });
        const used = schedule.filter((s) => s.chapters.length > 0);
        const finishDay = used[used.length - 1].day;
        return { daysLeft, studyDays: studyDays.length, schedule: used, finishDay, revisionFrom: all.length - revisionDays > 0 ? all[all.length - revisionDays] : null };
    }, [today, examIso, revisionDays, skipSundays, pace, remaining]);

    return (
        <div className="min-h-screen bg-wash font-body selection:bg-sun selection:text-ink">
            <SEO
                title="Class 12 Revision Planner: Day-by-Day Study Plan"
                description={DESCRIPTION}
                canonicalUrl={PAGE_URL}
                schema={[
                    {
                        "@context": "https://schema.org",
                        "@type": "WebApplication",
                        "name": 'Board revision planner',
                        "url": PAGE_URL,
                        "description": DESCRIPTION,
                        "applicationCategory": "EducationalApplication",
                        "operatingSystem": "Any (runs in the browser)",
                        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
                        "author": { "@id": `${SITE_URL}/#organization` }
                    },
                    buildBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Study Hub', url: '/blog' }, { name: 'Board revision planner', url: '/tools/board-revision-planner' }]),
                    buildFaqSchema(FAQS.map(([q, a]) => ({ q, a })))
                ]}
            />
            <Navbar />
            <main>
                <header className="graph-paper bg-brand pb-14 pt-28 text-white lg:pb-20 lg:pt-36">
                    <div className="mx-auto max-w-4xl px-4 sm:px-6">
                        <h1 className="font-display lining-nums text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
                            Board <Hl>revision planner</Hl>
                        </h1>
                        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                            Pick a subject and your exam date, tick what you have finished, and get a day-by-day plan with practice questions for every chapter. Saved in your browser only.
                        </p>
                    </div>
                </header>

                <div className="bg-white">
                    <div className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6 lg:py-20">
                        <section aria-labelledby="setup-h" className="sticker bg-butter p-6 text-ink sm:p-8">
                            <h2 id="setup-h" className="font-display text-2xl font-bold">1. Your exam</h2>
                            <div className="mt-5 grid gap-4 sm:grid-cols-2">
                                <label className="text-sm font-extrabold">
                                    Subject
                                    <select className={`${inputClass} mt-1.5`} value={subject} onChange={(e) => setSubject(e.target.value)}>
                                        {Object.keys(SUBJECTS).map((s) => <option key={s}>{s}</option>)}
                                    </select>
                                </label>
                                <label className="text-sm font-extrabold">
                                    Board
                                    <select className={`${inputClass} mt-1.5`} value={board} onChange={(e) => setBoard(e.target.value)}>
                                        <option value="cbse">CBSE Class 12 (official 2027 date)</option>
                                        <option value="custom">Bihar Board or my own date</option>
                                    </select>
                                </label>
                                {board === 'custom' && (
                                    <label className="text-sm font-extrabold">
                                        Exam date
                                        <input type="date" className={`${inputClass} mt-1.5`} value={customDate} onChange={(e) => setCustomDate(e.target.value)} />
                                    </label>
                                )}
                                <label className="text-sm font-extrabold">
                                    Full-revision days before the exam
                                    <input type="number" min="0" max="14" className={`${inputClass} mt-1.5`} value={revisionDays} onChange={(e) => setRevisionDays(Math.max(0, Math.min(14, parseInt(e.target.value || '0', 10))))} />
                                </label>
                            </div>
                            <label className="mt-4 block max-w-md text-sm font-extrabold">
                                Pace
                                <select className={`${inputClass} mt-1.5`} value={pace} onChange={(e) => setPace(e.target.value)}>
                                    <option value="early">Finish early: a chapter every 2 study days, then past papers</option>
                                    <option value="even">Spread evenly across all days</option>
                                </select>
                            </label>
                            <label className="mt-4 flex items-center gap-2 text-sm font-bold">
                                <input type="checkbox" className="h-4 w-4" checked={skipSundays} onChange={(e) => setSkipSundays(e.target.checked)} />
                                Keep Sundays free
                            </label>
                            <p className="mt-4 text-sm font-bold" aria-live="polite">
                                {board === 'cbse' && <>CBSE {subject} paper: {formatDate(cbseDateFor(subject))}. </>}
                                {plan?.daysLeft > 0 && <>{plan.daysLeft} days to go.</>}
                            </p>
                        </section>

                        <section aria-labelledby="chapters-h">
                            <h2 id="chapters-h" className="font-display text-2xl font-bold text-ink">2. Tick the chapters you have finished</h2>
                            <p className="mt-2 text-sm text-ink/70">{remaining.length} of {chapters.length} chapters left. Each chapter links to practice questions with model answers.</p>
                            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                                {chapters.map((c) => (
                                    <li key={c.slug} className="flex items-start gap-3 rounded-md border-2 border-ink bg-white p-3">
                                        <input id={`ch-${c.slug}`} type="checkbox" className="mt-1 h-4 w-4 shrink-0" checked={!!done[c.slug]} onChange={(e) => setDone((d) => ({ ...d, [c.slug]: e.target.checked }))} />
                                        <div>
                                            <label htmlFor={`ch-${c.slug}`} className="text-sm font-extrabold">{c.partLabel}</label>
                                            <div><Link to={`/study-material/${c.slug}`} className="text-xs font-bold underline decoration-sun decoration-2 underline-offset-4">Practice questions</Link></div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section aria-labelledby="plan-h" className="sticker bg-skywash p-6 text-ink sm:p-8" aria-live="polite">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <h2 id="plan-h" className="font-display text-2xl font-bold">3. Your plan</h2>
                                {plan?.schedule?.length > 0 && (
                                    <button type="button" onClick={() => window.print()} className="no-print sticker-sm bg-white px-3.5 py-2 text-sm font-extrabold">Print the plan</button>
                                )}
                            </div>
                            {!plan && <p className="mt-4 font-bold text-ink/70">{board === 'custom' ? 'Enter your exam date to see the plan.' : 'Loading your plan...'}</p>}
                            {plan?.error && <p className="mt-4 font-bold text-[#B42318]">{plan.error}</p>}
                            {plan?.finished && <p className="mt-4 font-bold">All chapters ticked. Use the days you have left for past papers and mock tests.</p>}
                            {plan?.schedule?.length > 0 && (
                                <>
                                    <p className="mt-4 text-sm font-bold text-ink/80">
                                        {remaining.length} chapters across {plan.schedule.length} of your {plan.studyDays} study days.
                                        {' '}Last new chapter on {formatDate(fromDay(plan.finishDay))}.
                                        {plan.revisionFrom && <> Full revision from {formatDate(fromDay(plan.revisionFrom))}.</>}
                                    </p>
                                    <ol className="mt-5 space-y-3">
                                        {plan.schedule.map((s) => (
                                            <li key={s.day} className="rounded-md border-2 border-ink bg-white p-3">
                                                <p className="text-sm font-extrabold">{weekday(s.day)}, {formatDate(fromDay(s.day))}</p>
                                                <ul className="mt-1 list-disc pl-5 text-sm">
                                                    {s.chapters.map((c) => (
                                                        <li key={c.slug}>{c.partLabel}: <Link to={`/study-material/${c.slug}`} className="font-bold underline decoration-sun decoration-2 underline-offset-4">questions</Link></li>
                                                    ))}
                                                </ul>
                                            </li>
                                        ))}
                                    </ol>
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
                                See the <Link to="/exams/cbse-class-12-date-sheet-2027" className="font-bold underline decoration-sun decoration-2 underline-offset-4">CBSE Class 12 date sheet 2027</Link> and the <Link to="/exams/bihar-board-class-12-exam-2027" className="font-bold underline decoration-sun decoration-2 underline-offset-4">Bihar Board Class 12 exam 2027</Link> status.
                            </p>
                        </section>
                    </div>
                </div>

                <CtaBand
                    placement="revision_planner"
                    title={<>Plan it. Then <Hl>write</Hl> it.</>}
                    body="PrepOne marks your handwritten answers step by step, so each study day ends with a score, not a guess."
                    points={['Free to download', 'CBSE and Bihar Board', 'Android']}
                />
            </main>
            <Footer />
        </div>
    );
}
