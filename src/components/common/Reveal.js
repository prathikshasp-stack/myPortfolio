import { useEffect, useRef, useState } from 'react';

/**
 * Subtle one-time reveal animation on scroll using IntersectionObserver.
 * Falls back immediately to visible when observers are unavailable or
 * when the user prefers reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  className = '',
  as: Component = 'div',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return prefersReduced || typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (visible) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.08,
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const classes = ['reveal', visible ? 'reveal--visible' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <Component
      ref={ref}
      className={classes}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </Component>
  );
}
