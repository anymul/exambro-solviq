// One drawing per blog article, each with its own scene and colour. Drawn in SVG, so they stay sharp at any size.
const INK = '#032b2e';
const TEAL = '#01696f';
const YELLOW = '#ffd84d';
const CORAL = '#e2553f';

const Line = ({ x, y, w, c = '#d5dcdc', h = 7 }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />;
const Txt = ({ x, y, size = 14, c = INK, anchor = 'middle', children }) => (
    <text x={x} y={y} fontSize={size} fontWeight="800" fill={c} textAnchor={anchor} fontFamily="Satoshi, sans-serif">{children}</text>
);

const ART = {
    'coaching-pamphlet-format': ['#ffe9a8', (
        <>
            <g transform="rotate(-10 140 95)"><rect x="92" y="30" width="96" height="130" rx="6" fill="#fff" /><rect x="102" y="40" width="76" height="30" rx="4" fill={CORAL} /><Txt x={140} y={60} size={13} c="#fff">ADMISSION</Txt><Line x={106} y={82} w={68} /><Line x={106} y={96} w={52} /><Line x={106} y={110} w={60} /><rect x="112" y="126" width="56" height="18" rx="9" fill={YELLOW} /></g>
            <g transform="translate(228 62) rotate(-8)"><path d="M0 22 L62 -6 V70 L0 42 Z" fill={TEAL} /><rect x="-16" y="22" width="18" height="20" rx="4" fill={INK} /><rect x="62" y="-10" width="9" height="84" rx="4" fill={INK} /><path d="M82 14 l20 -10 M86 32 h24 M82 50 l20 10" stroke={CORAL} strokeWidth="6" strokeLinecap="round" /></g>
        </>
    )],
    'coaching-fee-receipt-format': ['#cdeee4', (
        <>
            <path d="M126 20 h120 v136 l-10 -8 -10 8 -10 -8 -10 8 -10 -8 -10 8 -10 -8 -10 8 -10 -8 -10 8 -10 -8 -10 8 Z" fill="#fff" />
            <Txt x={186} y={44} size={13}>FEE RECEIPT</Txt>
            {[60, 76, 92].map((y) => <g key={y}><Line x={140} y={y} w={40} /><Line x={204} y={y} w={28} c={INK} /></g>)}
            <path d="M140 112 h92" stroke={INK} strokeDasharray="4 4" /><Txt x={186} y={134} size={20} c={TEAL}>₹ 1,500</Txt>
            <circle cx="262" cy="112" r="28" fill={YELLOW} /><Txt x={262} y={117} size={14}>PAID</Txt>
        </>
    )],
    'coaching-name-ideas': ['#3b2f7a', (
        <>
            <circle cx="200" cy="66" r="36" fill={YELLOW} /><rect x="186" y="98" width="28" height="12" rx="3" fill="#cfd3e6" /><rect x="190" y="113" width="20" height="8" rx="4" fill="#cfd3e6" />
            <path d="M188 66 l12 14 12 -14" stroke={INK} strokeWidth="4" fill="none" />
            <path d="M200 14 v-8 M248 34 l8 -7 M152 34 l-8 -7" stroke={YELLOW} strokeWidth="5" strokeLinecap="round" />
            <g transform="rotate(-9 92 84)"><rect x="44" y="68" width="96" height="32" rx="16" fill="#fff" /><Txt x={92} y={89}>Lakshya</Txt></g>
            <g transform="rotate(8 310 80)"><rect x="262" y="64" width="96" height="32" rx="16" fill="#ff9d8c" /><Txt x={310} y={85}>Udaan</Txt></g>
            <g transform="rotate(5 118 140)"><rect x="80" y="124" width="76" height="30" rx="15" fill="#8fe0d0" /><Txt x={118} y={144}>Ankur</Txt></g>
            <g transform="rotate(-6 282 140)"><rect x="244" y="124" width="76" height="30" rx="15" fill="#fff" /><Txt x={282} y={144}>Vidya</Txt></g>
        </>
    )],
    'coaching-admission-form-format': ['#dbe8ff', (
        <>
            <rect x="130" y="24" width="140" height="150" rx="10" fill="#9a6b43" /><rect x="140" y="36" width="120" height="138" rx="4" fill="#fff" /><rect x="172" y="16" width="56" height="22" rx="6" fill={INK} />
            <Txt x={200} y={60} size={12}>ADMISSION FORM</Txt>
            {[76, 98, 120, 142].map((y, i) => <g key={y}><rect x="152" y={y - 6} width="14" height="14" rx="3" fill="none" stroke={TEAL} strokeWidth="2.5" />{i < 3 && <path d={`M155 ${y + 1} l4 4 6 -8`} stroke={TEAL} strokeWidth="2.5" fill="none" />}<Line x={176} y={y - 2} w={72} /></g>)}
            <g transform="rotate(38 300 98)"><rect x="293" y="42" width="15" height="92" fill={YELLOW} /><path d="M293 134 h15 l-7.500 20 Z" fill="#f2c9a0" /><rect x="293" y="30" width="15" height="12" rx="3" fill={CORAL} /></g>
        </>
    )],
    'best-coaching-management-software': ['#0d4448', (
        <>
            <rect x="88" y="22" width="224" height="132" rx="10" fill="#fff" /><path d="M76 160 h248 l-10 12 H86 Z" fill="#cfe3e1" />
            <rect x="98" y="32" width="44" height="112" rx="6" fill="#eef6f5" />{[46, 62, 78, 94].map((y) => <Line key={y} x={106} y={y} w={28} c="#9cc4c1" />)}
            {[[154, TEAL, 'Fees'], [206, CORAL, 'Tests'], [258, '#6c5ce7', 'Batch']].map(([x, c, t]) => <g key={t}><rect x={x} y="32" width="44" height="34" rx="6" fill={c} /><Txt x={x + 22} y={54} size={11} c="#fff">{t}</Txt></g>)}
            {[[162, 34], [190, 52], [218, 42], [246, 66], [274, 58]].map(([x, h]) => <rect key={x} x={x} y={142 - h} width="18" height={h} rx="3" fill={x === 246 ? YELLOW : '#8ccfc9'} />)}
        </>
    )],
    'parent-communication-for-coaching': ['#ffdcd3', (
        <>
            <rect x="72" y="28" width="168" height="54" rx="18" fill="#fff" /><path d="M92 80 l-8 20 30 -18 Z" fill="#fff" /><Line x={92} y={44} w={126} c={INK} /><Line x={92} y={60} w={90} />
            <rect x="166" y="96" width="168" height="54" rx="18" fill={TEAL} /><path d="M312 148 l12 20 -36 -18 Z" fill={TEAL} /><Line x={186} y={112} w={128} c="#fff" /><Line x={186} y={128} w={80} c="#8ccfc9" />
            <circle cx="300" cy="52" r="26" fill={YELLOW} /><path d="M288 52 l8 9 17 -19" stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" />
        </>
    )],
    'how-to-take-online-live-classes': ['#1d1b3a', (
        <>
            <rect x="60" y="22" width="200" height="132" rx="10" fill="#fff" /><rect x="70" y="32" width="180" height="112" rx="6" fill="#4f46e5" />
            <circle cx="160" cy="88" r="28" fill="#fff" /><path d="M151 73 l25 15 -25 15 Z" fill="#4f46e5" />
            <rect x="80" y="40" width="46" height="20" rx="5" fill={CORAL} /><Txt x={103} y={55} size={11} c="#fff">LIVE</Txt>
            <rect x="272" y="22" width="72" height="132" rx="10" fill="#2e2b55" />
            {[36, 62, 88].map((y, i) => <rect key={y} x={i % 2 ? 292 : 280} y={y} width="44" height="18" rx="9" fill={i % 2 ? '#8fe0d0' : '#fff'} />)}
            <rect x="280" y="118" width="56" height="26" rx="6" fill={YELLOW} /><Txt x={308} y={136} size={12}>QUIZ ?</Txt>
        </>
    )],
    'bonafide-certificate-format': ['#f3e6c8', (
        <>
            <rect x="92" y="26" width="216" height="134" rx="6" fill="#fff" /><rect x="102" y="36" width="196" height="114" rx="3" fill="none" stroke="#b8862f" strokeWidth="3" />
            <Txt x={200} y={62} size={16} c="#8a6318">BONAFIDE</Txt><Txt x={200} y={78} size={9} c="#8a6318">CERTIFICATE</Txt>
            <Line x={124} y={90} w={152} /><Line x={124} y={104} w={130} /><Line x={124} y={132} w={60} c={INK} h={3} />
            <path d="M250 128 l-10 40 14 -8 8 14 8 -42 Z" fill={TEAL} /><circle cx="262" cy="124" r="22" fill={CORAL} /><circle cx="262" cy="124" r="13" fill="none" stroke="#fff" strokeWidth="3" />
        </>
    )],
    'school-transfer-certificate-format': ['#c9e9f6', (
        <>
            <rect x="0" y="146" width="400" height="34" fill="#9fd3a5" />
            {[[44, CORAL], [268, TEAL]].map(([x, c]) => <g key={x}><rect x={x} y="84" width="88" height="62" fill="#fff" /><path d={`M${x - 8} 86 L${x + 44} 50 L${x + 96} 86 Z`} fill={c} /><rect x={x + 36} y="116" width="16" height="30" fill={INK} /><rect x={x + 10} y="96" width="16" height="14" fill="#9cc4d8" /><rect x={x + 62} y="96" width="16" height="14" fill="#9cc4d8" /></g>)}
            <path d="M146 72 q54 -46 108 0" stroke={INK} strokeWidth="4" strokeDasharray="8 7" fill="none" /><path d="M262 80 l-18 -2 12 -14 Z" fill={INK} />
            <g transform="rotate(-6 200 104)"><rect x="176" y="78" width="48" height="60" rx="4" fill="#fff" stroke={INK} strokeWidth="2" /><Txt x={200} y={102} size={16}>TC</Txt><Line x={186} y={112} w={28} h={5} /><Line x={186} y={122} w={22} h={5} /></g>
        </>
    )],
    'teacher-experience-certificate-format': ['#7a2e3a', (
        <>
            <path d="M170 98 l-26 72 24 -8 14 20 22 -68 Z" fill="#ffb4a2" /><path d="M230 98 l26 72 -24 -8 -14 20 -22 -68 Z" fill="#fff" />
            <circle cx="200" cy="78" r="56" fill={YELLOW} /><circle cx="200" cy="78" r="42" fill="#fff3bf" />
            <path d="M200 48 l9 19 21 3 -15 14 4 21 -19 -10 -19 10 4 -21 -15 -14 21 -3 Z" fill="#c98a0b" />
            <g transform="rotate(-8 86 84)"><rect x="52" y="54" width="68" height="62" rx="6" fill="#fff" /><Txt x={86} y={82} size={18}>5+</Txt><Txt x={86} y={100} size={10}>YEARS</Txt></g>
            <g transform="rotate(8 316 84)"><rect x="282" y="56" width="68" height="58" rx="6" fill="#fff" />{[70, 82, 94].map((y) => <Line key={y} x={292} y={y} w={48} h={5} />)}</g>
        </>
    )],
    'lesson-plan-format': ['#e4f0d8', (
        <>
            <rect x="112" y="24" width="156" height="150" rx="8" fill="#2f7d4f" /><rect x="128" y="24" width="140" height="150" rx="4" fill="#fff" />
            {[40, 62, 84, 106, 128, 150].map((y) => <rect key={y} x="118" y={y} width="20" height="6" rx="3" fill={INK} />)}
            <Txt x={198} y={48} size={13}>LESSON PLAN</Txt>
            <path d="M146 64 h108 M146 84 h108 M146 104 h108 M146 124 h108 M146 144 h108 M178 64 v80" stroke="#9fb8a5" strokeWidth="1.500" fill="none" />
            {['5', '12', '10', '8'].map((n, i) => <g key={n}><Txt x={162} y={79 + i * 20} size={11} c={TEAL}>{n}</Txt><Line x={186} y={71 + i * 20} w={56 - i * 6} h={5} /></g>)}
            <g transform="rotate(30 300 100)"><rect x="293" y="46" width="15" height="92" fill={CORAL} /><path d="M293 138 h15 l-7.500 20 Z" fill="#f2c9a0" /></g>
        </>
    )],
    'ways-to-manage-students-in-school': ['#ffd9a0', (
        <>
            <rect x="96" y="16" width="208" height="62" rx="6" fill="#1f5c46" stroke="#8a5a2b" strokeWidth="5" /><Txt x={200} y={55} size={20} c="#fff">10 habits</Txt>
            {[[84, TEAL], [142, CORAL], [200, '#6c5ce7'], [258, '#2f7d4f'], [316, INK]].map(([x, c], i) => <g key={x}><circle cx={x} cy={i % 2 ? 112 : 104} r="16" fill="#8d5a3b" /><path d={`M${x - 24} 168 v-14 a24 24 0 0 1 48 0 v14 Z`} fill={c} /></g>)}
            <rect x="40" y="160" width="320" height="12" rx="4" fill="#8a5a2b" />
        </>
    )],
    'best-affordable-school-management-software': ['#d9f5c8', (
        <>
            <rect x="72" y="86" width="136" height="76" fill="#fff" /><path d="M62 90 L140 40 L218 90 Z" fill={TEAL} /><circle cx="140" cy="72" r="10" fill="#fff" />
            <rect x="128" y="124" width="24" height="38" fill={INK} />{[84, 104, 160, 180].map((x) => <rect key={x} x={x} y="104" width="14" height="16" fill="#9cc4d8" />)}
            <path d="M140 40 v-24 h24 l-8 8 8 8 h-24" fill={CORAL} />
            <g transform="rotate(14 286 90)"><path d="M232 90 l28 -36 h82 a6 6 0 0 1 6 6 v60 a6 6 0 0 1 -6 6 h-82 Z" fill={YELLOW} /><circle cx="258" cy="90" r="7" fill="#d9f5c8" /><Txt x={308} y={88} size={28}>₹4</Txt><Txt x={308} y={108} size={11}>per student</Txt></g>
        </>
    )],
};

export function Cover({ slug, chips = [], small }) {
    const [color, art] = ART[slug] || ['#eef6f5', null];
    return (
        <div style={{ backgroundColor: color }} className={small ? '' : 'mt-6 overflow-hidden rounded-2xl'}>
            <svg viewBox="0 0 400 180" aria-hidden="true" className={`mx-auto block w-full ${small ? 'h-44' : 'h-52 sm:h-72'}`}>{art}</svg>
            {!small && (
                <ul className="flex flex-wrap justify-center gap-2 bg-black/10 px-4 py-3">
                    {chips.map((chip) => <li key={chip} className="rounded-full bg-white px-3 py-1 text-sm font-bold text-[#032b2e]">{chip}</li>)}
                </ul>
            )}
        </div>
    );
}
