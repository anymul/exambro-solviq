import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Link, useLocation } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { Calendar, Check, CheckCircle2 } from 'lucide-react';
import Navbar from '../componenets/Navbar';
import Footer from '../componenets/Footer';
import SEO from '../componenets/SEO';
import { buildBreadcrumbSchema } from '../componenets/Schema';
import { PILOT_DAYS, PILOT_STUDENTS, readPlan, rupees } from '../data/schoolPricing';
import { submitDemoRequest } from '../services/demoRequests';
import schoolShot from '../assets/schools/school-morning-brief.webp';
import coachingShot from '../assets/coachone/dashboard-home.webp';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'A4vZc8WfHhQoTWGyoYVXZ';

// Google Ads "Submit lead form" conversion (conversion ID / label).
const LEAD_CONVERSION = 'AW-18339761180/xvhlCP2iqcwdEJyYiqlE';

const INPUT = 'w-full bg-white border border-gray-300 px-3.5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#01696f]/30 focus:border-[#01696f] transition-colors text-gray-900 placeholder-gray-400 text-base';
const LABEL = 'block text-sm font-bold text-[#032b2e] mb-1.5';

// The two kinds of customer the demo is for. The page opens on schools (what the prerendered page says, and where the Google Ads send people)
// and switches to coaching institutes once the browser has loaded with ?for=coaching or ?type=coaching, which is what coaching pages and
// links shared with institutes carry.
const AUDIENCES = {
    coaching: {
        label: 'coaching institute',
        formName: 'CoachOne demo request',
        eyebrow: 'Book a demo',
        title: 'See CoachOne on your own question papers.',
        lede: 'A 20-minute live session with your subjects, your board and your batch size. No sales pressure.',
        bullets: [
            'A real handwritten answer sheet, checked live',
            'The batch report and WhatsApp report card it produces',
            'A price for your student count: Starter is ₹999 a month for up to 75 students',
            'A rollout plan for your teachers, if you want to go ahead'
        ],
        footnote: 'Prefer to test first? Ask us for a free pilot on your own batch papers.',
        shot: {
            src: coachingShot,
            alt: 'CoachOne dashboard for an institute showing collected fees, pending fees, active students, running batches, and alerts',
            caption: 'The CoachOne dashboard for an institute.'
        },
        formTitle: 'Tell us about your institute',
        formLede: 'We will tailor the demo to your streams and batch schedule.',
        nameLabel: 'Institute Name',
        studentsLabel: 'Number of Active Students',
        students: [
            ['Under 75 (Starter)', 'Up to 75 Students (Starter)'],
            ['75 - 200 (Growth)', '75 - 200 Students (Growth)'],
            ['200 - 500 (Scale)', '200 - 500 Students (Scale)'],
            ['500+ (Enterprise)', '500+ Students (Enterprise)']
        ],
        button: 'Schedule Live Walkthrough'
    },
    school: {
        label: 'school',
        formName: 'CoachOne for Schools demo request',
        eyebrow: 'CoachOne for Schools',
        title: 'Book a free 20-minute demo for your school.',
        lede: 'A 20-minute live session on a demo school, with your board, your classes and your questions. No sales pressure.',
        bullets: [
            'The morning brief, live: who is away, which lessons need cover, who has been absent for days',
            'A register, a fee collection and a report card, start to finish',
            'The parent app and the teacher app on a real phone',
            'A quote for your number of students and the modules you want'
        ],
        footnote: 'Want to start small? Tell us which module you would try first, such as attendance or fees.',
        shot: {
            src: schoolShot,
            alt: 'CoachOne morning brief for a school: a period with no cover, marks sheets that are late, and fees collected yesterday',
            caption: 'The morning brief, shown on a demo school.'
        },
        // On phones the form comes before the page heading, so it leads with the offer; on wider screens the heading beside it already says so.
        formTitle: 'Book a free 20-minute demo',
        formTitleWide: 'Tell us about your school',
        formLede: 'Five quick details. We will call you to fix a time.',
        nameLabel: 'School Name',
        studentsLabel: 'Number of Students',
        students: [
            ['Less than 500', 'Less than 500 students'],
            ['500 - 800', '500 - 800 students'],
            ['800 - 1,500', '800 - 1,500 students'],
            ['1,500+', '1,500+ students']
        ],
        button: 'Book My School Demo'
    }
};

