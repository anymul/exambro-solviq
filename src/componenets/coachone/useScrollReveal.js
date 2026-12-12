import { useEffect } from 'react';

// Arms every [data-reveal] element that starts below the fold and releases it as it scrolls into view.
// Server-rendered HTML is fully visible; nothing is hidden unless this runs, and not at all under reduced motion.
export default function useScrollReveal() {
    useEffect(() => {
        if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                e.target.classList.remove('sc-pending');
                e.target.classList.add('sc-in');
                io.unobserve(e.target);
            });
        }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
        const armed = [];
        document.querySelectorAll('[data-reveal]').forEach((el) => {
            if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
            el.classList.add('sc-pending');
            armed.push(el);
            io.observe(el);
        });
        return () => {
            io.disconnect();
            armed.forEach((el) => el.classList.remove('sc-pending'));
        };
    }, []);
}
