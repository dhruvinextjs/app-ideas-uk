'use client';
import { useEffect, useRef, useState } from 'react';

/* Element viewport me aate hi data-anim="shown" ho jata hai (refresh par bhi chalta hai) */
export default function AnimateIn({ as: Tag = 'div', children, ...props }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setShown(true); return; }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } },
      { threshold: 0.15, rootMargin: '0px 0px -5% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <Tag ref={ref} data-anim={shown ? 'shown' : 'hidden'} {...props}>{children}</Tag>;
}