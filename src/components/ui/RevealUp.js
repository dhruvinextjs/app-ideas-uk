'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './RevealUp.module.css';

/**
 * Slides + fades content UP from the bottom when scrolled into view.
 * mode="self"  → the wrapper itself rises (use for headings / single blocks)
 * mode="items" → every child marked data-reveal-item rises one after another (stagger,
 *                set style={{'--i': index}} on the child)
 * Without JavaScript (or with "reduce motion") content is simply visible.
 */
export default function RevealUp({ children, mode = 'self', delay = 0, className = '' }) {
  const ref = useRef(null);
  const [state, setState] = useState('static'); // static (SSR / no-JS) → hidden → shown

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;

    // already on screen when the page loaded → leave it visible
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) return;

    setState('hidden');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('shown');
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${className}`}
      data-mode={mode}
      data-state={state}
      style={{ '--delay': `${delay}ms` }}
    >
      {children}
    </div>
  );
}