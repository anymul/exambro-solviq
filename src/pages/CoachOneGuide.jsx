import { Link } from 'react-router-dom';
import { Check, Minus, ClipboardCheck, BarChart3, MessageCircle, Users, Globe, FileText, Wallet, CalendarCheck } from 'lucide-react';
import Navbar from '../componenets/Navbar';
import Footer from '../componenets/Footer';
import SEO from '../componenets/SEO';
import { buildBreadcrumbSchema, buildFaqSchema, buildCoachOneSaasSchema, SITE_URL } from '../componenets/Schema';
import { PageHero, SectionHead, IconGrid, CtaBand } from '../componenets/coachone/ui';
import { BTN_TEAL } from '../componenets/coachone/tokens';
import { PRICING_COMPARISON_GROUPS } from '../data/coachonePricing';
import PlanFinder from '../componenets/coachone/PlanFinder';

// Three CoachOne search-intent pages: pricing, "coaching institute management software", and CoachOne vs
// Excel and WhatsApp. Every claim comes from what the CoachOne pages already state about the product.

const PLANS = [
    { name: 'Starter', price: '₹999', who: 'Individual teachers and small single-branch coaching classes.', limit: 'Up to 75 students, 5 batches, 2 admins',
      points: ['Unlimited MCQ tests and DPP', 'Student and batch management', 'Student portal and attendance', 'Institute microsite and leads', 'Standard support'] },
    { name: 'Growth', price: '₹1,999', who: 'Expanding coaching centres with several batches and teachers.', limit: 'Up to 200 students, 15 batches, 5 admins', popular: true,
      points: ['WhatsApp parent reports', 'Chapter and topic mistake analysis', 'At-risk student detection', 'AI test generation and practice', 'Lead CRM and local SEO booster'] },
    { name: 'Scale', price: '₹4,499', who: 'Established academies across many batches and branches.', limit: 'Up to 500 students, unlimited batches, 15 admins',
      points: ['Custom branding and multiple branches', 'Advanced+ analytics and insights', 'Automated performance insights', 'Dedicated onboarding', 'Priority support and limited API'] },
    { name: 'Enterprise', price: 'Custom', who: 'Premier coaching networks with 500+ students and custom setups.', limit: '500+ students, unlimited batches, custom admins',
      points: ['Full API access', 'Custom branding and multiple branches', 'Dedicated account manager'] },
];

const PAGES = {
    pricing: {
        path: '/coachone/pricing',
        crumb: 'Pricing',
        seoTitle: 'CoachOne Pricing: Plans from ₹999 a Month',
        seoDescription: 'CoachOne plans start at ₹999 a month for 75 students. AI handwritten copy checking is ₹1.50 a page on every plan. Compare Starter, Growth, Scale and Enterprise.',
        eyebrow: 'CoachOne pricing',
        title: 'Plans from ₹999 a month. AI copy checking at ₹1.50 a page.',
        sub: 'Four plans by institute size. Unlimited MCQ tests, the 1 lakh+ question bank and the student portal come with every plan.',
        faqs: [
            ['How much does CoachOne cost?', 'CoachOne has four plans: Starter at ₹999 a month for up to 75 students, Growth at ₹1,999 a month for up to 200, Scale at ₹4,499 a month for up to 500, and a custom Enterprise plan for 500+ students.'],
            ['How is AI handwritten copy checking billed?', 'AI evaluation costs ₹1.50 per page on every plan, and you are billed only for the answer pages that are checked.'],
            ['What is included in every plan?', 'Student and batch management, attendance, the student portal, unlimited MCQ tests and DPP, the question bank of 1 lakh+ verified questions, test scheduling, subjective tests, step-wise AI marking with teacher review and override, and an institute microsite.'],
            ['Which plan has WhatsApp parent reports?', 'Automated parent reports on WhatsApp start with the Growth plan. Starter has basic student reports.'],
            ['Can I try it first?', 'Yes. Book a 20-minute demo and we build a paper for your own class and subject, so you see the product on your syllabus.'],
        ],
    },
    software: {
        path: '/coachone/coaching-institute-management-software',
        crumb: 'Coaching institute management software',
        seoTitle: 'Coaching Institute Management Software | CoachOne',
        seoDescription: 'CoachOne runs a coaching institute in one place: students and batches, attendance, tests, AI copy checking, parent reports, fees, admissions and your website.',
        eyebrow: 'Coaching institute management software',
        title: 'Run the whole coaching institute from one place.',
        sub: 'Students, batches and attendance. Tests and AI copy checking. Parent reports on WhatsApp. Fees, admissions and your institute website.',
        faqs: [
            ['What does coaching institute management software do?', 'It replaces the notebooks, spreadsheets and chat groups that run a coaching institute: who is in which batch, who attended, which test was taken, how each student did, what parents were told, who has paid, and which enquiries are still open.'],
            ['What can CoachOne manage?', 'Students, batches and attendance; test papers from a 1 lakh+ question bank; AI checking of handwritten answers; student and chapter-level analytics; WhatsApp parent reports; fee collection with receipts; an admissions pipeline; and an institute microsite.'],
            ['How do students take tests?', 'Students join your batch on the PrepOne app with one batch code. Tests can also be printed from CoachOne for the classroom.'],
            ['Who is it for?', 'Individual teachers and small classes up to large academies and multi-branch networks. The Starter plan covers up to 75 students.'],
            ['How much does it cost?', 'From ₹999 a month, plus ₹1.50 per page for AI copy checking. See the pricing page for every plan.'],
        ],
    },
    compare: {
        path: '/coachone/vs-excel-and-whatsapp',
        crumb: 'CoachOne vs Excel and WhatsApp',
        seoTitle: 'CoachOne vs Excel and WhatsApp for Coaching Institutes',
        seoDescription: 'How a coaching institute runs tests, marking, parent updates, fees and enquiries with Excel and WhatsApp, and what changes with CoachOne.',
        eyebrow: 'CoachOne vs Excel and WhatsApp',
        title: 'Excel and WhatsApp work until the batch gets big.',
        sub: 'Most institutes start with a spreadsheet and a chat group. Here is where that stops working, and what CoachOne does instead.',
        faqs: [
            ['Is Excel and WhatsApp enough for a small coaching class?', 'For a handful of students, yes. The strain starts with several batches: test papers are rebuilt by hand, marking runs behind, parents wait for results, and fee and enquiry records live in different places.'],
            ['Can I keep using WhatsApp with CoachOne?', 'Yes. CoachOne sends parent report cards and fee receipts on WhatsApp, so parents keep using the app they already have.'],
            ['Do I have to move my existing data?', 'Book a demo and we show how students and batches are set up. Students join a batch on the PrepOne app with one batch code.'],
            ['Is CoachOne worth ₹999 a month?', 'It depends on your hours. If teachers spend weekends marking 200+ answer copies, AI checking at ₹1.50 a page plus teacher review can change that, and the plan price includes the student portal and unlimited MCQ tests.'],
        ],
    },
};