// The student band in the form that holds a number of students from the calculator.
const bandFor = (n) => (n < 500 ? 'Less than 500' : n <= 800 ? '500 - 800' : n <= 1500 ? '800 - 1,500' : '1,500+');

const ROLES = ['Principal', 'Owner', 'Teacher'];

// CoachOne for Schools is sold to private schools, so school names that mark a government school get a note instead of a booking.
// Words match at the start of a word, so "Madhuban" or "Rajkumar" still pass; "madh" only blocks as a whole word.
const GOVT_WORDS = /\b(raj(a)?k(i|ee)y\w*|u(chc?h|cch)\w*|madhy\w*|madh|gov|govt|government|sarkari|utkramit\w*|prath(a)?mik|kendriya|navodaya|middle[\s-]*school)\b/i;
const GOVT_WORDS_HINDI = /(सरकारी|राजकीय|उच्च|मध्य|उत्क्रमित|प्राथमिक|केन्द्रीय|केंद्रीय|नवोदय)/;
const isGovtSchool = (name = '') => GOVT_WORDS.test(name) || GOVT_WORDS_HINDI.test(name);
// One request per mobile number. With no server behind the form, this only remembers numbers sent from this browser.
const SENT_KEY = 'coachone_demo_phones';
const phoneKey = (phone = '') => String(phone).replace(/\D/g, '').slice(-10);
const sentPhones = () => {
    try {
        return JSON.parse(window.localStorage.getItem(SENT_KEY) || '[]');
    } catch {
        return [];
    }
};
const rememberPhone = (phone) => {
    try {
        const key = phoneKey(phone);
        if (key) window.localStorage.setItem(SENT_KEY, JSON.stringify([...new Set([...sentPhones(), key])]));
    } catch {
        // storage may be blocked
    }
};
const PHONE_MESSAGE = 'Enter a 10-digit mobile number, like 98765 43210.';
// What survives switching between the school and institute forms. The student band differs per audience, so it is not carried.
const NO_CARRY = { from_name: '', phone: '', institute_name: '' };
const REPEAT_NOTE ='We already have a demo request from this mobile number. Our team will call you on it within 24 hours, so there is no need to send it again.';
const GOVT_NOTE = 'Thank you for your interest. CoachOne for Schools is built for private schools, so we are not able to book a demo for a government school.';


// True once the page is running in the browser (false while rendering on the server and while hydrating), so the first render matches the prerendered HTML.
const subscribeNever = () => () => {};
const useHydrated = () => useSyncExternalStore(subscribeNever, () => true, () => false);

// Which form a link asks for: ?for=coaching or ?type=coaching opens the coaching form, anything else the school form.
const audienceFrom = (search) => {
    const params = new URLSearchParams(search);
    return [params.get('for'), params.get('type')].includes('coaching') ? 'coaching' : 'school';
};

