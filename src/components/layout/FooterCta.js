'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@/lib/icons';
import styles from './Footer.module.css';

/**
 * The purple banner above the footer. The text + button change per page:
 * if the current page path is found in `data.pages` that entry is used, otherwise `data.default`.
 * (Later the same JSON shape can come from the backend.)
 */
export default function FooterCta({ data }) {
  const raw = usePathname() || '/';
  const path = raw.length > 1 ? raw.replace(/\/+$/, '') : raw;
  const cta = data.pages?.find((p) => p.path === path) || data.default;

  return (
    <section className={styles.cta} aria-label="Contact us">
      <p className={styles.ctaText}>{cta.text}</p>
      <Link href={cta.button.href} className={styles.ctaBtn}>
        <span>{cta.button.label}</span>
        <Icon name="ArrowRight" className={styles.arrow} size={20} strokeWidth={2.2} />
      </Link>
    </section>
  );
}