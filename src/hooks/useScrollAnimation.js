import { useEffect, useRef } from 'react';

/**
 * useScrollAnimation
 * Adds an "is-visible" class to the ref'd element when it enters the viewport.
 * @param {object} options - IntersectionObserver options
 */
export default function useScrollAnimation(options = {}) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add('is-visible');
                    observer.unobserve(el); // animate only once
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px', ...options }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return ref;
}
