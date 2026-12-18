import Link from 'next/link';
import Button from '@/components/ui/Button';
import styles from './MegaMenu.module.css';

/* black glyphs shown inside the coloured diamonds */
const ICONS = {
  about: (
    <>
      <circle cx="10" cy="7" r="3.2" />
      <path d="M3.5 18c0-3.6 2.9-5.6 6.5-5.6s6.5 2 6.5 5.6z" />
      <rect x="15.5" y="13" width="6.5" height="5" rx="1.2" fill="none" stroke="#111" strokeWidth="1.2" />
    </>
  ),
  process: (
    <>
      <circle cx="10" cy="10" r="5" fill="none" stroke="#111" strokeWidth="3" />
      <circle cx="10" cy="10" r="7.3" fill="none" stroke="#111" strokeWidth="2.4" strokeDasharray="2.3 2.3" />
      <circle cx="17.5" cy="17.5" r="2.6" fill="none" stroke="#111" strokeWidth="2" />
      <circle cx="17.5" cy="17.5" r="4" fill="none" stroke="#111" strokeWidth="1.6" strokeDasharray="1.6 1.6" />
    </>
  ),
  team: (
    <>
      <circle cx="12" cy="7" r="3" />
      <path d="M6.5 18c0-3.2 2.5-5 5.5-5s5.5 1.8 5.5 5z" />
      <circle cx="5.5" cy="9" r="2.2" />
      <path d="M1 17c0-2.4 1.8-4 4.5-4 .9 0 1.7.2 2.3.5-1.3 1-2 2.2-2.2 3.5z" />
      <circle cx="18.5" cy="9" r="2.2" />
      <path d="M23 17c0-2.4-1.8-4-4.5-4-.9 0-1.7.2-2.3.5 1.3 1 2 2.2 2.2 3.5z" />
    </>
  ),
  testimonial: (
    <>
      <circle cx="8" cy="14" r="3.3" />
      <circle cx="17" cy="14" r="3.3" />
      <path d="M4.8 14C4.8 9.5 7 7.3 10 6.5v2c-1.3.7-2 1.8-2.2 3.5zM13.8 14c0-4.5 2.2-6.7 5.2-7.5v2c-1.3.7-2 1.8-2.2 3.5z" />
    </>
  ),
  careers: (
    <>
      <rect x="3" y="15" width="3.2" height="5" />
      <rect x="8" y="12" width="3.2" height="8" />
      <rect x="13" y="9" width="3.2" height="11" />
      <path d="M19 2.5l1.1 2.3 2.4.3-1.8 1.7.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.7 2.4-.3z" />
    </>
  ),
  life: (
    <>
      <path d="M12 5a5 5 0 00-3 9v2.5h6V14a5 5 0 00-3-9z" fill="none" stroke="#111" strokeWidth="1.6" />
      <path d="M10 19h4M12 1.5v1.6M4.5 5l1.2 1.1M19.5 5l-1.2 1.1M2.5 11h1.6M19.9 11h1.6M10.5 11.5l1.5 2 1.5-2" fill="none" stroke="#111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

export default function MegaMenu({ data }) {
  return (
    <div className={styles.panel}>
      <div className={styles.inner}>
        <ul className={styles.grid}>
          {data.items.map((item, i) => (
            <li key={item.href} className={styles.cell} style={{ '--i': i }}>
              <Link href={item.href} className={styles.link}>
                <span className={styles.diamond} style={{ '--bg': item.color }}>
                  <span className={styles.glyph}>
                    <svg viewBox="0 0 24 24" fill="#111" aria-hidden="true" focusable="false">
                      {ICONS[item.icon] || ICONS.about}
                    </svg>
                  </span>
                </span>
                <span className={styles.text}>
                  <span className={styles.label}>{item.label}</span>
                  <span className={styles.desc}>{item.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.ctaRow} style={{ '--i': data.items.length }}>
          <p className={styles.title}>{data.title}</p>
          <Button href={data.cta.href} className={styles.cta}>{data.cta.label}</Button>
        </div>
      </div>
    </div>
  );
}