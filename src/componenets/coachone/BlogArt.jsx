import coachDashboard from '../../assets/coachone/dashboard-home.webp';
import coachFees from '../../assets/coachone/fee-management.webp';
import schoolDashboard from '../../assets/schools/school-dashboard.webp';
import schoolShortage from '../../assets/schools/school-attendance-shortage.webp';
import schoolCertificates from '../../assets/schools/school-certificates.webp';

// Graphics inside blog posts: step diagrams, a pamphlet mock-up and real product screenshots.
const SHOTS = {
    'coach-dashboard': { src: coachDashboard, width: 2000, height: 1250, alt: 'CoachOne dashboard for a coaching institute' },
    'coach-fees': { src: coachFees, width: 1800, height: 1125, alt: 'CoachOne fee overview showing collections, pending dues and recent payments' },
    'school-dashboard': { src: schoolDashboard, width: 2000, height: 1250, alt: 'CoachOne for Schools dashboard with the day’s to-do list' },
    'school-shortage': { src: schoolShortage, width: 2000, height: 1250, alt: 'CoachOne for Schools list of students below the attendance limit' },
    'school-certificates': { src: schoolCertificates, width: 2000, height: 1250, alt: 'CoachOne for Schools certificates register with serial numbers' },
};

// Numbered steps joined by a line; each item is [label, title, text].
export const Steps = ({ items }) => (
    <ol className="mt-6">
        {items.map(([label, title, text], i) => (
            <li key={title} className="relative flex gap-4 pb-6 last:pb-0">
                {i < items.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-6 top-12 w-0.5 -translate-x-1/2 bg-[#01696f]/25" />}
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#01696f] text-center text-xs font-bold leading-tight text-white">{label}</span>
                <span className="flex-1 rounded-xl border border-[#cfe3e1] bg-white px-4 py-3">
                    <span className="block font-bold text-[#032b2e]">{title}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-gray-700">{text}</span>
                </span>
            </li>
        ))}
    </ol>
);

export const Shot = ({ name, caption }) => {
    const { src, width, height, alt } = SHOTS[name];
    return (
        <figure className="mt-8">
            <div className="overflow-hidden rounded-xl border border-[#cfe3e1] shadow-xl shadow-[#032b2e]/15">
                <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="block h-auto w-full" />
            </div>
            <figcaption className="mt-3 text-center text-sm text-gray-600">{caption}</figcaption>
        </figure>
    );
};

const Part = ({ n, className = '', children }) => (
    <div className={`relative ${className}`}>
        <span className="absolute -left-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#e2553f] text-xs font-bold text-white">{n}</span>
        {children}
    </div>
);

// A sample pamphlet with its six parts numbered, matching the format table.
export const PamphletMock = () => (
    <figure className="mt-6 rounded-2xl bg-[#eef6f5] p-5 sm:p-8">
        <div className="mx-auto max-w-xs space-y-4 rounded-md bg-white p-5 text-center text-[#032b2e] shadow-xl">
            <Part n={1} className="rounded-md bg-[#032b2e] px-3 py-3 text-white">
                <p className="text-lg font-extrabold leading-tight">ADMISSION OPEN</p>
                <p className="text-xs">Class 9 to 12 · Maths and Science</p>
            </Part>
            <Part n={2}><p className="font-display text-2xl">Sample Classes</p></Part>
            <Part n={3} className="rounded-full bg-[#ffd84d] px-3 py-2"><p className="text-sm font-extrabold">Free demo class on Sunday</p></Part>
            <Part n={4}>
                <ul className="space-y-1 pl-5 text-left text-sm">
                    <li>✓ Small batches</li><li>✓ Weekly test, report to parents</li><li>✓ Experienced teachers</li>
                </ul>
            </Part>
            <Part n={5} className="border-y border-dashed border-gray-300 py-2"><p className="text-sm">New batch: Mon, Wed, Fri · 5 pm</p></Part>
            <Part n={6}><p className="text-sm font-bold">Call or WhatsApp: 98XXXXXXXX</p><p className="text-xs text-gray-600">Near the main market, your town</p></Part>
        </div>
        <figcaption className="mt-4 text-center text-sm text-gray-600">Sample layout. The numbers follow the six parts in the table.</figcaption>
    </figure>
);