const MODULES = [
    { icon: Users, title: 'Students, batches and attendance', text: 'Student and batch management, daily attendance, and a student portal on every plan.' },
    { icon: FileText, title: 'Test papers and question bank', text: 'Build CBSE, state board, JEE and NEET papers from 1 lakh+ verified questions, with a marking scheme and your branding.' },
    { icon: ClipboardCheck, title: 'AI handwritten copy checking', text: 'Step-wise marking against your rubric at ₹1.50 a page, with teacher review and override.', to: '/ai-evaluation' },
    { icon: BarChart3, title: 'Student and batch analytics', text: 'See which step lost marks, which questions a whole batch got wrong, and which earlier-class topics are weak.', to: '/student-analytics' },
    { icon: MessageCircle, title: 'WhatsApp parent reports', text: 'A report card with marks, rank and weak topics reaches each parent the same evening.' },
    { icon: Wallet, title: 'Fee collection', text: 'Collect fees and send WhatsApp receipts, with dues in one place.', to: '/institute-operations' },
    { icon: CalendarCheck, title: 'Admissions pipeline', text: 'Track every enquiry from New to Contacted, Demo Class, Follow-up and Admitted, with staff assignment.', to: '/institute-operations' },
    { icon: Globe, title: 'Institute website and reviews', text: 'A mobile-ready microsite with faculty, toppers and fees, plus a way to ask happy parents for a Google review.', to: '/institute-operations' },
];

const COMPARE_ROWS = [
    ['Making a test paper', 'Copy questions into a document, fix formulas by hand, rebuild for each batch.', 'Pick class and chapters, set marks, and get a print-ready paper with the marking scheme from a 1 lakh+ question bank.'],
    ['Checking answer copies', 'Teachers mark 200+ copies on weekends. After the first 40, marking gets hurried and feedback stops.', 'Students upload photos of answer sheets. CoachOne awards step marks against your rubric, and teachers review and adjust.'],
    ['Knowing why a student lost marks', 'A student scores 52/100 and nobody has time to find out why.', 'Every test shows the step that lost marks, the questions the whole batch got wrong, and weak earlier-class topics.'],
    ['Telling parents', 'Parents wait weeks for results and bring their questions to the parent meeting.', 'A report card with marks, rank and weak topics goes to each parent on WhatsApp the same evening.'],
    ['Fees and receipts', 'A fee sheet that one person updates, and receipts typed or photographed one by one.', 'Fees tracked in one place, with WhatsApp receipts.'],
    ['Enquiries and admissions', 'Enquiries scattered across calls, chats and notebooks.', 'One pipeline from New to Admitted, with follow-ups and staff assignment.'],
];

