'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import styles from './Testimonials.module.css';

function PlayIcon() {
  return (
    <svg viewBox="0 0 26 26" aria-hidden="true" focusable="false">
      <circle cx="13" cy="13" r="13" fill="#fff" />
      <path d="M10.4 8.3v9.4a.6.6 0 0 0 .9.5l7.6-4.7a.6.6 0 0 0 0-1l-7.6-4.7a.6.6 0 0 0-.9.5z" fill="#f00" />
    </svg>
  );
}

/**
 * Video thumbnail + play button. Click opens the YouTube video in a popup
 * (video is loaded ONLY after click → page stays fast, good for SEO / Core Web Vitals).
 */
export default function TestimonialVideo({ name, videoId, image }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      trigger?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className={styles.thumb}>
      <Image
        src={image.src}
        alt={image.alt || `${name} client testimonial video`}
        fill
        sizes="226px"
        className={styles.thumbImg}
      />

      {videoId ? (
        <button
          ref={triggerRef}
          type="button"
          className={styles.play}
          onClick={() => setOpen(true)}
          aria-label={`Play video testimonial from ${name}`}
          aria-haspopup="dialog"
        >
          <span className={styles.icon}><PlayIcon /></span>
        </button>
      ) : (
        <span className={styles.play} aria-hidden="true">
          <span className={styles.icon}><PlayIcon /></span>
        </span>
      )}

      {open && mounted &&
        createPortal(
          <div className={styles.modal} role="dialog" aria-modal="true" aria-label={`${name} video testimonial`} onClick={close}>
            <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
              <button ref={closeRef} type="button" className={styles.close} onClick={close} aria-label="Close video">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
              <div className={styles.frame}>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                  title={`${name} – client testimonial video`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}