import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { DemoLink } from './ui';
import { BTN_TEAL } from './tokens';
import { AI_PAGE_RATE, recommendPlan } from '../../data/coachonePlans';

// "Which plan fits my institute, and what will a month cost?" The starting values give a worked example,
// so the prerendered page already shows an answer.
const rupees = (n) => `₹${Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

function Field({ id, label, hint, value, onChange }) {
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-bold text-[#032b2e]">{label}</label>
            <input
                id={id}
                type="number"
                inputMode="numeric"
                min="0"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#cfe3e1] bg-white px-4 py-3 text-base text-[#032b2e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01696f]"
            />
            <p className="mt-1.5 text-xs text-gray-600">{hint}</p>
        </div>
    );
}

export default function PlanFinder() {
    const [students, setStudents] = useState('150');
    const [batches, setBatches] = useState('6');
    const [pages, setPages] = useState('400');
    const used = useRef(false);

    const change = (set) => (v) => {
        set(v);
        if (!used.current) {
            used.current = true;
            try {
                window.gtag?.('event', 'coachone_plan_finder_use');
            } catch {
                // analytics may be blocked
            }
        }
    };

    const r = recommendPlan({ students, batches, pages });

    return (
        <section className="bg-white py-20 lg:py-28" aria-labelledby="plan-finder-title">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <h2 id="plan-finder-title" className="font-display text-3xl text-[#032b2e] md:text-4xl">What would you pay for your institute?</h2>
                <p className="mt-3 max-w-2xl text-lg text-gray-700">Enter your numbers. We show the smallest plan that fits and the cost of one month.</p>

                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <div className="space-y-5">
                        <Field id="pf-students" label="Students" hint="Active students across all batches." value={students} onChange={change(setStudents)} />
                        <Field id="pf-batches" label="Batches" hint="Optional. Starter allows 5 and Growth allows 15." value={batches} onChange={change(setBatches)} />
                        <Field id="pf-pages" label="Answer pages checked by AI each month" hint={`Billed at ${rupees(AI_PAGE_RATE)} a page. Enter 0 if you will not use AI checking.`} value={pages} onChange={change(setPages)} />
                    </div>

                    <div className="rounded-2xl border border-[#cfe3e1] bg-[#eef6f5] p-7" aria-live="polite">
                        {!r && <p className="text-base text-[#032b2e]">Enter the number of students to see a plan.</p>}
                        {r?.enterprise && (
                            <>
                                <p className="text-xs font-bold uppercase tracking-wider text-[#01696f]">Enterprise</p>
                                <p className="mt-2 text-2xl font-bold text-[#032b2e]">Custom price for {r.students} students</p>
                                <p className="mt-3 text-sm leading-relaxed text-gray-700">Above 500 students we price the plan with you. AI checking stays at {rupees(AI_PAGE_RATE)} a page.</p>
                                <DemoLink location="coachone_pricing_finder" className={`${BTN_TEAL} mt-6`}>Talk to us</DemoLink>
                            </>
                        )}
                        {r && !r.enterprise && (
                            <>
                                <p className="text-xs font-bold uppercase tracking-wider text-[#01696f]">Your plan</p>
                                <p className="mt-2 text-3xl font-bold text-[#032b2e]">{r.plan.name} <span className="text-lg font-normal text-gray-600">{rupees(r.plan.monthly)} a month</span></p>
                                <dl className="mt-5 divide-y divide-[#cfe3e1] text-sm">
                                    <div className="flex justify-between gap-4 py-2.5"><dt className="text-gray-700">{r.plan.name} plan</dt><dd className="font-bold text-[#032b2e]">{rupees(r.plan.monthly)}</dd></div>
                                    <div className="flex justify-between gap-4 py-2.5"><dt className="text-gray-700">AI checking, {r.pages} pages × {rupees(AI_PAGE_RATE)}</dt><dd className="font-bold text-[#032b2e]">{rupees(r.aiCost)}</dd></div>
                                    <div className="flex justify-between gap-4 py-3"><dt className="font-bold text-[#032b2e]">This month</dt><dd className="text-xl font-bold text-[#032b2e]">{rupees(r.total)}</dd></div>
                                </dl>
                                <p className="mt-3 text-xs leading-relaxed text-gray-600">
                                    {r.plan.name} covers up to {r.plan.students} students, {Number.isFinite(r.plan.batches) ? `${r.plan.batches} batches` : 'unlimited batches'} and {r.plan.admins} teachers or admins. Prices are per month.
                                </p>
                                <DemoLink location="coachone_pricing_finder" className={`${BTN_TEAL} mt-6`}>Book a 20-minute demo</DemoLink>
                            </>
                        )}
                    </div>
                </div>

                <p className="mt-8 text-sm text-gray-600">
                    Running a school, not a coaching institute? School software is priced per student. See <Link to="/coachone/schools/pricing" className="font-bold text-[#01696f] underline underline-offset-4">CoachOne for Schools pricing</Link>.
                </p>
            </div>
        </section>
    );
}