// Full-screen confirmation after a request goes through, so nobody wonders whether to press the button again.
function SuccessScreen({ phone, isSchool, whatsappSent }) {
    const headingRef = useRef(null);

    useEffect(() => {
        headingRef.current?.focus();
        const { overflow } = document.body.style;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = overflow;
        };
    }, []);

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-success-title"
            className="coachone co-sheet fixed inset-0 z-[100] overflow-y-auto text-white flex items-center justify-center px-6 py-16"
        >
            <div className="max-w-lg w-full text-center co-rise">
                <CheckCircle2 className="w-20 h-20 text-[#ffd84d] mx-auto" aria-hidden="true" />
                <h1
                    id="demo-success-title"
                    ref={headingRef}
                    tabIndex={-1}
                    className="font-display text-4xl sm:text-5xl leading-[1.05] mt-8 focus:outline-none"
                >
                    Thank you! We will contact you.
                </h1>
                <p className="font-body text-lg text-teal-50/90 mt-6 leading-relaxed">
                    We have received your request for a {isSchool ? 'school' : 'CoachOne'} demo.
                    {whatsappSent
                        ? <> We have sent a WhatsApp message{phone ? <> to <strong className="text-white whitespace-nowrap">{phone}</strong></> : null} so you can pick a time that suits you.</>
                        : <> Our team will call you{phone ? <> on <strong className="text-white whitespace-nowrap">{phone}</strong></> : null} within 24 hours to fix a time.</>}
                </p>
                <p className="text-sm text-teal-100/75 mt-4">There is no need to submit the form again.</p>
                <Link
                    to="/"
                    className="inline-flex items-center justify-center mt-10 bg-[#ffd84d] hover:bg-[#ffe27a] text-[#032b2e] px-7 py-3.5 rounded-xl font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                    Back to home page
                </Link>
            </div>
        </div>
    );
}

