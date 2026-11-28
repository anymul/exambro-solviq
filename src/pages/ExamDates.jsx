import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import Navbar from '../componenets/Navbar';
import Footer from '../componenets/Footer';
import SEO from '../componenets/SEO';
import { buildBreadcrumbSchema, buildFaqSchema, buildArticleSchema, SITE_URL } from '../componenets/Schema';
import { CtaBand, Hl } from '../componenets/prepone/ui';
import { formatDate } from '../data/articles';
import { CHECKED, CBSE_PDF, CBSE_ROWS } from '../data/examDates';

// Exam-season pages. Every date below was read from the board's own notice or from a named news report, and the
// page says which. When a board has not published something, the page says so instead of guessing.
// Re-check against the source notices before changing a date, and update CHECKED when you do.

const PAGES = {
    cbse12: {
        path: '/exams/cbse-class-12-date-sheet-2027',
        title: 'CBSE Class 12 Date Sheet 2027',
        seoTitle: 'CBSE Class 12 Date Sheet 2027: Subject-wise Dates',
        seoDescription: 'Official CBSE Class 12 board exam dates 2027: 16 February to 9 April, papers start 10:30 am. Physics, Chemistry, Maths, Biology and more.',
        headline: <>CBSE Class 12 <Hl>date sheet</Hl> 2027</>,
        answer: 'CBSE Class 12 board exams 2027 start on Tuesday, 16 February 2027 and end on Friday, 9 April 2027. CBSE released the date sheet on 6 November 2026, and every paper begins at 10:30 am IST.',
        faqs: [
            ['When do CBSE Class 12 board exams 2027 start?', 'On Tuesday, 16 February 2027, with the Physics paper. The last paper in the date sheet is on Friday, 9 April 2027.'],
            ['What time do CBSE Class 12 exams start?', 'All examinations start at 10:30 am IST. Most papers end at 1:30 pm, and some shorter papers end at 12:30 pm.'],
            ['When are the Physics, Chemistry, Maths and Biology exams?', 'Physics is on 16 February, Chemistry on 27 February, Mathematics on 9 March and Biology on 25 March 2027.'],
            ['Where is the official CBSE date sheet?', 'It is the notice “Date Sheet for Class X and Class XII Board Examinations, 2027”, dated 6 November 2026, on cbse.gov.in.'],
            ['Can the dates change?', 'CBSE says important instructions will be issued separately and asks students to read their admit card. Check cbse.gov.in and your school before the exam.'],
        ],
    },
    bseb12: {
        path: '/exams/bihar-board-class-12-exam-2027',
        title: 'Bihar Board Class 12 Exam 2027',
        seoTitle: 'Bihar Board Class 12 Exam 2027: Dates and Status',
        seoDescription: 'BSEB Class 12 (Intermediate) exam 2027: sent-up exam dates, what is confirmed, and where to check the annual exam date sheet.',
        headline: <>Bihar Board <Hl>Class 12</Hl> exam 2027</>,
        answer: 'As of 29 November 2026, we could not find a published BSEB date sheet for the February 2027 annual Intermediate exam. The sent-up exam for Class 12 ran from 19 to 28 November 2026, and students need to pass it to sit the annual exam.',
        faqs: [
            ['When is the BSEB Class 12 annual exam 2027?', 'BSEB had not published the annual exam date sheet in any source we could verify on 29 November 2026. Some sites expect February 2027, but that is an expectation, not a notice. Check the BSEB portal for the official date sheet.'],
            ['When was the BSEB Class 12 sent-up exam 2027?', 'The Intermediate sent-up exam ran from 19 to 28 November 2026, according to a FirstBihar report of 31 October 2026 that attributes the schedule to BSEB.'],
            ['Do I have to pass the sent-up exam?', 'Yes. The same report says students must pass the sent-up exam to sit the annual board exam, and that 75% attendance is required for the sent-up exam.'],
            ['How are marks split in Class 12 science?', 'Published BSEB pattern summaries give 70 marks for theory and 30 for practicals in Physics, Chemistry and Biology, with about half of the theory marks from objective questions. These are third-party summaries, so confirm with your school.'],
            ['Where will the official date sheet appear?', 'On the BSEB portal, biharboardonline.bihar.gov.in. We will update this page when it is published.'],
        ],
    },
};

