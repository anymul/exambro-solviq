// CoachOne for Schools pricing: one place for every number the pricing section, the pricing page, the calculator, the demo form and the
// structured data show. Amounts are rupees per student per month before GST. Change a number here and every page follows.

export const GST_RATE = 0.18;
export const ANNUAL_DISCOUNT = 0.15;        // paying the year upfront
export const MIN_MONTHLY_BILL = 1000;       // before GST, monthly billing
export const ONBOARDING_FEE = 3000;         // one time, waived when the year is paid upfront
export const BASE_RATE = 4;
export const PILOT_STUDENTS = 50;
export const PILOT_DAYS = 30;
export const WHATSAPP_QUOTA = 3;            // WhatsApp messages per student per month included in the base
export const AI_PAGE_RATE = 1.5;            // rupees per handwritten page checked in board prep, paid from the prepaid wallet

// Paid modules. `perBoard` modules are billed only on students in the board classes (Class 10 and 12 by default).
export const ADDONS = [
    { id: 'documents', name: 'Certificates, ID cards and registers', rate: 0.5, text: 'Transfer, bonafide and character certificates with serial numbers, ID cards and office registers.' },
    { id: 'online', name: 'Online fee collection', rate: 2, text: 'Parents pay dues from the parent app through your own payment gateway account. Gateway charges are between your school and the gateway.' },
    { id: 'insights', name: 'Reports and early warning', rate: 2, text: 'A weekly report for every section, students who need a look with the reasons, and classes and teachers side by side.' },
    { id: 'boardprep', name: 'Board prep', rate: 1, perBoard: true, text: 'PrepOne for every Class 10 and 12 student: MCQ practice, adaptive practice and smart revision, plus mock tests and board insights by section. Handwritten answers checked by AI are ₹1.50 a page from your wallet.' },
];

// What every school gets in the base price.
export const BASE_INCLUDES = [
    ['Students, parents and staff', 'Records, classes and sections, spreadsheet import, year-end promotion, roles and an audit log of every change.'],
    ['Attendance and leave', 'A register in a minute, leave requests from parents, and the list of students below your attendance limit.'],
    ['Fees and receipts', 'Fee plans, concessions, numbered receipts, dues and collection reports. Record cash, UPI and cheque at the office.'],
    ['Timetable and substitutions', 'Bell schedules, a timetable for every section, and a cover finder when a teacher is away.'],
    ['Exams and report cards', 'Terms, exams, marks entry on the phone, principal or controller approval, and report cards in the parent app.'],
    ['Admissions', 'An online application form and a pipeline for every enquiry, with status check and a printable slip for parents.'],
    ['Circulars, homework and messages', 'Circulars with read confirmation, homework, diary notes, parent-teacher meetings, a photo gallery and the morning brief.'],
    ['School website', 'A public website with your about page, gallery, disclosures and admission enquiry form.'],
    ['Parent app and teacher app', 'Both install to the home screen, wear your school’s name and logo, and send push alerts. No per-app charge.'],
];

export const TIERS = [
    {
        id: 'essential', name: 'Essential', rate: 4, modules: [],
        who: 'Run the school office on one system.',
        points: ['Everything in the base price, with exams and report cards', 'Parent app and teacher app', 'Add any module later'],
    },
    {
        id: 'standard', name: 'Standard', rate: 6, popular: true, modules: ['documents', 'online'],
        who: 'Add certificates and online fee payment.',
        points: ['Everything in Essential', 'Certificates, ID cards and registers', 'Online fee collection'],
    },
    {
        id: 'complete', name: 'Complete', rate: 7, modules: ['documents', 'online', 'insights'],
        who: 'Everything, with weekly reports and early warning.',
        points: ['Everything in Standard', 'Reports and early warning', 'Board prep available at ₹1 per board-class student'],
    },
];

export const rupees = (n) => {
    const fixed = (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, '');
    const [whole, frac] = fixed.split('.');
    const last3 = whole.slice(-3);
    const rest = whole.slice(0, -3);
    const grouped = rest ? `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',')},${last3}` : last3;
    return `₹${grouped}${frac ? `.${frac}` : ''}`;
};

export const count = (n) => rupees(n).slice(1);
const round2 = (n) => Math.round(n * 100) / 100;

