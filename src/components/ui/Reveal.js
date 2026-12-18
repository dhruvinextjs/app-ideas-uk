'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './Reveal.module.css';

/**
 * Slides + fades its children in from a side when scrolled into view.
 * from: 'left' | 'right'
 * Without JavaScript (or with "reduce motion") content is simply visible.
 */
export default function Reveal({ children, from = 'left', delay = 0, className = '' }) {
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
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${className}`}
      data-from={from}
      data-state={state}
      style={{ '--delay': `${delay}ms` }}
    >
      {children}
    </div>
  );
}