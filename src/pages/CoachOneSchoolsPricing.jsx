import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Check } from 'lucide-react';
import Navbar from '../componenets/Navbar';
import Footer from '../componenets/Footer';
import SEO from '../componenets/SEO';
import { buildBreadcrumbSchema, buildFaqSchema, buildCoachOneSchoolsSchema } from '../componenets/Schema';
import { SectionHead, CtaBand, DemoLink } from '../componenets/coachone/ui';
import { ChapterNav, RuledPoints, FaqList } from '../componenets/coachone/schoolUi';
import { BTN_ON_TEAL, BTN_GHOST_ON_TEAL, BTN_TEAL } from '../componenets/coachone/tokens';
import useScrollReveal from '../componenets/coachone/useScrollReveal';
import useLenis from '../componenets/coachone/useLenis';
import {
    ADDONS, ANNUAL_DISCOUNT, AI_PAGE_RATE, BASE_INCLUDES, BASE_RATE, GST_RATE, MIN_MONTHLY_BILL, ONBOARDING_FEE, PILOT_DAYS, PILOT_STUDENTS,
    TIERS, WHATSAPP_QUOTA, planQuery, quote, rupees
} from '../data/schoolPricing';

// "CoachOne for Schools" pricing (/coachone/schools/pricing). Every number comes from src/data/schoolPricing.js.
// What a school gets for each line is what the school product does today; see the module list on /coachone/schools.

const PILOT = '/book-demo?for=school&pilot=1';
const yearly = (rate) => rate * (1 - ANNUAL_DISCOUNT);
const pct = Math.round(ANNUAL_DISCOUNT * 100);

const NAV = [['plans', 'Plans'], ['base', 'What the base includes'], ['calculator', 'Build your plan'], ['extras', 'Used and billed'], ['faq', 'Questions']];

const FAQS = [
    ['How much does CoachOne for Schools cost?', `The base price is ${rupees(BASE_RATE)} per student per month before GST, or ${rupees(yearly(BASE_RATE))} if you pay for the year upfront (${pct}% off). Modules such as certificates, online fee collection, reports and board prep are added per student on top. The minimum bill is ${rupees(MIN_MONTHLY_BILL)} a month. Use the calculator on this page to see the price for your school.`],
    ['What is included in the base price?', 'Student, parent and staff records, attendance and leave, fees and receipts, timetable and substitutions, exams and report cards, admissions, circulars, homework and parent messages, the school website, the parent app and the teacher app, with roles and an audit log. Certificates and ID cards, online fee collection, weekly reports and board prep are paid modules.'],
    ['How are students counted?', 'We count the students on your roll once a year, when you start or renew, and the price holds for the year. Alumni, transferred and left students do not count.'],
    ['Is GST included?', `No. Prices are before ${Math.round(GST_RATE * 100)}% GST, and the calculator shows the GST line and the total.`],
    ['Do the parent app and the teacher app cost extra?', 'No. Both apps are part of the base price for every school. They install to the home screen and carry your school’s name and logo.'],
    ['What does WhatsApp cost?', `Each school gets ${WHATSAPP_QUOTA} WhatsApp messages per student per month in the base price, such as fee receipts, fee reminders and absence alerts, where your school has switched WhatsApp on. Beyond that, and for promotional messages, messages are paid from your prepaid wallet. Push alerts in the apps are always free.`],
    ['What do online fee payments cost?', `Online fee collection is a module at ${rupees(ADDONS.find((a) => a.id === 'online').rate)} per student per month. Parents pay from the app through your own payment gateway account, so the gateway’s charges are between your school and the gateway. You can still record cash, UPI and cheque payments at the office without it.`],
    ['How is board prep charged, and AI checking of handwritten answers?', `Board prep is ${rupees(ADDONS.find((a) => a.id === 'boardprep').rate)} per student a month for students in board classes (Class 10 and 12 by default). It gives each of them MCQ practice, adaptive practice and smart revision, and gives teachers mock tests and board insights. Each handwritten answer page that the AI checks is ${rupees(AI_PAGE_RATE)}, paid from your prepaid wallet.`],
    ['Is there a minimum bill?', `Yes, ${rupees(MIN_MONTHLY_BILL)} a month before GST, so a very small school still gets support. Schools with about ${Math.ceil(MIN_MONTHLY_BILL / BASE_RATE)} students or more pay just their per-student price.`],
    ['Is there a setup fee?', `A one-time onboarding fee of ${rupees(ONBOARDING_FEE)} covers setting up your school and moving your student data in. It is waived when you pay for the year upfront.`],
    ['Can we try it first?', `Yes. Ask for a free ${PILOT_DAYS}-day pilot for up to ${PILOT_STUDENTS} students and we set it up with you. You can also book a 20-minute demo on a made-up school first.`],
];

