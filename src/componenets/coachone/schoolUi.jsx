import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar, Plus } from 'lucide-react';
import { DemoLink, PhoneScreenshot } from './ui';
import { BTN_ON_TEAL, BTN_GHOST_ON_TEAL } from './tokens';

// Page-local design pieces for /coachone/schools. The idea: a school office runs on paper that a teacher
// marks up, so the real product screenshots are shown as marked sheets, with a pen ring and a
// short pen note on the one thing the sentence beside them is about.

const PEN = '#01696f';

// A real screenshot on a sheet of paper. `marks` are pen rings drawn over it (decorative, aria-hidden).
export function Sheet({ src, alt, width = 2000, height = 1250, priority, marks = [], className = '', delay = 0 }) {
    return (
        <figure className={`relative sc-sheet ${className}`} data-reveal={priority ? undefined : 'sheet'} style={{ '--d': `${delay}ms` }}>
            <div className="rounded-lg overflow-hidden bg-white ring-1 ring-[#032b2e]/15 shadow-[0_28px_60px_-24px_rgba(3,43,46,0.55)]">
                <img
                    src={src}
                    alt={alt}
                    width={width}
                    height={height}
                    loading={priority ? 'eager' : 'lazy'}
                    fetchPriority={priority ? 'high' : undefined}
                    decoding="async"
                    className="block w-full h-auto"
                />
            </div>
            {marks.map((m, i) => <Ring key={i} {...m} />)}
        </figure>
    );
}

// The ring is a hand-drawn loop that draws itself when its sheet scrolls into view; the note fades in after it.
// Percent box (x, y, w, h) over a 2000 x 1250 screenshot, plus an optional note placed at (nx, ny) in percent.
function ringPath(W, H) {
    const P = ([x, y]) => `${(x / 100 * W).toFixed(1)} ${(y / 100 * H).toFixed(1)}`;
    return `M${P([54, 3])} C${P([88, 1])} ${P([99, 26])} ${P([97, 52])} C${P([95, 82])} ${P([70, 98])} ${P([44, 96])} C${P([14, 94])} ${P([1, 74])} ${P([3, 47])} C${P([5, 20])} ${P([30, 4])} ${P([60, 6])}`;
}

function Ring({ x, y, w, h, note, nx, ny, nw = 22, align = 'left' }) {
    const W = w * 20;
    const H = h * 12.5;
    return (
        <>
            <svg
                aria-hidden="true"
                className="sc-ring absolute overflow-visible pointer-events-none"
                style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}
                viewBox={`0 0 ${W} ${H}`}
                preserveAspectRatio="none"
                fill="none"
            >
                <path d={ringPath(W, H)} pathLength="1" stroke={PEN} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {note && (
                <span
                    aria-hidden="true"
                    className="sc-note hidden md:block absolute leading-snug font-bold text-[0.8rem] lg:text-[0.95rem] pointer-events-none"
                    style={{ left: `${nx}%`, top: `${ny}%`, width: `${nw}%`, color: PEN, textAlign: align }}
                >
                    {note}
                </span>
            )}
        </>
    );
}

// Two screens, the second tucked under the first and offset, like two sheets laid on a desk.
export function SheetPair({ first, second, flip = false }) {
    return (
        <div className="relative">
            <div className={`w-[92%] ${flip ? 'ml-auto' : ''}`}><Sheet {...first} /></div>
            <div className={`w-[92%] -mt-[7%] relative ${flip ? '' : 'ml-auto'}`}><Sheet {...second} delay={180} /></div>
        </div>
    );
}

// Ruled list of facts: bold lead-in, then the sentence. No icons, the rules carry the structure.
export function RuledPoints({ points, light = false, cols = 1 }) {
    const rule = light ? 'border-white/20' : 'border-[#032b2e]/15';
    return (
        <ul className={`mt-8 ${cols === 2 ? 'grid sm:grid-cols-2 gap-x-10' : ''} ${light ? 'text-teal-50/90' : 'text-gray-700'}`}>
            {points.map(([head, body]) => (
                <li key={head} className={`border-t ${rule} py-3.5 text-[0.95rem] leading-relaxed`}>
                    <strong className={`block font-bold ${light ? 'text-white' : 'text-[#032b2e]'}`}>{head}</strong>
                    <span className="block">{body}</span>
                </li>
            ))}
        </ul>
    );
}

