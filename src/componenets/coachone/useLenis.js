import { useEffect } from 'react';

// Smooth, eased wheel scrolling for the page that calls it. Loaded on demand so it never runs during prerender,
// stopped on unmount so other pages keep native scrolling, and skipped when the visitor asks for reduced motion.
export default function useLenis() {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        let lenis;
        let raf = 0;
        let cancelled = false;
        import('lenis').then(({ default: Lenis }) => {
            if (cancelled) return;
            lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, anchors: { offset: -48 } });
            const tick = (time) => {
                lenis.raf(time);
                raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
        });
        return () => {
            cancelled = true;
            cancelAnimationFrame(raf);
            if (lenis) lenis.destroy();
        };
    }, []);
}
