import { useRef, useState } from 'react';
import { BTN_TEAL, PRINT_SHEET_CSS } from './tokens';

// Free printable school and coaching documents for the blog. Everything stays in the browser;
// printing shows only the sheet.

const ORG = [['org', 'School name'], ['address', 'Address']];

const DOCS = {
    bonafide: {
        title: 'Bonafide certificate',
        sign: 'Principal',
        fields: [...ORG, ['number', 'Certificate number'], ['date', 'Date of issue', 'date'], ['student', 'Student name'], ['parent', 'Parent or guardian'], ['klass', 'Class and section'], ['session', 'Session'], ['admission', 'Admission number'], ['dob', 'Date of birth', 'date'], ['purpose', 'Purpose']],
        text: (v) => [`This is to certify that ${v('student')}, son/daughter of ${v('parent')}, is a bonafide student of this school, studying in class ${v('klass')} during the session ${v('session')}. The admission number is ${v('admission')} and the date of birth as per school records is ${v('dob')}.`, `This certificate is issued on request for the purpose of ${v('purpose')}.`],
    },
    transfer: {
        title: 'Transfer certificate',
        sign: 'Principal',
        fields: [...ORG, ['number', 'TC number'], ['date', 'Date of issue', 'date'], ['admission', 'Admission number'], ['student', 'Student name'], ['mother', "Mother's name"], ['father', "Father's or guardian's name"], ['dob', 'Date of birth', 'date'], ['joined', 'Date of admission', 'date'], ['klass', 'Class last studied'], ['result', 'Result and promotion'], ['dues', 'Fees paid up to'], ['attendance', 'Attendance (days present / working days)'], ['left', 'Date of leaving', 'date'], ['reason', 'Reason for leaving'], ['conduct', 'General conduct']],
        rows: ['admission', 'student', 'mother', 'father', 'dob', 'joined', 'klass', 'result', 'dues', 'attendance', 'left', 'reason', 'conduct'],
    },
    experience: {
        title: 'Experience certificate',
        sign: 'Principal / Head of institution',
        fields: [...ORG, ['number', 'Reference number'], ['date', 'Date of issue', 'date'], ['teacher', 'Teacher name'], ['post', 'Designation'], ['subject', 'Subject'], ['klass', 'Classes taught'], ['from', 'Working from', 'date'], ['to', 'Working until', 'date'], ['conduct', 'Conduct and performance']],
        text: (v) => [`This is to certify that ${v('teacher')} worked in this institution as ${v('post')}, teaching ${v('subject')} to classes ${v('klass')}, from ${v('from')} to ${v('to')}.`, `During this period the conduct and performance were ${v('conduct')}.`, 'We wish them success in the future.'],
    },
    admission: {
        title: 'Admission form',
        sign: 'Parent / Guardian',
        fields: [['org', 'Institute name'], ['address', 'Address and phone']],
        blanks: ['Student name', 'Date of birth', 'Class and board', 'School name', 'Subjects and batch', 'Preferred timing', "Father's name", "Mother's name", 'Parent mobile (WhatsApp)', 'Student mobile', 'Home address', 'How did you hear about us?', 'Date of joining', 'Fee agreed and due date'],
    },
};

export default function DocumentMaker({ kind }) {
    const doc = DOCS[kind];
    const [values, setValues] = useState({});
    const used = useRef(false);

    const set = (key, value) => {
        setValues((old) => ({ ...old, [key]: value }));
        if (!used.current) {
            used.current = true;
            window.gtag?.('event', 'coachone_document_maker_use', { document: kind });
        }
    };

    const types = Object.fromEntries(doc.fields.map(([key, , type]) => [key, type]));
    const show = (key) => {
        const value = values[key];
        if (!value) return '__________';
        return types[key] === 'date' ? value.split('-').reverse().join('-') : value;
    };
    const labels = Object.fromEntries(doc.fields.map(([key, label]) => [key, label]));

    return (
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-2">
            <style>{PRINT_SHEET_CSS}</style>
            <div className="grid gap-4 sm:grid-cols-2">
                {doc.fields.map(([key, label, type = 'text']) => (
                    <label key={key} className="block text-sm font-bold text-[#032b2e]">
                        {label}
                        <input
                            type={type}
                            value={values[key] || ''}
                            onChange={(e) => set(key, e.target.value)}
                            className="mt-1.5 block h-12 w-full min-w-0 rounded-xl border border-[#cfe3e1] bg-white px-3 text-base font-normal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01696f]"
                        />
                    </label>
                ))}
            </div>
            <div>
                <div id="print-sheet" className="rounded-xl border border-gray-400 bg-white p-6 text-sm leading-relaxed text-black">
                    <p className="text-center text-lg font-bold">{values.org || (kind === 'admission' ? 'Your institute name' : 'Your school name')}</p>
                    <p className="text-center text-xs">{values.address || 'Address'}</p>
                    <p className="mt-4 border-y border-gray-400 py-1.5 text-center font-bold uppercase">{doc.title}</p>
                    {!doc.blanks && (
                        <p className="mt-3 flex justify-between gap-4 text-xs"><span>No. {show('number')}</span><span>Date: {show('date')}</span></p>
                    )}
                    {doc.text?.(show).map((line) => <p key={line} className="mt-4">{line}</p>)}
                    {doc.rows && (
                        <dl className="mt-3 space-y-2">
                            {doc.rows.map((key, i) => (
                                <div key={key} className="flex justify-between gap-4 border-b border-dotted border-gray-300 pb-1">
                                    <dt>{i + 1}. {labels[key]}</dt>
                                    <dd className="text-right font-bold">{values[key] ? show(key) : ''}</dd>
                                </div>
                            ))}
                        </dl>
                    )}
                    {doc.blanks?.map((label) => <p key={label} className="border-b border-gray-300 pt-5">{label}:</p>)}
                    <p className="mt-14 text-right text-xs">{doc.sign}{doc.blanks ? '' : ' (signature and seal)'}: ____________________</p>
                </div>
                <button type="button" onClick={() => window.print()} className={`${BTN_TEAL} mt-4 w-full`}>Print or save as PDF</button>
            </div>
        </div>
    );
}