function Cell({ v }) {
    if (v === true) return <Check className="mx-auto h-4 w-4 text-[#01696f]" aria-label="Included" />;
    if (v === false) return <Minus className="mx-auto h-4 w-4 text-gray-300" aria-label="Not included" />;
    return <span className="text-xs font-bold text-[#032b2e]">{v}</span>;
}

function HeroCard({ kind }) {
    const lines = {
        pricing: [['Starter', '₹999 / month'], ['Growth', '₹1,999 / month'], ['Scale', '₹4,499 / month'], ['AI copy checking', '₹1.50 / page']],
        software: [['Students and batches', 'Included'], ['Tests, 1 lakh+ questions', 'Included'], ['AI copy checking', '₹1.50 / page'], ['Parent reports on WhatsApp', 'Growth plan and up']],
        compare: [['Marking 200 copies', 'Weekend of work'], ['With CoachOne', 'Step marks, teacher reviews'], ['Parent report', 'Same evening, WhatsApp'], ['From', '₹999 / month']],
    }[kind];
    return (
        <div className="rounded-xl border border-[#053f43]/15 bg-white p-6 text-[#032b2e] shadow-xl shadow-[#032b2e]/25">
            <p className="text-xs font-bold uppercase tracking-wider text-[#01696f]">CoachOne at a glance</p>
            <dl className="mt-4 divide-y divide-[#cfe3e1]">
                {lines.map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-4 py-3">
                        <dt className="text-sm text-gray-600">{k}</dt>
                        <dd className="text-base font-bold">{v}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

function PricingBody() {
    return (
        <>
            <section className="bg-white py-20 lg:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHead title="Pick the plan for your institute size">Prices are per month. AI handwritten evaluation is billed separately at ₹1.50 per page checked, on every plan.</SectionHead>
                    <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">
                        {PLANS.map((p) => (
                            <article key={p.name} className={`flex flex-col rounded-2xl bg-white p-7 shadow-sm ${p.popular ? 'border-2 border-[#01696f] shadow-xl' : 'border border-gray-200'}`}>
                                {p.popular && <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-[#01696f]">Most popular for institutes</p>}
                                <h3 className="text-2xl font-bold text-[#0F172A]">{p.name}</h3>
                                <p className="mt-2 min-h-[2.5rem] text-xs leading-relaxed text-gray-600">{p.who}</p>
                                <p className="mt-4 text-4xl font-bold text-[#0F172A]">{p.price}{p.price !== 'Custom' && <span className="text-sm font-normal text-gray-500"> / month</span>}</p>
                                <p className="mt-2 text-xs font-semibold text-[#01696f]">{p.limit}</p>
                                <ul className="mt-5 flex-grow space-y-2.5 text-sm text-gray-700">
                                    {p.points.map((x) => (
                                        <li key={x} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#01696f]" aria-hidden="true" /> {x}</li>
                                    ))}
                                </ul>
                                <Link to="/book-demo?for=coaching" className={`${BTN_TEAL} mt-7 w-full !px-4 !py-3 text-sm`}>{p.name === 'Enterprise' ? 'Talk to us' : `Choose ${p.name}`}</Link>
                            </article>
                        ))}
                    </div>
                    <p className="mt-8 max-w-3xl rounded-xl border border-[#cfe3e1] bg-[#eef6f5] p-5 text-sm leading-relaxed text-[#032b2e]">
                        <strong>Worked example:</strong> a Growth-plan institute that has 400 answer pages checked in a month pays ₹1,999 + 400 × ₹1.50 = ₹2,599 for that month.
                    </p>
                </div>
            </section>

            <PlanFinder />

            <section className="bg-[#eef6f5] py-20 lg:py-28">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHead title="Every feature, plan by plan" />
                    <div className="mt-10 overflow-x-auto rounded-2xl border border-[#cfe3e1] bg-white">
                        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
                            <caption className="sr-only">CoachOne plan comparison</caption>
                            <thead className="bg-[#032b2e] text-white">
                                <tr>
                                    <th scope="col" className="px-4 py-3">Feature</th>
                                    {PLANS.map((p) => <th key={p.name} scope="col" className="px-4 py-3 text-center">{p.name}</th>)}
                                </tr>
                            </thead>
                            {PRICING_COMPARISON_GROUPS.map((g) => (
                                <tbody key={g.category}>
                                    <tr><th colSpan={5} scope="colgroup" className="bg-[#eef6f5] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#01696f]">{g.category}</th></tr>
                                    {g.rows.map((r) => (
                                        <tr key={r.feature} className="border-t border-[#e3eeed]">
                                            <th scope="row" className="px-4 py-2.5 font-semibold text-[#032b2e]">{r.feature}</th>
                                            {['starter', 'growth', 'scale', 'enterprise'].map((k) => <td key={k} className="px-4 py-2.5 text-center"><Cell v={r[k]} /></td>)}
                                        </tr>
                                    ))}
                                </tbody>
                            ))}
                        </table>
                    </div>
                </div>
            </section>
        </>
    );
}

function SoftwareBody() {
    return (
        <>
            <IconGrid
                title="Eight jobs, one system"
                intro="Each one replaces a notebook, a spreadsheet or a chat group."
                items={MODULES}
                cols="lg:grid-cols-4"
            />
            <section className="bg-[#eef6f5] py-16">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <h2 className="font-display text-3xl text-[#032b2e]">How students join</h2>
                    <p className="mt-4 text-lg leading-relaxed text-gray-700">Students join your batch on the PrepOne app with one batch code. Tests, results and weak-topic reports then follow each student, while you see the whole batch in CoachOne.</p>
                    <p className="mt-6 flex flex-wrap gap-4 text-sm font-bold">
                        <Link to="/coachone/pricing" className="text-[#01696f] underline underline-offset-4">See pricing</Link>
                        <Link to="/coachone/vs-excel-and-whatsapp" className="text-[#01696f] underline underline-offset-4">CoachOne vs Excel and WhatsApp</Link>
                        <Link to="/test-management" className="text-[#01696f] underline underline-offset-4">The test studio</Link>
                    </p>
                </div>
            </section>
        </>
    );
}

function CompareBody() {
    return (
        <section className="bg-white py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHead title="Job by job">Where a spreadsheet and a chat group start to strain, and what CoachOne does for the same job.</SectionHead>
                <div className="mt-10 overflow-x-auto rounded-2xl border border-[#cfe3e1]">
                    <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                        <caption className="sr-only">Excel and WhatsApp compared with CoachOne, job by job</caption>
                        <thead className="bg-[#032b2e] text-white">
                            <tr><th scope="col" className="px-4 py-3">The job</th><th scope="col" className="px-4 py-3">A typical Excel and WhatsApp setup</th><th scope="col" className="px-4 py-3">CoachOne</th></tr>
                        </thead>
                        <tbody>
                            {COMPARE_ROWS.map(([job, a, b]) => (
                                <tr key={job} className="border-t border-[#e3eeed] align-top odd:bg-[#f7fbfa]">
                                    <th scope="row" className="px-4 py-3 font-bold text-[#032b2e]">{job}</th>
                                    <td className="px-4 py-3 text-gray-700">{a}</td>
                                    <td className="px-4 py-3 text-[#032b2e]">{b}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="mt-6 text-sm text-gray-600">Spreadsheets and chat groups are free and familiar, and for one small batch they are fine. CoachOne starts at ₹999 a month for up to 75 students. See <Link to="/coachone/pricing" className="font-bold text-[#01696f] underline underline-offset-4">pricing</Link>.</p>
            </div>
        </section>
    );
}

export default function CoachOneGuide({ kind }) {
    const page = PAGES[kind];
    const url = `${SITE_URL}${page.path}`;
    return (
        <div className="min-h-screen bg-white font-body selection:bg-[#01696f] selection:text-white">
            <SEO
                title={page.seoTitle}
                description={page.seoDescription}
                canonicalUrl={url}
                schema={[
                    ...(kind === 'pricing' ? [buildCoachOneSaasSchema()] : []),
                    buildBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'CoachOne', url: '/coachone' }, { name: page.crumb, url: page.path }]),
                    buildFaqSchema(page.faqs.map(([q, a]) => ({ q, a }))),
                ]}
            />
            <Navbar />
            <main className="coachone">
                <PageHero eyebrow={page.eyebrow} title={page.title} sub={page.sub} location={`coachone_${kind}_hero`} visual={<HeroCard kind={kind} />} />
                {kind === 'pricing' && <PricingBody />}
                {kind === 'software' && <SoftwareBody />}
                {kind === 'compare' && <CompareBody />}

                <section className="bg-white py-16">
                    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                        <h2 className="font-display text-3xl text-[#032b2e]">Common questions</h2>
                        <dl className="mt-8 space-y-6">
                            {page.faqs.map(([q, a]) => (
                                <div key={q}>
                                    <dt className="font-bold text-[#032b2e]">{q}</dt>
                                    <dd className="mt-1 leading-relaxed text-gray-700">{a}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </section>

                <CtaBand location={`coachone_${kind}_final`} title="See it on your own syllabus." body="In 20 minutes we build a paper for your class and subject, so you see CoachOne on your institute's work." />
            </main>
            <Footer />
        </div>
    );
}
