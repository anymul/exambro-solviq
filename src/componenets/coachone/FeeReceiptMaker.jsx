import { useRef, useState } from 'react';
import { BTN_TEAL } from './tokens';

// Free fee receipt maker for the blog. Everything stays in the browser; printing shows only the receipt.
const FIELDS = [
    ['institute', 'Institute name'],
    ['contact', 'Address and phone'],
    ['number', 'Receipt number'],
    ['date', 'Date', 'date'],
    ['student', 'Student name'],
    ['batch', 'Batch'],
    ['period', 'Fee for', 'text', 'Month or term'],
    ['amount', 'Amount received (Rs)', 'number'],
    ['mode', 'Paid by', 'text', 'Cash, UPI, bank'],
    ['balance', 'Balance due (Rs)', 'number'],
];

const ROWS = [['number', 'Receipt no.'], ['date', 'Date'], ['student', 'Student'], ['batch', 'Batch'], ['period', 'Fee for'], ['mode', 'Paid by'], ['amount', 'Amount received'], ['balance', 'Balance due']];

// Everything except the receipt and its parents is removed from the page, so no blank sheets print.
const PRINT_CSS = '@media print { body :not(:has(#fee-receipt)):not(#fee-receipt):not(#fee-receipt *) { display: none !important; } body :has(#fee-receipt) { display: block !important; margin: 0 !important; padding: 0 !important; min-height: 0 !important; } }';

export default function FeeReceiptMaker() {
    const [v, setV] = useState({});
    const used = useRef(false);

    const set = (key, value) => {
        setV((old) => ({ ...old, [key]: value }));
        if (!used.current) {
            used.current = true;
            window.gtag?.('event', 'coachone_receipt_maker_use');
        }
    };

    const show = (key) => {
        if (!v[key]) return '';
        if (key === 'amount' || key === 'balance') return `Rs ${Number(v[key]).toLocaleString('en-IN')}`;
        if (key === 'date') return v[key].split('-').reverse().join('-');
        return v[key];
    };

    return (
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-2">
            <style>{PRINT_CSS}</style>
            <div className="grid gap-4 sm:grid-cols-2">
                {FIELDS.map(([key, label, type = 'text', hint]) => (
                    <label key={key} className="block text-sm font-bold text-[#032b2e]">
                        {label}
                        <input
                            type={type}
                            value={v[key] || ''}
                            placeholder={hint}
                            onChange={(e) => set(key, e.target.value)}
                            className="mt-1.5 block h-12 w-full min-w-0 rounded-xl border border-[#cfe3e1] bg-white px-3 text-base font-normal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01696f]"
                        />
                    </label>
                ))}
            </div>
            <div className="lg:sticky lg:top-6">
                <div id="fee-receipt" className="rounded-xl border border-gray-400 bg-white p-6 text-sm text-black">
                    <p className="text-lg font-bold">{v.institute || 'Your institute name'}</p>
                    <p className="text-xs">{v.contact || 'Address and phone'}</p>
                    <p className="mt-4 border-y border-gray-400 py-1.5 text-center font-bold uppercase">Fee receipt</p>
                    <dl className="mt-3 space-y-2">
                        {ROWS.map(([key, label]) => (
                            <div key={key} className="flex justify-between gap-4 border-b border-dotted border-gray-300 pb-1">
                                <dt>{label}</dt>
                                <dd className="text-right font-bold">{show(key)}</dd>
                            </div>
                        ))}
                    </dl>
                    <p className="mt-10 text-right text-xs">Received by: ____________________</p>
                </div>
                <button type="button" onClick={() => window.print()} className={`${BTN_TEAL} mt-4 w-full`}>Print or save as PDF</button>
            </div>
        </div>
    );
}
