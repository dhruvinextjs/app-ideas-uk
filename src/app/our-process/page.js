import { Roboto } from 'next/font/google';
import page from '@/content/our-process.json';
import { buildMetadata } from '@/lib/seo';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import JsonLd from '@/components/seo/JsonLd';
import styles from './page.module.css';

// the live page uses Roboto for the heading and the paragraphs
const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
  display: 'swap',
});

export const metadata = buildMetadata(page.seo);

/* ---------- step icons (shown in the hero circles and on the cards) ---------- */
const P = '#5b2a86';      // outline purple
const L = '#eee2f8';      // light fill
const M = '#d9b8f5';      // medium fill
const Y = '#f7b731';      // yellow accent

const ICONS = {
  document: (
    <>
      <rect x="17" y="12" width="21" height="27" rx="3" fill={M} stroke={P} strokeWidth="2.2" />
      <path d="M14 7h11l5 5v22a3 3 0 01-3 3H14a3 3 0 01-3-3V10a3 3 0 013-3z" fill={L} stroke={P} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M25 7v5h5" fill="none" stroke={P} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M15 19h10M15 24h10M15 29h6" stroke={P} strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  qa: (
    <>
      <path d="M6 7h20a3 3 0 013 3v10a3 3 0 01-3 3h-8l-6 5v-5H6a3 3 0 01-3-3V10a3 3 0 013-3z" fill={Y} stroke={P} strokeWidth="2" strokeLinejoin="round" />
      <text x="15.5" y="19" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="11" fontWeight="700" fill="#fff">Q</text>
      <path d="M24 24h14a3 3 0 013 3v9a3 3 0 01-3 3h-3v5l-6-5h-5a3 3 0 01-3-3v-9a3 3 0 013-3z" fill={P} />
      <text x="31" y="36" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="10" fontWeight="700" fill="#fff">A</text>
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="8" width="23" height="32" rx="3" fill={L} stroke={P} strokeWidth="2" />
      <rect x="11" y="5" width="11" height="6" rx="2" fill={Y} stroke={P} strokeWidth="2" />
      <g fill={Y}>
        <rect x="9" y="16" width="3.2" height="3.2" />
        <rect x="9" y="23" width="3.2" height="3.2" />
        <rect x="9" y="30" width="3.2" height="3.2" />
      </g>
      <path d="M15 17.6h9M15 24.6h9M15 31.6h9" stroke={P} strokeWidth="2" strokeLinecap="round" />
      <rect x="26" y="20" width="17" height="23" rx="2.5" fill={P} />
      <rect x="29" y="23" width="11" height="5.5" fill={L} />
      <g fill={L}>
        <circle cx="31" cy="33" r="1.4" /><circle cx="35" cy="33" r="1.4" /><circle cx="39" cy="33" r="1.4" />
        <circle cx="31" cy="38" r="1.4" /><circle cx="35" cy="38" r="1.4" /><circle cx="39" cy="38" r="1.4" />
      </g>
    </>
  ),
  mobile: (
    <>
      <rect x="8" y="4" width="21" height="40" rx="4" fill={L} stroke={P} strokeWidth="2.2" />
      <path d="M15 8h7" stroke={P} strokeWidth="2" strokeLinecap="round" />
      <circle cx="31" cy="26" r="9.5" fill="none" stroke={P} strokeWidth="3" strokeDasharray="3.4 2.2" />
      <circle cx="31" cy="26" r="7" fill={M} stroke={P} strokeWidth="2" />
      <path d="M27.5 26l2.5 2.5 5-5" fill="none" stroke={P} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M38 6l1.5 3.2M43 10l-3.2 1.4M36 3v3" stroke={Y} strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  magnify: (
    <>
      <circle cx="21" cy="20" r="14" fill={L} stroke={P} strokeWidth="2.4" />
      <rect x="13.5" y="19" width="4" height="10" fill={Y} />
      <rect x="19" y="12" width="4" height="17" fill="#e0662b" />
      <rect x="24.5" y="16" width="4" height="13" fill={P} />
      <path d="M31 31l11 12" stroke={P} strokeWidth="4.6" strokeLinecap="round" />
    </>
  ),
  headset: (
    <>
      <path d="M8 27v-4a16 16 0 0132 0v4" fill="none" stroke={P} strokeWidth="2.4" />
      <rect x="4" y="22" width="9" height="15" rx="4" fill={M} stroke={P} strokeWidth="2.2" />
      <rect x="35" y="22" width="9" height="15" rx="4" fill={M} stroke={P} strokeWidth="2.2" />
      <path d="M40 37c0 5-4 7-9 7h-5" fill="none" stroke={P} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="24" cy="44" r="2" fill={P} />
      <rect x="14" y="19" width="20" height="14" rx="3.5" fill={L} stroke={P} strokeWidth="2" />
      <g fill={P}><circle cx="20" cy="26" r="1.3" /><circle cx="24" cy="26" r="1.3" /><circle cx="28" cy="26" r="1.3" /></g>
    </>
  ),
};

function StepIcon({ name }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {ICONS[name] || ICONS.document}
    </svg>
  );
}

// column 1 slides in from the left, column 2 zooms in, column 3 slides in from the right
const ENTRANCE = ['left', 'zoom', 'right'];

export default function OurProcessPage() {
  // SEO: tells Google this page is a step-by-step process
  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: page.title,
    description: page.seo.description,
    step: page.steps.map((s) => ({
      '@type': 'HowToStep',
      position: s.number,
      name: s.title,
      text: s.description,
    })),
  };

  return (
    <div className={roboto.variable}>
      {/* ================= HERO + ARROW INFOGRAPHIC ================= */}
      <section className={styles.hero} aria-labelledby="process-title">
        <Container>
          <h1 id="process-title" className={styles.title}>{page.title}</h1>

          {/* visual summary only (the full text is in the cards below) */}
          <ol className={styles.flow} aria-hidden="true">
            {page.steps.map((s, i) => (
              <li key={s.number} className={styles.node} style={{ '--c': s.color, '--i': i }}>
                <span className={styles.circle}>
                  <span className={styles.disc}><StepIcon name={s.icon} /></span>
                </span>
                <span className={styles.stem} />
                <span className={styles.dot} />
                <span className={styles.seg}>{s.number}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ================= 6 STEP CARDS ================= */}
      <section className={styles.steps} aria-label="Our development process, step by step">
        <div className={styles.wrap}>
          <ol className={styles.grid}>
            {page.steps.map((s, i) => (
              <li key={s.number} className={styles.cell}>
                <Reveal from={ENTRANCE[i % 3]} delay={(i % 3) * 120} className={styles.cellReveal}>
                  <article className={styles.card}>
                    <span className={styles.ring} aria-hidden="true">
                      <span className={styles.ringDisc}><StepIcon name={s.icon} /></span>
                    </span>
                    <h2 className={styles.cardTitle}>{s.number}. {s.title}</h2>
                    <p className={styles.cardText}>{s.description}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <JsonLd data={howTo} />
    </div>
  );
}