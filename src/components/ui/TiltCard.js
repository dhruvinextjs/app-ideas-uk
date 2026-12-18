'use client';
import { useRef } from 'react';

/**
 * <li> that follows the mouse: sets --mx / --my (cursor position) and
 * --rx / --ry (tilt angle) as CSS variables. Only reacts to a real mouse.
 */
export default function TiltCard({ children, className = '', max = 7 }) {
  const ref = useRef(null);
  const frame = useRef(0);

  function onMove(e) {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      el.style.setProperty('--rx', `${((0.5 - y / r.height) * max).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${((x / r.width - 0.5) * max).toFixed(2)}deg`);
    });
  }

  function onLeave() {
    cancelAnimationFrame(frame.current);
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  }

  return (
    <li ref={ref} className={className} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </li>
  );
}