function DaysLeft({ iso }) {
    const [days, setDays] = useState(null);
    // Computed in the browser only, so the prerendered page never shows a stale count.
    /* eslint-disable react-hooks/set-state-in-effect -- browser-only date: it must not run during prerender */
    useEffect(() => {
        const today = new Date();
        const start = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
        const [y, m, d] = iso.split('-').map(Number);
        setDays(Math.round((Date.UTC(y, m - 1, d) - start) / 86400000));
    }, [iso]);
    /* eslint-enable react-hooks/set-state-in-effect */
    if (days === null) return <span className="text-ink/40">...</span>;
    if (days < 0) return <span>Done</span>;
    return <span>{days === 0 ? 'Today' : `${days} days`}</span>;
}

const linkClass = 'font-bold underline decoration-sun decoration-2 underline-offset-4';

function Source({ children }) {
    return <p className="mt-6 rounded-md border-2 border-ink bg-butter p-4 text-sm leading-relaxed text-ink">{children}</p>;
}

function CbseBody() {
    return (
        <>
            <section aria-labelledby="facts-h">
                <h2 id="facts-h" className="font-display text-2xl font-bold text-ink sm:text-3xl">Key facts from the CBSE notice</h2>
                <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-ink/85">
                    <li>Board exams start on 16 February 2027 (Tuesday). The date sheet was released 101 days before the first exam.</li>
                    <li>In Class 12, students appear in 121 subjects. More than 19.8 lakh Class 12 students and over 26.5 lakh Class 10 students registered for the 2027 board exams.</li>
                    <li>All examinations commence at 10:30 am (IST). Most papers run until 1:30 pm; some, such as the dance, painting and a few skill subjects, end at 12:30 pm.</li>
                    <li>CBSE says it made sure no two subjects opted by one student fall on the same date, across more than 40,000 subject combinations.</li>
                    <li>Important instructions will be issued separately, students must read the instructions on their admit card, and no communication devices are allowed inside the examination centre.</li>
                </ul>
            </section>

            <section aria-labelledby="table-h" className="mt-12">
                <h2 id="table-h" className="font-display text-2xl font-bold text-ink sm:text-3xl">Subject-wise dates</h2>
                <p className="mt-3 text-sm text-ink/70">Main subjects from the official date sheet. Every paper starts at 10:30 am. The full list, with all 121 subjects, is in the CBSE PDF.</p>
                <div className="mt-5 overflow-x-auto rounded-md border-2 border-ink bg-white">
                    <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                        <caption className="sr-only">CBSE Class 12 board exam dates 2027 by subject</caption>
                        <thead className="bg-sun text-ink">
                            <tr>
                                <th scope="col" className="px-4 py-3 font-extrabold">Subject</th>
                                <th scope="col" className="px-4 py-3 font-extrabold">Date</th>
                                <th scope="col" className="px-4 py-3 font-extrabold">Day</th>
                                <th scope="col" className="px-4 py-3 font-extrabold">Days to go</th>
                            </tr>
                        </thead>
                        <tbody>
                            {CBSE_ROWS.map(([subject, iso, day]) => (
                                <tr key={subject} className="border-t border-ink/15 odd:bg-wash">
                                    <th scope="row" className="px-4 py-2.5 font-bold">{subject}</th>
                                    <td className="px-4 py-2.5">{formatDate(iso)}</td>
                                    <td className="px-4 py-2.5">{day}</td>
                                    <td className="px-4 py-2.5"><DaysLeft iso={iso} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Source>
                    Source: <a href={CBSE_PDF} target="_blank" rel="noopener noreferrer" className={linkClass}>CBSE notice CBSE/Date Sheet/X-XII/2026-27, “Date Sheet for Class X and Class XII Board Examinations, 2027” <ExternalLink className="inline h-3.5 w-3.5" aria-hidden="true" /></a>, dated 6 November 2026. Checked against the PDF on {formatDate(CHECKED)}.
                </Source>
            </section>

            <section aria-labelledby="plan-h" className="mt-12">
                <h2 id="plan-h" className="font-display text-2xl font-bold text-ink sm:text-3xl">What the gaps mean for your plan</h2>
                <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-ink/85">
                    <li><strong>PCM:</strong> 11 days between Physics (16 Feb) and Chemistry (27 Feb), then 10 days to Mathematics (9 Mar).</li>
                    <li><strong>PCB:</strong> Biology is the last of the three, on 25 March, 16 days after Mathematics and 26 days after Chemistry, so Biology revision can run alongside the other papers.</li>
                    <li><strong>Physics first:</strong> it is the opening paper, so start your numericals and derivations early. Try the <Link to="/tools/board-revision-planner" className={linkClass}>revision planner</Link> to spread chapters across the days you have.</li>
                </ul>
            </section>
        </>
    );
}

function BsebBody() {
    return (
        <>
            <section aria-labelledby="status-h">
                <h2 id="status-h" className="font-display text-2xl font-bold text-ink sm:text-3xl">What is confirmed, and what is not</h2>
                <div className="mt-5 overflow-x-auto rounded-md border-2 border-ink bg-white">
                    <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                        <caption className="sr-only">Bihar Board Class 12 exam 2027 status</caption>
                        <thead className="bg-sun text-ink">
                            <tr>
                                <th scope="col" className="px-4 py-3 font-extrabold">Item</th>
                                <th scope="col" className="px-4 py-3 font-extrabold">Status on {formatDate(CHECKED)}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-ink/15 odd:bg-wash"><th scope="row" className="px-4 py-2.5 font-bold">Class 12 sent-up exam</th><td className="px-4 py-2.5">Held 19 to 28 November 2026 (reported, attributed to BSEB)</td></tr>
                            <tr className="border-t border-ink/15 odd:bg-wash"><th scope="row" className="px-4 py-2.5 font-bold">Sent-up rules</th><td className="px-4 py-2.5">75% attendance required. Students who fail or stay absent are reported to be barred from the annual exam</td></tr>
                            <tr className="border-t border-ink/15 odd:bg-wash"><th scope="row" className="px-4 py-2.5 font-bold">Annual Intermediate exam, February 2027</th><td className="px-4 py-2.5">Date sheet not found in any source we could verify. Some sites expect February 2027</td></tr>
                            <tr className="border-t border-ink/15 odd:bg-wash"><th scope="row" className="px-4 py-2.5 font-bold">Official date sheet</th><td className="px-4 py-2.5">Will be on the BSEB portal when published</td></tr>
                        </tbody>
                    </table>
                </div>
                <Source>
                    Sources: <a href="https://firstbihar.com/career/bihar-board-matric-inter-sent-up-exam-2027-date-926846" target="_blank" rel="noopener noreferrer" className={linkClass}>FirstBihar, 31 October 2026 <ExternalLink className="inline h-3.5 w-3.5" aria-hidden="true" /></a> for the sent-up schedule and rules. The BSEB portal, <a href="https://biharboardonline.bihar.gov.in" target="_blank" rel="noopener noreferrer" className={linkClass}>biharboardonline.bihar.gov.in <ExternalLink className="inline h-3.5 w-3.5" aria-hidden="true" /></a>, is where the official date sheet appears. Checked on {formatDate(CHECKED)}. We do not publish a date until the board does.
                </Source>
            </section>

            <section aria-labelledby="pattern-h" className="mt-12">
                <h2 id="pattern-h" className="font-display text-2xl font-bold text-ink sm:text-3xl">Class 12 science pattern, as reported</h2>
                <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-ink/85">
                    <li>Physics, Chemistry and Biology: 70 marks theory and 30 marks practical.</li>
                    <li>About half of the theory marks come from objective questions marked on an OMR sheet, and the rest from short and long answers.</li>
                    <li>These come from published pattern summaries, not a BSEB document we could open, so confirm the blueprint with your school.</li>
                </ul>
            </section>

            <section aria-labelledby="now-h" className="mt-12">
                <h2 id="now-h" className="font-display text-2xl font-bold text-ink sm:text-3xl">What to do while you wait</h2>
                <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-ink/85">
                    <li>Practise the objective section: <Link to="/study-material/bseb-class-12-physics-300-objective-questions-bank-pdf" className={linkClass}>Physics</Link>, <Link to="/study-material/bseb-class-12-chemistry-300-objective-questions-bank-pdf" className={linkClass}>Chemistry</Link>, <Link to="/study-material/bseb-class-12-maths-300-objective-questions-bank-pdf" className={linkClass}>Maths</Link> and <Link to="/study-material/bseb-class-12-biology-300-objective-questions-bank-pdf" className={linkClass}>Biology</Link> 300-question banks.</li>
                    <li>Rehearse the written answers with the <Link to="/bihar-board/class-12" className={linkClass}>chapter-wise subjective questions</Link>.</li>
                    <li>Once the date sheet is out, put your first paper into the <Link to="/tools/board-revision-planner" className={linkClass}>revision planner</Link>.</li>
                </ul>
            </section>
        </>
    );
}

export default function ExamDates({ kind }) {
    const page = PAGES[kind];
    const url = `${SITE_URL}${page.path}`;

    return (
        <div className="min-h-screen bg-wash font-body selection:bg-sun selection:text-ink">
            <SEO
                title={`${page.seoTitle} | PrepOne`.length <= 62 ? `${page.seoTitle} | PrepOne` : page.seoTitle}
                description={page.seoDescription}
                canonicalUrl={url}
                ogType="article"
                schema={[
                    buildArticleSchema({
                        title: page.title,
                        description: page.seoDescription,
                        url,
                        datePublished: CHECKED,
                        dateModified: CHECKED,
                        authorName: 'Enevor Labs',
                        category: 'Exam dates',
                    }),
                    buildBreadcrumbSchema([
                        { name: 'Home', url: '/' },
                        { name: 'Study Hub', url: '/blog' },
                        { name: page.title, url: page.path },
                    ]),
                    buildFaqSchema(page.faqs.map(([q, a]) => ({ q, a }))),
                ]}
            />
            <Navbar />
            <main>
                <header className="graph-paper bg-brand pb-14 pt-28 text-white lg:pb-20 lg:pt-36">
                    <div className="mx-auto max-w-4xl px-4 sm:px-6">
                        <nav aria-label="Breadcrumb" className="mb-6 text-sm font-bold text-white/85">
                            <Link to="/blog" className="underline decoration-sun decoration-2 underline-offset-4 hover:text-sun">Study hub</Link>
                            <span className="mx-2 text-white/50">/</span>
                            <span>Exam dates</span>
                        </nav>
                        <h1 className="font-display lining-nums text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">{page.headline}</h1>
                        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">{page.answer}</p>
                        <p className="mt-5 text-sm font-bold text-white/80">By Enevor Labs. Checked against the source on <time dateTime={CHECKED}>{formatDate(CHECKED)}</time>.</p>
                    </div>
                </header>

                <div className="bg-white">
                    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-20">
                        {kind === 'cbse12' ? <CbseBody /> : <BsebBody />}

                        <section aria-labelledby="faq-h" className="mt-12 max-w-3xl">
                            <h2 id="faq-h" className="font-display text-2xl font-bold text-ink sm:text-3xl">Common questions</h2>
                            <dl className="mt-6 space-y-5">
                                {page.faqs.map(([q, a]) => (
                                    <div key={q}>
                                        <dt className="font-extrabold text-ink">{q}</dt>
                                        <dd className="mt-1 leading-relaxed text-ink/80">{a}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p className="mt-8 text-sm text-ink/70">
                                See also the <Link to={kind === 'cbse12' ? '/exams/bihar-board-class-12-exam-2027' : '/exams/cbse-class-12-date-sheet-2027'} className={linkClass}>{kind === 'cbse12' ? 'Bihar Board Class 12 exam 2027' : 'CBSE Class 12 date sheet 2027'}</Link> page, the <Link to="/tools/board-percentage-calculator" className={linkClass}>percentage calculator</Link> and the <Link to="/tools/theory-marks-needed-calculator" className={linkClass}>theory marks calculator</Link>.
                            </p>
                        </section>
                    </div>
                </div>

                <CtaBand
                    placement="exam_dates"
                    title={<>Practise like it is the <Hl>real paper</Hl>.</>}
                    body="Write a board answer on paper, upload a photo, and PrepOne gives you step marks against the CBSE or Bihar Board scheme in about a minute."
                    points={['Free to download', 'CBSE and Bihar Board', 'Android']}
                />
            </main>
            <Footer />
        </div>
    );
}
