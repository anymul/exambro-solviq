import { useRef, useState } from 'react';
import { BTN_TEAL, PRINT_SHEET_CSS } from './tokens';

// The lesson plan as a sheet of paper: type straight onto it, then print on A4.
const BLANK = {
    info: {}, objectives: ['', '', ''], prior: '', aids: '',
    steps: [['Introduction'], ['Explanation'], ['Activity'], ['Practice'], ['Recap']],
    check: '', homework: '', reflection: '',
};

const EXAMPLE = {
    info: { School: 'Sample Public School', Teacher: 'R. Kumar', Class: '7', Section: 'A', Subject: 'Science', Date: '12-07-2027', Chapter: 'Nutrition in Plants', Topic: 'Photosynthesis', Period: '3', Duration: '40 minutes' },
    objectives: ['Name what a plant needs to make food.', 'State what photosynthesis produces.', 'Explain why a plant kept in the dark turns pale.'],
    prior: 'Students know the parts of a plant. Opening question: where does a plant get its food?',
    aids: 'Leaf diagram chart, a potted plant, NCERT textbook.',
    steps: [
        ['Introduction', '5', 'Asks the opening question and notes answers on the board.', 'Share their guesses.'],
        ['Explanation', '12', 'Explains sunlight, water, carbon dioxide and chlorophyll. Writes the word equation.', 'Copy the equation and ask doubts.'],
        ['Activity', '10', 'Hands out an unlabelled leaf diagram.', 'In pairs, label what goes in and what comes out.'],
        ['Practice', '8', 'Asks why a plant kept in the dark turns pale.', 'Answer in two lines in the notebook.'],
        ['Recap', '5', 'Calls on three students.', 'Each states one thing learned.'],
    ],
    check: 'Oral questions during recap; notebook answers checked before the bell.',
    homework: 'Draw and label the process of photosynthesis.',
    reflection: '',
};

const HEAD = 'border border-gray-500 bg-gray-100 px-1 py-1.5 sm:px-2 text-left font-bold align-top print:py-0.5';
const CELL = 'border border-gray-500 px-1 py-1.5 sm:px-2 align-top print:py-0.5';

// A spot on the paper that can be typed into.
const Write = ({ label, children, className = '' }) => (
    <div
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-label={label}
        className={`min-h-[1.5em] whitespace-pre-wrap rounded-sm outline-none focus:bg-yellow-50 print:bg-transparent ${className}`}
    >
        {children}
    </div>
);

const Block = ({ title, value, lines = 2 }) => (
    <>
        <p className="mt-4 print:mt-2 border border-b-0 border-gray-500 bg-gray-100 px-2 py-1 font-bold print:break-after-avoid">{title}</p>
        <div className="border border-gray-500 px-2 py-1.5 print:py-0.5 print:break-inside-avoid" style={{ minHeight: `${lines * 1.5}em` }}>
            <Write label={title}>{value}</Write>
        </div>
    </>
);

