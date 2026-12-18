'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './Blogs.module.css';

/**
 * Swipe / scroll-snap slider (all slides stay in the HTML → SEO friendly).
 * Shows 3 cards on desktop, 2 on tablet, 1 on mobile. Dots = number of slider positions.
 */
export default function BlogCarousel({ count, children }) {
  const trackRef = useRef(null);
  const [perView, setPerView] = useState(3);
  const [active, setActive] = useState(0);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track || !track.children.length) return null;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = track.children[0].offsetWidth + gap;
    const pv = Math.max(1, Math.round((track.clientWidth + gap) / step));
    return { track, step, pv };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;

    const update = () => {
      const m = measure();
      if (!m) return;
      setPerView(m.pv);
      const max = Math.max(0, count - m.pv);
      setActive(Math.min(max, Math.max(0, Math.round(track.scrollLeft / m.step))));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    track.addEventListener('scroll', onScroll, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(track);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', onScroll);
      ro.disconnect();
    };
  }, [count, measure]);

  const goTo = (i) => {
    const m = measure();
    if (!m) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    m.track.scrollTo({ left: i * m.step, behavior: reduce ? 'auto' : 'smooth' });
  };

  const dots = Math.max(0, count - perView + 1);

  return (
    <>
      <ul ref={trackRef} className={styles.track}>{children}</ul>

      {dots > 1 && (
        <div className={styles.dots} role="group" aria-label="Blog slider navigation" data-reveal-item style={{ '--i': 3 }}>
          {Array.from({ length: dots }, (_, i) => (
            <button
              key={i}
              type="button"
              className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to blog slide ${i + 1} of ${dots}`}
              aria-current={i === active ? 'true' : undefined}
            />
          ))}
        </div>
      )}
    </>
  );
}