// A bundle applies when every module it holds is ticked. The best bundle wins, and anything else ticked is added at its own rate.
function perStudentRate(selected) {
    const picked = new Set(selected);
    const alacarte = [...picked].filter((id) => !ADDONS.find((a) => a.id === id)?.perBoard)
        .reduce((sum, id) => sum + (ADDONS.find((a) => a.id === id)?.rate || 0), 0);
    let best = { rate: BASE_RATE + alacarte, bundle: null };
    TIERS.filter((t) => t.modules.length && t.modules.every((m) => picked.has(m))).forEach((t) => {
        const extra = [...picked].filter((id) => !t.modules.includes(id) && !ADDONS.find((a) => a.id === id)?.perBoard)
            .reduce((sum, id) => sum + (ADDONS.find((a) => a.id === id)?.rate || 0), 0);
        const rate = t.rate + extra;
        if (rate < best.rate) best = { rate, bundle: t.name };
    });
    return { ...best, alacarte: BASE_RATE + alacarte };
}

// The whole bill for a school. `annual` means the year is paid upfront.
export function quote({ students, boardStudents = 0, modules = [], annual = false }) {
    const n = Math.max(0, Math.floor(Number(students) || 0));
    const nb = Math.min(n, Math.max(0, Math.floor(Number(boardStudents) || 0)));
    const { rate, bundle, alacarte } = perStudentRate(modules);
    const board = modules.includes('boardprep') ? ADDONS.find((a) => a.id === 'boardprep') : null;
    const lines = [{ label: 'Base', detail: `${count(n)} students × ${rupees(BASE_RATE)}`, amount: round2(n * BASE_RATE) }];
    const bundleSave = round2(n * (alacarte - rate));
    const addOnLines = modules.filter((id) => !ADDONS.find((a) => a.id === id)?.perBoard && ADDONS.find((a) => a.id === id))
        .map((id) => {
            const a = ADDONS.find((x) => x.id === id);
            return { label: a.name, detail: `${count(n)} students × ${rupees(a.rate)}`, amount: round2(n * a.rate) };
        });
    lines.push(...addOnLines);
    if (bundle && bundleSave > 0) lines.push({ label: `${bundle} bundle saving`, detail: `${count(n)} students × ${rupees(alacarte - rate)}`, amount: -bundleSave });
    if (board) lines.push({ label: board.name, detail: `${count(nb)} board-class students × ${rupees(board.rate)}`, amount: round2(nb * board.rate) });

    const subtotal = round2(lines.reduce((s, l) => s + l.amount, 0));
    const belowMinimum = subtotal < MIN_MONTHLY_BILL;
    const monthly = belowMinimum ? MIN_MONTHLY_BILL : subtotal;
    const perYear = annual ? Math.round(monthly * 12 * (1 - ANNUAL_DISCOUNT)) : null;
    const chargePeriod = annual ? perYear : monthly;
    const onboarding = annual ? 0 : ONBOARDING_FEE;
    const dueNow = chargePeriod + onboarding;
    const gst = round2(dueNow * GST_RATE);
    return {
        students: n, boardStudents: nb, lines, subtotal, belowMinimum, monthly, perYear, annual,
        effectiveMonthly: annual ? round2(perYear / 12) : monthly,
        perStudent: n ? round2((annual ? perYear / 12 : monthly) / n) : 0,
        onboarding, dueNow, gst, total: round2(dueNow + gst), bundle,
    };
}

// The plan a school picked, as a line of text for the demo request and a query string for the link to the form.
export function planSummary(q, modules) {
    const names = modules.map((id) => ADDONS.find((a) => a.id === id)?.name).filter(Boolean);
    const parts = [
        `${count(q.students)} students${q.boardStudents ? `, ${count(q.boardStudents)} in board classes` : ''}`,
        `base${names.length ? ` + ${names.join(' + ')}` : ' only'}`,
        q.annual ? `paid yearly (${rupees(q.perYear)} + GST a year, ${rupees(q.effectiveMonthly)} a month)` : `paid monthly (${rupees(q.monthly)} + GST a month)`,
    ];
    return parts.join('; ');
}

export function planQuery({ students, boardStudents, modules, annual }) {
    const p = new URLSearchParams({ for: 'school', plan: 'custom', students: String(students), board: String(boardStudents || 0), billing: annual ? 'yearly' : 'monthly' });
    if (modules.length) p.set('modules', modules.join(','));
    return `/book-demo?${p.toString()}`;
}

export function readPlan(search) {
    const p = new URLSearchParams(search);
    if (p.get('for') !== 'school') return null;
    if (p.get('pilot') === '1') return { pilot: true };
    if (p.get('plan') !== 'custom') return null;
    const students = Number(p.get('students'));
    if (!Number.isFinite(students) || students < 1 || students > 100000) return null;
    const modules = (p.get('modules') || '').split(',').filter((id) => ADDONS.some((a) => a.id === id));
    const annual = p.get('billing') === 'yearly';
    const q = quote({ students, boardStudents: Number(p.get('board')) || 0, modules, annual });
    return { q, modules, text: planSummary(q, modules) };
}