// Text column + visual column. `ratio` picks how much the screen gets.
export function Chapter({ id, bg = 'bg-white', title, lede, points, visual, flip = false, wide = false }) {
    return (
        <section id={id} className={`${bg} py-20 lg:py-28 scroll-mt-16`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                <div className={`${wide ? 'lg:col-span-4' : 'lg:col-span-5'} ${flip ? 'lg:order-2' : ''} lg:sticky lg:top-24`}>
                    <h2 className="font-display text-3xl md:text-[2.6rem] leading-[1.08] text-[#032b2e] text-balance">{title}</h2>
                    <p className="mt-5 text-gray-600 leading-relaxed text-base md:text-lg max-w-[34rem]">{lede}</p>
                    <RuledPoints points={points} />
                </div>
                <div className={`${wide ? 'lg:col-span-8' : 'lg:col-span-7'} min-w-0 ${flip ? 'lg:order-1' : ''}`}>{visual}</div>
            </div>
        </section>
    );
}

// Phones in a row, every other one dropped a little so the row reads as a hand of cards, not a grid.
export function PhoneHand({ items, phone, light = false }) {
    return (
        <ul className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12 list-none p-0">
            {items.map(({ src, alt, caption }, i) => (
                <li key={caption} data-reveal="deal" style={{ '--d': `${i * 110}ms`, '--tilt': i % 2 ? '2.5deg' : '-2.5deg' }} className={`sc-deal min-w-0 ${i % 2 ? 'lg:mt-14' : ''}`}>
                    <PhoneScreenshot src={src} alt={alt} width={phone.width} height={phone.height} />
                    <p className={`mt-4 text-center text-sm font-bold leading-snug ${light ? 'text-[#ffd84d]' : 'text-[#01696f]'}`}>{caption}</p>
                </li>
            ))}
        </ul>
    );
}

// On-page links that stay at the top while the page scrolls, with the current chapter marked in teal.
export function ChapterNav({ items }) {
    const [active, setActive] = useState('');
    const bar = useRef(null);
    useEffect(() => {
        let raf = 0;
        const draw = () => {
            raf = 0;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(draw); };
        draw();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf); };
    }, []);
    useEffect(() => {
        const els = items.map(([id]) => document.getElementById(id)).filter(Boolean);
        if (!els.length || typeof IntersectionObserver === 'undefined') return undefined;
        const seen = new Map();
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
            const first = items.find(([id]) => seen.get(id));
            setActive(first ? first[0] : '');
        }, { rootMargin: '-45% 0px -50% 0px' });
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, [items]);

    return (
        <nav aria-label="On this page" className="sticky top-0 z-40 bg-[#f3f6f4]/95 backdrop-blur border-b border-[#032b2e]/15">
            <ul className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-x-7 overflow-x-auto whitespace-nowrap text-sm font-bold text-[#032b2e]/70 [scrollbar-width:none]">
                {items.map(([id, label]) => (
                    <li key={id}>
                        <a
                            href={`#${id}`}
                            aria-current={active === id ? 'true' : undefined}
                            className={`block py-3.5 border-b-[3px] -mb-px transition-colors hover:text-[#032b2e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#01696f] ${active === id ? 'border-[#01696f] text-[#032b2e]' : 'border-transparent'}`}
                        >
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
            <span ref={bar} aria-hidden="true" className="absolute left-0 bottom-0 h-[2px] w-full origin-left bg-[#01696f]" style={{ transform: 'scaleX(0)' }} />
        </nav>
    );
}

// Hero: teal ruled sheet, headline word by word, the dashboard bleeding off the right edge.
export function SchoolHero({ eyebrow, title, sub, demoTo, location, visual, caption }) {
    return (
        <section className="co-sheet text-white overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-12 gap-14 lg:gap-8 items-center">
                <div className="lg:col-span-5">
                    <p className="text-base font-bold text-[#ffd84d] mb-4 co-fade">{eyebrow}</p>
                    <h1 className="font-display text-[2.6rem] sm:text-5xl lg:text-[3.6rem] leading-[1.03] text-balance">
                        {title.split(' ').map((word, i) => (
                            <span key={i}>
                                <span className="co-word"><span style={{ '--i': i }}>{word}</span></span>{' '}
                            </span>
                        ))}
                    </h1>
                    <p className="text-lg text-teal-50/90 mt-6 max-w-md leading-relaxed co-fade" style={{ '--d': '700ms' }}>{sub}</p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-3 co-fade" style={{ '--d': '850ms' }}>
                        <DemoLink location={location} to={demoTo} className={BTN_ON_TEAL}>
                            <Calendar className="w-5 h-5 mr-3" />
                            Book a 20-minute demo
                        </DemoLink>
                        <a href="#features" className={BTN_GHOST_ON_TEAL}>
                            See what is included
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </a>
                    </div>
                </div>
                <div className="lg:col-span-7 relative co-rise lg:-mr-16 xl:-mr-28 pb-6">
                    {visual}
                    <p className="mt-5 text-sm text-teal-100/75 max-w-md">{caption}</p>
                </div>
            </div>
        </section>
    );
}

// Ruled ledger row: name on the left, what it does on the right.
export function LedgerRows({ items }) {
    return (
        <ul className="border-b border-[#032b2e]/15">
            {items.map(({ icon: Icon, title, text }) => (
                <li key={title} className="grid md:grid-cols-12 gap-x-8 gap-y-1 border-t border-[#032b2e]/15 py-5">
                    <h3 className="md:col-span-4 font-bold text-[#032b2e] flex items-center gap-3">
                        <Icon className="w-[18px] h-[18px] text-[#01696f] flex-shrink-0" aria-hidden="true" />
                        {title}
                    </h3>
                    <p className="md:col-span-8 text-[0.95rem] text-gray-600 leading-relaxed">{text}</p>
                </li>
            ))}
        </ul>
    );
}

// Four steps in the order they actually happen.
export function SchoolSteps({ id, title, intro, steps }) {
    return (
        <section id={id} className="bg-white py-20 lg:py-28 scroll-mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="font-display text-3xl md:text-[2.6rem] leading-[1.08] text-[#032b2e] max-w-2xl text-balance">{title}</h2>
                <p className="mt-5 text-gray-600 text-base md:text-lg max-w-xl leading-relaxed">{intro}</p>
                <ol className="mt-14 grid gap-y-10 md:grid-cols-2 lg:grid-cols-4 md:gap-x-8">
                    {steps.map(([head, text], i) => (
                        <li key={head} className="border-t-[3px] border-[#032b2e] pt-5">
                            <span className="font-display text-5xl text-[#01696f] tabular-nums leading-none">{i + 1}</span>
                            <h3 className="mt-4 font-bold text-lg text-[#032b2e]">{head}</h3>
                            <p className="mt-2 text-sm text-gray-600 leading-relaxed">{text}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

export function FaqList({ faqs }) {
    return (
        <div className="border-b border-[#032b2e]/15">
            {faqs.map(([q, a]) => (
                <details key={q} className="group border-t border-[#032b2e]/15">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-bold text-[#032b2e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#01696f] [&::-webkit-details-marker]:hidden">
                        <span>{q}</span>
                        <Plus className="w-5 h-5 mt-0.5 flex-shrink-0 text-[#01696f] transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                    </summary>
                    <p className="pb-6 -mt-1 pr-10 text-gray-600 leading-relaxed">{a}</p>
                </details>
            ))}
        </div>
    );
}