export default function BookDemo() {
    const formRef = useRef(null);
    const { search } = useLocation();
    const hydrated = useHydrated();
    const [choice, setChoice] = useState(null);
    const [status, setStatus] = useState('idle');
    const [message, setMessage] = useState('');
    const [sentPhone, setSentPhone] = useState('');
    const [whatsappSent, setWhatsappSent] = useState(false);
    const [carried, setCarried] = useState(NO_CARRY);
    const [formVersion, setFormVersion] = useState(0);
    const messageRef = useRef(null);
    // Set on the first tap, before React re-renders, so a quick second tap cannot send a second request.
    const sending = useRef(false);

    const asked = hydrated ? audienceFrom(search) : 'school';
    const audience = choice || asked;
    const copy = AUDIENCES[audience];
    const isSchool = audience === 'school';
    // A plan built in the pricing calculator, or a pilot request, arrives in the link. Read it only in the browser so the prerendered page stays plain.
    const plan = hydrated && isSchool ? readPlan(search) : null;
    const pilot = Boolean(plan?.pilot);
    const picked = plan && !plan.pilot ? plan : null;

    const pick = (next) => {
        if (next === audience) return;
        // The form remounts for the other audience, so keep what was already typed in the fields both forms share.
        if (formRef.current) {
            const typed = new FormData(formRef.current);
            setCarried({
                from_name: String(typed.get('from_name') || ''),
                phone: String(typed.get('phone') || ''),
                institute_name: String(typed.get('institute_name') || '')
            });
        }
        setChoice(next);
        setStatus('idle');
        setMessage('');
    };

    // A failed send puts the reason under the button; move focus to it so it is read out and in view.
    useEffect(() => {
        if (status === 'error') messageRef.current?.focus();
    }, [status, message]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (sending.current) return;

        const answers = new FormData(formRef.current);
        if (isSchool && isGovtSchool(String(answers.get('institute_name') || ''))) {
            setStatus('blocked');
            setMessage(GOVT_NOTE);
            return;
        }
        if (sentPhones().includes(phoneKey(answers.get('phone')))) {
            setStatus('blocked');
            setMessage(REPEAT_NOTE);
            return;
        }

        sending.current = true;
        setStatus('submitting');
        setMessage('');

        try {
            // The template body renders {{message}}, so build it from the answers instead of sending a blank field.
            const form = new FormData(formRef.current);
            const data = Object.fromEntries(form);
            const lines = isSchool
                ? [
                    'Type: School',
                    `Name: ${data.from_name}`,
                    `Role: ${data.role}`,
                    `Mobile: ${data.phone}`,
                    `School: ${data.institute_name}`,
                    `Students: ${data.active_students}`,
                    pilot ? `Request: free ${PILOT_DAYS}-day pilot for up to ${PILOT_STUDENTS} students` : null,
                    picked ? `Plan from the pricing calculator: ${picked.text}` : null
                ]
                : [
                    `Name: ${data.from_name}`,
                    `Mobile: ${data.phone}`,
                    `Institute: ${data.institute_name}`,
                    `Active students: ${data.active_students}`
                ];

            const saved = await submitDemoRequest({
                audience,
                name: String(data.from_name || '').trim(),
                phone: String(data.phone || '').trim(),
                organizationName: String(data.institute_name || '').trim(),
                role: isSchool ? String(data.role || '').trim() : undefined,
                studentBand: String(data.active_students || '').trim(),
                isPilot: pilot,
                planText: picked ? picked.text : (pilot ? `Free ${PILOT_DAYS}-day pilot (up to ${PILOT_STUDENTS} students)` : undefined),
                source: typeof window !== 'undefined' ? `${window.location.pathname}${window.location.search}` : '/book-demo',
                website: data.website || '',
            });

            if (EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID) {
                emailjs.send(
                    EMAILJS_SERVICE_ID,
                    EMAILJS_TEMPLATE_ID,
                    { ...data, audience, message: `${data.form_name}\n\n${lines.filter(Boolean).join('\n')}` },
                    EMAILJS_PUBLIC_KEY
                ).catch((err) => {
                    console.warn('EmailJS notification failed (lead already saved in DB):', err);
                });
            }

            try {
                window.gtag?.('event', 'coachone_demo_request', { audience });
                window.gtag?.('event', 'generate_lead', { audience, method: 'demo_form', source_path: window.location.pathname });
                window.gtag?.('event', 'conversion', { send_to: LEAD_CONVERSION });
            } catch {
                // analytics may be blocked
            }

            rememberPhone(data.phone);
            setSentPhone(String(data.phone || '').trim());
            setWhatsappSent(Boolean(saved?.whatsappSent));
            setStatus('success');
            setCarried(NO_CARRY);
            setFormVersion((version) => version + 1);
        } catch (error) {
            console.error('Demo request submission failed:', error);
            sending.current = false;
            setStatus('error');
            setMessage(error?.message || 'Failed to send request. Please try again or email us directly.');
        }
    };

    return (
        <div className="min-h-screen bg-white font-body selection:bg-[#01696f] selection:text-white">
            <SEO
                title="Book a Demo | CoachOne for Coaching Institutes and Schools"
                description="Book a free 20-minute CoachOne demo. Coaching institutes see AI copy checking and student analytics; schools see attendance, fees, report cards and the parent and teacher apps."
                canonicalUrl="https://enevorlabs.com/book-demo"
                schema={[
                    buildBreadcrumbSchema([
                        { name: 'Home', url: '/' },
                        { name: 'CoachOne', url: '/coachone' },
                        { name: 'Book a Demo', url: '/book-demo' }
                    ])
                ]}
            />
            <Navbar />

            {status === 'success' && <SuccessScreen phone={sentPhone} isSchool={isSchool} whatsappSent={whatsappSent} />}

            <main className="coachone">
                <section className="co-sheet text-white overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28 min-h-[80vh]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
                        <div className="lg:col-span-5 order-2 lg:order-none">
                            <p className="co-note text-xl text-[#ffd84d] mb-3 inline-block co-fade">{copy.eyebrow}</p>
                            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] text-balance co-fade" style={{ '--d': '100ms' }}>
                                {copy.title}
                            </h1>
                            <p className="font-body text-lg text-teal-50/90 mt-6 max-w-md leading-relaxed text-pretty co-fade" style={{ '--d': '250ms' }}>
                                {copy.lede}
                            </p>

                            <ul className="mt-9 space-y-4 co-fade" style={{ '--d': '400ms' }}>
                                {copy.bullets.map((item) => (
                                    <li key={item} className="flex items-start text-teal-50/95">
                                        <CheckCircle2 className="w-5 h-5 text-[#ffd84d] mr-3 flex-shrink-0 mt-0.5" />
                                        <span className="leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <p className="mt-8 text-sm text-teal-100/75 co-fade" style={{ '--d': '550ms' }}>
                                {copy.footnote}
                            </p>

                            <figure className="mt-10 co-fade" style={{ '--d': '700ms' }}>
                                <img
                                    src={copy.shot.src}
                                    alt={copy.shot.alt}
                                    width="2000"
                                    height="1250"
                                    loading="lazy"
                                    decoding="async"
                                    className="block w-full h-auto rounded-xl border border-white/15 shadow-xl shadow-black/25"
                                />
                                <figcaption className="mt-2.5 text-sm text-teal-100/75">{copy.shot.caption}</figcaption>
                            </figure>
                        </div>

                        <div className="lg:col-span-7 co-rise order-1 lg:order-none">
                            <div className="rounded-2xl bg-white text-gray-900 p-7 sm:p-10 shadow-xl shadow-[#032b2e]/30 max-w-2xl lg:ml-auto">
                                <div role="group" aria-label="What do you run?" className="grid grid-cols-2 gap-1 p-1 mb-7 rounded-xl bg-[#eef6f5]">
                                    {Object.entries(AUDIENCES).map(([key, option]) => (
                                        <button
                                            key={key}
                                            type="button"
                                            onClick={() => pick(key)}
                                            aria-pressed={audience === key}
                                            className={`px-3 py-2.5 rounded-lg text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01696f] ${audience === key ? 'bg-[#01696f] text-white shadow-sm' : 'text-[#032b2e] hover:bg-white/70'}`}
                                        >
                                            I run a {option.label}
                                        </button>
                                    ))}
                                </div>

                                <h2 className="font-display text-2xl sm:text-3xl text-[#032b2e] mb-1 text-balance">
                                    {copy.formTitleWide ? (
                                        <>
                                            <span className="lg:hidden">{copy.formTitle}</span>
                                            <span className="hidden lg:inline">{copy.formTitleWide}</span>
                                        </>
                                    ) : copy.formTitle}
                                </h2>
                                <p className="text-sm text-gray-600 mb-6">{copy.formLede}</p>

                                <form key={`${audience}-${formVersion}${picked ? '-plan' : ''}`} ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                                    <input type="hidden" name="form_name" value={copy.formName} />
                                    <input type="hidden" name="to_name" value="Anmol" />
                                    <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                                    {pilot && (
                                        <div role="status" className="rounded-xl border border-[#01696f]/30 bg-[#eef6f5] p-4 text-sm leading-relaxed text-[#032b2e]">
                                            <strong>Free {PILOT_DAYS}-day pilot.</strong> For up to {PILOT_STUDENTS} students, with every module. We set it up with you and confirm by phone.
                                        </div>
                                    )}
                                    {picked && (
                                        <div role="status" className="rounded-xl border border-[#01696f]/30 bg-[#eef6f5] p-4 text-sm leading-relaxed text-[#032b2e]">
                                            <strong>Your plan from the calculator</strong>
                                            <span className="mt-1 block">{picked.text}.</span>
                                            <span className="mt-1 block text-xs text-gray-600">About {rupees(Math.round(picked.q.total))} for the first invoice with GST. We confirm the final price in the demo, before you pay anything.</span>
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="from_name" className={LABEL}>Full Name</label>
                                            <input id="from_name" name="from_name" type="text" autoComplete="name" defaultValue={carried.from_name} required className={INPUT} />
                                        </div>
                                        <div>
                                            <label htmlFor="phone" className={LABEL}>Mobile Number</label>
                                            <input
                                                id="phone"
                                                name="phone"
                                                type="tel"
                                                inputMode="tel"
                                                autoComplete="tel"
                                                defaultValue={carried.phone}
                                                pattern="(\+91[\s\-]?)?[6-9][0-9]{4}[\s\-]?[0-9]{5}"
                                                aria-describedby="phone-hint"
                                                onInvalid={(event) => event.currentTarget.setCustomValidity(event.currentTarget.validity.valueMissing ? '' : PHONE_MESSAGE)}
                                                onInput={(event) => event.currentTarget.setCustomValidity('')}
                                                required
                                                className={INPUT}
                                            />
                                            <p id="phone-hint" className="mt-1.5 text-[13px] leading-snug text-gray-600">10 digits, with or without +91.</p>
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="institute_name" className={LABEL}>{copy.nameLabel}</label>
                                        <input id="institute_name" name="institute_name" type="text" autoComplete="organization" defaultValue={carried.institute_name} required className={INPUT} />
                                    </div>

                                    {isSchool && (
                                        <fieldset>
                                            <legend className={LABEL}>I am</legend>
                                            <div className="grid grid-cols-3 gap-2.5">
                                                {ROLES.map((role) => {
                                                    const roleId = `role-${role.toLowerCase()}`;
                                                    return (
                                                        <label
                                                            key={role}
                                                            htmlFor={roleId}
                                                            className="flex items-center justify-center min-h-[48px] px-2 py-2 rounded-xl border border-gray-300 bg-white text-sm font-semibold text-[#032b2e] text-center cursor-pointer transition-colors hover:border-[#01696f]/50 has-[:checked]:border-[#01696f] has-[:checked]:bg-[#01696f] has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#01696f]"
                                                        >
                                                            <input
                                                                id={roleId}
                                                                type="radio"
                                                                name="role"
                                                                value={role}
                                                                required
                                                                className="sr-only"
                                                            />
                                                            <span>{role}</span>
                                                        </label>
                                                    );
                                                })}
                                            </div>
                                        </fieldset>
                                    )}

                                    <div>
                                        <label htmlFor="active_students" className={LABEL}>{copy.studentsLabel}</label>
                                        <select id="active_students" name="active_students" required defaultValue={picked ? bandFor(picked.q.students) : ''} className={INPUT}>
                                            <option value="" disabled>Choose one</option>
                                            {copy.students.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                                        </select>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={status === 'submitting' || status === 'success'}
                                        className="w-full bg-[#01696f] hover:bg-[#015257] disabled:bg-[#01696f]/80 disabled:cursor-wait text-white px-6 py-4 rounded-xl flex items-center justify-center transition-colors font-bold text-base mt-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01696f]"
                                    >
                                        {status === 'idle' || status === 'error' || status === 'blocked' ? (
                                            <>
                                                <Calendar className="w-4 h-4 mr-2" />
                                                {pilot ? 'Request My Free Pilot' : copy.button}
                                            </>
                                        ) : (
                                            <>
                                                <span className="w-4 h-4 mr-2.5 rounded-full border-2 border-white/40 border-t-white animate-spin" aria-hidden="true" />
                                                Submitting, Please Wait...
                                            </>
                                        )}
                                    </button>

                                    {message && (
                                        <div
                                            ref={messageRef}
                                            tabIndex={-1}
                                            className={`p-3 rounded-xl text-center text-sm font-semibold focus:outline-none ${status === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : status === 'blocked' ? 'bg-[#eef6f5] text-[#032b2e] border border-[#01696f]/30' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}
                                            role={status === 'error' ? 'alert' : 'status'}
                                        >
                                            {message}
                                        </div>
                                    )}

                                    <ul className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[13px] text-gray-600 text-center">
                                        {['Free 20-min session', 'Over Zoom or Google Meet', 'We reply within 24 hours'].map((item) => (
                                            <li key={item} className="inline-flex items-center gap-1.5">
                                                <Check className="w-3.5 h-3.5 text-[#01696f]" aria-hidden="true" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