function Tick() {
    return <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#01696f]" aria-hidden="true" />;
}

function HeroCard() {
    const rows = [
        ['Base price', `${rupees(BASE_RATE)} / student / month`],
        ['Paid for the year', `${rupees(yearly(BASE_RATE))} / student / month`],
        ['Minimum bill', `${rupees(MIN_MONTHLY_BILL)} / month`],
        ['Onboarding', `${rupees(ONBOARDING_FEE)}, free on yearly`],
        ['GST', `${Math.round(GST_RATE * 100)}% extra`],
    ];
    return (
        <div className="rounded-xl border border-[#053f43]/15 bg-white p-6 text-[#032b2e] shadow-xl shadow-[#032b2e]/25">
            <p className="text-xs font-bold uppercase tracking-wider text-[#01696f]">CoachOne for Schools at a glance</p>
            <dl className="mt-4 divide-y divide-[#cfe3e1]">
                {rows.map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-4 py-3">
                        <dt className="text-sm text-gray-600">{k}</dt>
                        <dd className="text-right text-base font-bold">{v}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

function Tiers({ onPick }) {
    return (
        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-3">
            {TIERS.map((t) => (
                <article key={t.id} className={`flex flex-col rounded-2xl bg-white p-7 ${t.popular ? 'border-2 border-[#01696f] shadow-xl' : 'border border-gray-200 shadow-sm'}`}>
                    {t.popular && <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-[#01696f]">Most schools start here</p>}
                    <h3 className="text-2xl font-bold text-[#032b2e]">{t.name}</h3>
                    <p className="mt-2 min-h-[2.5rem] text-sm leading-relaxed text-gray-600">{t.who}</p>
                    <p className="mt-4 text-4xl font-bold text-[#032b2e] tabular-nums">{rupees(t.rate)}<span className="text-sm font-normal text-gray-500"> / student / month</span></p>
                    <p className="mt-1.5 text-sm font-semibold text-[#01696f]">{rupees(yearly(t.rate))} a month when you pay for the year</p>
                    <ul className="mt-5 flex-grow space-y-2.5 text-sm text-gray-700">
                        {t.points.map((x) => <li key={x} className="flex items-start gap-2"><Tick /> {x}</li>)}
                    </ul>
                    <a href="#calculator" onClick={() => onPick(t)} className={`${BTN_TEAL} mt-7 w-full !px-4 !py-3 text-sm`}>
                        Price {t.name} for my school
                    </a>
                </article>
            ))}
        </div>
    );
}

const field = 'w-full rounded-xl border border-gray-300 bg-white px-3.5 py-3 text-sm text-gray-900 focus:border-[#01696f] focus:outline-none focus:ring-2 focus:ring-[#01696f]/30';

function Calculator({ modules, setModules }) {
    const [students, setStudents] = useState('500');
    const [board, setBoard] = useState('100');
    const [annual, setAnnual] = useState(true);

    const q = useMemo(() => quote({ students, boardStudents: board, modules, annual }), [students, board, modules, annual]);
    const toggle = (id) => setModules((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id]));
    const hasBoard = modules.includes('boardprep');
    const tierLabel = TIERS.find((t) => t.modules.length === modules.filter((m) => m !== 'boardprep').length && t.modules.every((m) => modules.includes(m)))?.name;

    return (
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor="calc-students" className="mb-1.5 block text-sm font-bold text-[#032b2e]">Students on your roll</label>
                        <input id="calc-students" type="number" min="1" max="100000" inputMode="numeric" value={students} onChange={(e) => setStudents(e.target.value)} className={field} />
                    </div>
                    <div>
                        <label htmlFor="calc-board" className="mb-1.5 block text-sm font-bold text-[#032b2e]">Students in board classes <span className="font-normal text-gray-500">(Class 10 and 12)</span></label>
                        <input id="calc-board" type="number" min="0" max="100000" inputMode="numeric" value={board} onChange={(e) => setBoard(e.target.value)} disabled={!hasBoard} className={`${field} disabled:bg-gray-100 disabled:text-gray-400`} />
                    </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Start from a plan">
                    <span className="mr-1 text-sm font-bold text-[#032b2e]">Start from</span>
                    {TIERS.map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => setModules((m) => [...t.modules, ...(m.includes('boardprep') ? ['boardprep'] : [])])}
                            className="rounded-lg border border-[#01696f]/40 px-3 py-1.5 text-sm font-bold text-[#01696f] transition-colors hover:bg-[#01696f]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#01696f]"
                        >
                            {t.name}
                        </button>
                    ))}
                </div>

                <fieldset className="mt-5">
                    <legend className="mb-2 text-sm font-bold text-[#032b2e]">Modules on top of the base</legend>
                    <ul className="border-b border-[#032b2e]/15">
                        {ADDONS.map((a) => (
                            <li key={a.id} className="border-t border-[#032b2e]/15">
                                <label className="flex cursor-pointer items-start gap-3 py-4">
                                    <input type="checkbox" checked={modules.includes(a.id)} onChange={() => toggle(a.id)} className="mt-1 h-4 w-4 rounded border-gray-300 text-[#01696f] focus:ring-[#01696f]" />
                                    <span className="min-w-0 flex-1">
                                        <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                                            <span className="font-bold text-[#032b2e]">{a.name}</span>
                                            <span className="text-sm font-bold text-[#01696f] tabular-nums">+{rupees(a.rate)} {a.perBoard ? '/ board-class student' : '/ student'} / month</span>
                                        </span>
                                        <span className="mt-1 block text-sm leading-relaxed text-gray-600">{a.text}</span>
                                    </span>
                                </label>
                            </li>
                        ))}
                    </ul>
                </fieldset>
            </div>

            <aside className="lg:col-span-5" aria-label="Your price">
                <div className="rounded-2xl border border-[#032b2e]/15 bg-white p-6 shadow-xl shadow-[#032b2e]/10 lg:sticky lg:top-24 sm:p-7">
                    <div role="group" aria-label="How you pay" className="grid grid-cols-2 gap-1 rounded-xl bg-[#eef6f5] p-1">
                        {[[false, 'Monthly'], [true, `Yearly, ${pct}% off`]].map(([val, label]) => (
                            <button
                                key={label}
                                type="button"
                                onClick={() => setAnnual(val)}
                                aria-pressed={annual === val}
                                className={`rounded-lg px-3 py-2.5 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#01696f] ${annual === val ? 'bg-[#01696f] text-white shadow-sm' : 'text-[#032b2e] hover:bg-white/70'}`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    <div aria-live="polite">
                        {q.students < 1 ? (
                            <p className="mt-6 text-sm text-gray-600">Enter the number of students to see the price.</p>
                        ) : (
                            <>
                                <p className="mt-6 text-sm text-gray-600">{tierLabel ? `${tierLabel} bundle` : 'Your plan'}, {rupees(q.students).slice(1)} students</p>
                                <p className="mt-1 text-4xl font-bold text-[#032b2e] tabular-nums">
                                    {rupees(q.annual ? q.perYear : q.monthly)}
                                    <span className="text-sm font-normal text-gray-500"> {q.annual ? 'a year' : 'a month'} + GST</span>
                                </p>
                                <p className="mt-1 text-sm font-semibold text-[#01696f]">
                                    {q.annual ? `${rupees(q.effectiveMonthly)} a month, ` : ''}{rupees(q.perStudent)} per student per month
                                </p>

                                <dl className="mt-5 divide-y divide-gray-100 text-sm">
                                    {q.lines.map((l) => (
                                        <div key={l.label} className="flex items-baseline justify-between gap-4 py-2">
                                            <dt className="text-gray-600">{l.label}<span className="block text-xs text-gray-400">{l.detail}</span></dt>
                                            <dd className={`font-semibold tabular-nums ${l.amount < 0 ? 'text-[#01696f]' : 'text-[#032b2e]'}`}>{l.amount < 0 ? '−' : ''}{rupees(Math.abs(l.amount))}</dd>
                                        </div>
                                    ))}
                                    {q.belowMinimum && (
                                        <div className="flex items-baseline justify-between gap-4 py-2">
                                            <dt className="text-gray-600">Minimum monthly bill<span className="block text-xs text-gray-400">applies below {rupees(MIN_MONTHLY_BILL)} a month</span></dt>
                                            <dd className="font-semibold tabular-nums text-[#032b2e]">{rupees(MIN_MONTHLY_BILL)}</dd>
                                        </div>
                                    )}
                                    <div className="flex items-baseline justify-between gap-4 py-2 font-bold text-[#032b2e]">
                                        <dt>Per month</dt>
                                        <dd className="tabular-nums">{rupees(q.monthly)}</dd>
                                    </div>
                                    {q.annual && (
                                        <div className="flex items-baseline justify-between gap-4 py-2">
                                            <dt className="text-gray-600">Year upfront, {pct}% off<span className="block text-xs text-gray-400">12 months × {rupees(q.monthly)} × {1 - ANNUAL_DISCOUNT}</span></dt>
                                            <dd className="font-semibold tabular-nums text-[#032b2e]">{rupees(q.perYear)}</dd>
                                        </div>
                                    )}
                                    <div className="flex items-baseline justify-between gap-4 py-2">
                                        <dt className="text-gray-600">Onboarding, one time<span className="block text-xs text-gray-400">{q.annual ? 'waived when you pay yearly' : 'waived if you pay yearly'}</span></dt>
                                        <dd className="font-semibold tabular-nums text-[#032b2e]">{q.annual ? <span><s className="text-gray-400">{rupees(ONBOARDING_FEE)}</s> {rupees(0)}</span> : rupees(ONBOARDING_FEE)}</dd>
                                    </div>
                                    <div className="flex items-baseline justify-between gap-4 py-2">
                                        <dt className="text-gray-600">GST {Math.round(GST_RATE * 100)}%</dt>
                                        <dd className="font-semibold tabular-nums text-[#032b2e]">{rupees(q.gst)}</dd>
                                    </div>
                                    <div className="flex items-baseline justify-between gap-4 py-3 text-base font-bold text-[#032b2e]">
                                        <dt>First invoice, with GST</dt>
                                        <dd className="tabular-nums">{rupees(q.total)}</dd>
                                    </div>
                                </dl>
                            </>
                        )}
                    </div>

                    <Link
                        to={q.students >= 1 ? planQuery({ students: q.students, boardStudents: q.boardStudents, modules, annual }) : '/book-demo?for=school'}
                        className={`${BTN_TEAL} mt-4 w-full !py-3.5 text-base`}
                    >
                        <Calendar className="mr-2 h-4 w-4" aria-hidden="true" />
                        Book a demo with this plan
                    </Link>
                    <Link to={PILOT} className="mt-3 flex items-center justify-center gap-1.5 text-sm font-bold text-[#01696f] underline-offset-4 hover:underline">
                        Or start a free {PILOT_DAYS}-day pilot <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <p className="mt-4 text-xs leading-relaxed text-gray-500">An estimate, not an invoice. We confirm the final price with you in the demo, before you pay anything.</p>
                </div>
            </aside>
        </div>
    );
}

export default function CoachOneSchoolsPricing() {
    useScrollReveal();
    useLenis();
    const [modules, setModules] = useState(['documents', 'online']);
    const pick = (t) => setModules((m) => [...t.modules, ...(m.includes('boardprep') ? ['boardprep'] : [])]);
    return (
        <div className="min-h-screen bg-white font-body selection:bg-[#01696f] selection:text-white">
            <SEO
                title="School ERP Pricing in India | CoachOne for Schools"
                description={`CoachOne for Schools pricing: from ${rupees(BASE_RATE)} per student per month. Pay only for the modules you use. Build your own plan, pay monthly or save ${pct}% yearly, and start with a free pilot.`}
                keywords="school ERP pricing India, school management software price per student, school software cost, school ERP price, school fee software price, school management system pricing, CoachOne for Schools pricing"
                canonicalUrl="https://enevorlabs.com/coachone/schools/pricing"
                schema={[
                    buildCoachOneSchoolsSchema(),
                    buildFaqSchema(FAQS),
                    buildBreadcrumbSchema([
                        { name: 'Home', url: '/' },
                        { name: 'CoachOne', url: '/coachone' },
                        { name: 'CoachOne for Schools', url: '/coachone/schools' },
                        { name: 'Pricing', url: '/coachone/schools/pricing' }
                    ])
                ]}
            />
            <Navbar />
            <main className="coachone">
                <section className="co-sheet overflow-hidden pt-28 pb-16 text-white lg:pt-36 lg:pb-24">
                    <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
                        <div className="lg:col-span-7">
                            <p className="mb-4 text-base font-bold text-[#ffd84d] co-fade">CoachOne for Schools pricing</p>
                            <h1 className="font-display text-[2.6rem] leading-[1.03] text-balance sm:text-5xl lg:text-[3.6rem] co-fade" style={{ '--d': '100ms' }}>
                                One price per student. Add only the modules you use.
                            </h1>
                            <p className="mt-6 max-w-xl text-lg leading-relaxed text-teal-50/90 co-fade" style={{ '--d': '250ms' }}>
                                The base price covers records, attendance, fees, timetable, exams and report cards, admissions, circulars, the school website and a parent app and teacher app for every family. Certificates, online fee payment, weekly reports and board prep are added per student, only if you want them.
                            </p>
                            <div className="mt-8 flex flex-col gap-3 sm:flex-row co-fade" style={{ '--d': '400ms' }}>
                                <a href="#calculator" className={BTN_ON_TEAL}>Build your plan</a>
                                <DemoLink location="schools_pricing_hero" to={PILOT} className={BTN_GHOST_ON_TEAL}>
                                    Start a free pilot <ArrowRight className="ml-2 h-4 w-4" />
                                </DemoLink>
                            </div>
                        </div>
                        <div className="lg:col-span-5 co-rise"><HeroCard /></div>
                    </div>
                </section>

                <ChapterNav items={NAV} />

                <section id="plans" className="scroll-mt-16 bg-[#f3f6f4] py-20 lg:py-28">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <SectionHead title="Three ways to start">
                            Prices are per student per month, before GST. Pay for the year upfront and take {pct}% off. These are the same modules as in the calculator below, so you can start from one of them and change it.
                        </SectionHead>
                        <Tiers onPick={pick} />
                        <p className="mt-8 max-w-3xl rounded-xl border border-[#cfe3e1] bg-white p-5 text-sm leading-relaxed text-[#032b2e]">
                            <strong>Worked example:</strong> a school of 500 students on Standard pays 500 × {rupees(6)} = {rupees(3000)} a month before GST. Paid for the year, that is {rupees(30600)} (12 months at {pct}% off) plus GST, with no onboarding fee.
                        </p>
                    </div>
                </section>

                <section id="base" className="scroll-mt-16 bg-white py-20 lg:py-28">
                    <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
                        <div className="lg:col-span-4">
                            <div className="lg:sticky lg:top-24">
                                <SectionHead title={`What the ${rupees(BASE_RATE)} base price includes`}>
                                    Everything a school office uses every day, with no module-by-module charges for the basics.
                                </SectionHead>
                                <p className="mt-8 text-sm text-gray-600">See each screen on the <Link to="/coachone/schools" className="font-bold text-[#01696f] underline underline-offset-4">CoachOne for Schools page</Link>.</p>
                            </div>
                        </div>
                        <div className="lg:col-span-8">
                            <RuledPoints cols={2} points={BASE_INCLUDES} />
                            <h3 className="mt-14 font-display text-2xl text-[#032b2e]">Paid modules, per student per month</h3>
                            <ul className="mt-4 border-b border-[#032b2e]/15">
                                {ADDONS.map((a) => (
                                    <li key={a.id} className="grid gap-x-8 gap-y-1 border-t border-[#032b2e]/15 py-5 md:grid-cols-12">
                                        <h4 className="font-bold text-[#032b2e] md:col-span-4">{a.name}</h4>
                                        <p className="text-[0.95rem] leading-relaxed text-gray-600 md:col-span-6">{a.text}</p>
                                        <p className="font-bold tabular-nums text-[#01696f] md:col-span-2 md:text-right">+{rupees(a.rate)}{a.perBoard ? ' *' : ''}</p>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-3 text-xs text-gray-500">* Billed only for students in board classes (Class 10 and 12 by default).</p>
                        </div>
                    </div>
                </section>

                <section id="calculator" className="scroll-mt-16 bg-[#f3f6f4] py-20 lg:py-28">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <SectionHead title="Build your own plan">
                            Enter your number of students, tick the modules you want and see the monthly and yearly price with GST. Nothing is sent anywhere until you ask for a demo.
                        </SectionHead>
                        <Calculator modules={modules} setModules={setModules} />
                    </div>
                </section>

                <section id="extras" className="scroll-mt-16 bg-white py-20 lg:py-28">
                    <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
                        <div className="lg:col-span-4">
                            <div className="lg:sticky lg:top-24">
                                <SectionHead title="What is billed by use, and what is not">
                                    The per-student price is the bill. A few things depend on how much your school uses them, and we show each before you switch it on.
                                </SectionHead>
                            </div>
                        </div>
                        <div className="lg:col-span-8">
                            <RuledPoints cols={2} points={[
                                ['WhatsApp messages', `${WHATSAPP_QUOTA} messages per student per month are in the base price, where your school has switched WhatsApp on. More, and promotional messages, are paid from your prepaid wallet.`],
                                ['AI checking of handwritten answers', `${rupees(AI_PAGE_RATE)} per page checked, paid from your prepaid wallet, for schools with board prep.`],
                                ['Online payment gateway', 'Parents pay through your own gateway account, so its charges are between your school and the gateway.'],
                                ['Push alerts', 'Alerts in the parent app and the teacher app are free, with no per-message charge.'],
                                ['Student count', 'We count the students on your roll once a year, when you start or renew. The price holds for the year.'],
                                ['Minimum, onboarding and GST', `Minimum bill ${rupees(MIN_MONTHLY_BILL)} a month. Onboarding ${rupees(ONBOARDING_FEE)} one time, waived on yearly billing. Prices are before ${Math.round(GST_RATE * 100)}% GST.`],
                            ]} />
                        </div>
                    </div>
                </section>

                <section id="faq" className="scroll-mt-16 bg-[#f3f6f4] py-20 lg:py-28">
                    <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
                        <div className="lg:col-span-4">
                            <div className="lg:sticky lg:top-24"><SectionHead title="School software pricing: your questions" /></div>
                        </div>
                        <div className="lg:col-span-8"><FaqList faqs={FAQS} /></div>
                    </div>
                </section>

                <CtaBand
                    location="schools_pricing_final"
                    demoTo="/book-demo?for=school"
                    title="See the price for your school, and the product."
                    body="In 20 minutes we show the morning brief, attendance, fees and both apps on a made-up school, and confirm the price for your number of students."
                />
            </main>
            <Footer />
        </div>
    );
}
