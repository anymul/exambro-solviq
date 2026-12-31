import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getConsent, setConsent, OPEN_CONSENT_EVENT } from '../consent';

// Shown once, after the first render in the browser (never in the prerendered HTML, so it cannot cause a
// hydration mismatch). The footer's "Cookie settings" button opens it again.
export default function ConsentBanner() {
    const [open, setOpen] = useState(false);

    /* eslint-disable react-hooks/set-state-in-effect -- browser-only state: it must not run during prerender */
    useEffect(() => {
        if (getConsent() === null) setOpen(true);
        const reopen = () => setOpen(true);
        window.addEventListener(OPEN_CONSENT_EVENT, reopen);
        return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
    }, []);
    /* eslint-enable react-hooks/set-state-in-effect */

    if (!open) return null;

    const choose = (choice) => {
        setConsent(choice);
        setOpen(false);
    };

    return (
        <div
            role="dialog"
            aria-label="Cookie choices"
            className="fixed inset-x-2 bottom-2 z-[200] mx-auto max-w-3xl rounded-xl border-2 border-[#16193A] bg-white p-3 text-[#16193A] shadow-[5px_5px_0_0_#16193A] sm:inset-x-3 sm:bottom-3 sm:p-5"
        >
            <p className="text-[13px] leading-snug sm:text-sm sm:leading-relaxed">
                We use cookies to see how this site is used and to measure our ads. Nothing is collected for these purposes until you accept, and the
                site works the same either way. See the <Link to="/privacy-policy" className="font-bold underline">privacy policy</Link> and{' '}
                <Link to="/terms-of-service" className="font-bold underline">terms</Link>.
            </p>
            <div className="mt-2.5 flex gap-2.5 sm:mt-3">
                <button
                    type="button"
                    onClick={() => choose('granted')}
                    className="flex-1 rounded-lg border-2 border-[#16193A] bg-[#FFD23F] px-5 py-2 text-sm sm:flex-none font-extrabold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                >
                    Accept
                </button>
                <button
                    type="button"
                    onClick={() => choose('denied')}
                    className="flex-1 rounded-lg border-2 border-[#16193A] bg-white px-5 py-2 text-sm sm:flex-none font-extrabold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                >
                    Decline
                </button>
            </div>
        </div>
    );
}