function Paper({ data }) {
    const field = (name) => (
        <>
            <th scope="row" className={`${HEAD} w-[18%]`}>{name}</th>
            <td className={`${CELL} w-[32%]`}><Write label={name}>{data.info[name]}</Write></td>
        </>
    );
    return (
        <div className="mx-auto max-w-[794px] break-words bg-white p-3 font-serif text-[11px] sm:p-8 sm:text-[13px] leading-snug text-black shadow-xl ring-1 ring-gray-300 print:max-w-none print:p-0 print:text-[11px] print:leading-tight print:shadow-none print:ring-0">
            <p className="text-center text-xl font-bold uppercase tracking-wide">Daily Lesson Plan</p>
            <p className="mx-auto mt-1 h-0.5 w-40 bg-black" aria-hidden="true" />
            <table className="mt-5 print:mt-3 w-full table-fixed border-collapse">
                <tbody>
                    {[['School', 'Teacher'], ['Class', 'Section'], ['Subject', 'Date'], ['Chapter', 'Topic'], ['Period', 'Duration']].map(([a, b]) => (
                        <tr key={a}>{field(a)}{field(b)}</tr>
                    ))}
                </tbody>
            </table>

            <p className="mt-4 print:mt-2 border border-b-0 border-gray-500 bg-gray-100 px-2 py-1 font-bold">Learning objectives: by the end of the class, students will be able to</p>
            <ol className="border border-gray-500 px-2 py-1.5 print:py-0.5">
                {data.objectives.map((o, i) => (
                    <li key={i} className="flex gap-2 border-b border-dotted border-gray-400 py-1 last:border-0 print:py-0.5">
                        <span>{i + 1}.</span><Write label={`Objective ${i + 1}`} className="flex-1">{o}</Write>
                    </li>
                ))}
            </ol>

            <Block title="Previous knowledge and opening question" value={data.prior} />
            <Block title="Teaching aids" value={data.aids} />

            <table className="mt-4 print:mt-2 w-full table-fixed border-collapse">
                <thead>
                    <tr>
                        <th scope="col" className={`${HEAD} w-[24%] sm:w-[18%]`}>Stage</th>
                        <th scope="col" className={`${HEAD} w-[10%] sm:w-[9%]`}>Min</th>
                        <th scope="col" className={HEAD}>Teacher does</th>
                        <th scope="col" className={HEAD}>Students do</th>
                    </tr>
                </thead>
                <tbody>
                    {data.steps.map(([stage, min, teacher, students]) => (
                        <tr key={stage} className="h-14 print:h-9 print:break-inside-avoid">
                            <th scope="row" className={`${HEAD} text-[10px] sm:text-[13px] print:text-[11px]`}>{stage}</th>
                            <td className={CELL}><Write label={`${stage} minutes`}>{min}</Write></td>
                            <td className={CELL}><Write label={`${stage}: teacher does`}>{teacher}</Write></td>
                            <td className={CELL}><Write label={`${stage}: students do`}>{students}</Write></td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <Block title="Check for learning" value={data.check} />
            <Block title="Homework" value={data.homework} />
            <Block title="Reflection (after class): what worked, who needs help" value={data.reflection} lines={3} />

            <div className="mt-12 print:mt-8 flex justify-between gap-6 print:break-inside-avoid">
                <p>Teacher’s signature: ______________</p>
                <p>Principal / Coordinator: ______________</p>
            </div>
        </div>
    );
}

export default function LessonPlanSheet() {
    const [example, setExample] = useState(true);
    const used = useRef(false);

    const track = () => {
        if (used.current) return;
        used.current = true;
        window.gtag?.('event', 'coachone_document_maker_use', { document: 'lesson-plan' });
    };

    return (
        <div className="mt-6">
            <style>{`${PRINT_SHEET_CSS} @page { margin: 12mm; }`}</style>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Choose a sheet">
                {[[true, 'Filled example'], [false, 'Blank sheet']].map(([value, label]) => (
                    <button
                        key={label}
                        type="button"
                        aria-pressed={example === value}
                        onClick={() => setExample(value)}
                        className={`rounded-lg border border-[#01696f] px-4 py-2 text-sm font-bold ${example === value ? 'bg-[#01696f] text-white' : 'text-[#01696f]'}`}
                    >
                        {label}
                    </button>
                ))}
                <button type="button" onClick={() => { track(); window.print(); }} className={`${BTN_TEAL} ml-auto`}>Print or save as PDF</button>
            </div>
            <div className="mt-4 rounded-xl bg-[#e9eeee] p-2 sm:p-6 print:bg-white print:p-0">
                {/* Both sheets stay mounted so typing survives switching between them. */}
                <div id="print-sheet" onInput={track}>
                    <div hidden={!example}><Paper data={EXAMPLE} /></div>
                    <div hidden={example}><Paper data={BLANK} /></div>
                </div>
            </div>
        </div>
    );
}
