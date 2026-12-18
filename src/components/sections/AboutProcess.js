import Image from 'next/image';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import styles from './AboutProcess.module.css';

export default function AboutProcess({ data }) {
  const { about, process } = data;

  // SEO: tells Google these are ordered steps
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: process.title,
    itemListElement: process.steps.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.title.replace(/\n/g, ' '),
    })),
  };

  return (
    <section className={styles.section} aria-labelledby="about-title">
      <Container>
        <div className={styles.inner}>
          {/* ---------- ABOUT ---------- */}
          <div className={styles.about}>
            <h2 id="about-title" className={styles.heading}>{about.title}</h2>
            <h3 className={styles.subtitle}>{about.subtitle}</h3>
            {about.paragraphs.map((p, i) => (
              <p key={i} className={styles.text}>{p}</p>
            ))}
            <Button href={about.cta.href} className={styles.cta}>{about.cta.label}</Button>
          </div>

          {/* ---------- PROCESS ---------- */}
          <div className={styles.process}>
            <h2 id="process-title" className={`${styles.heading} ${styles.headingCenter}`}>
              {process.title}
            </h2>

            <ol className={styles.cards} aria-labelledby="process-title">
              {process.steps.map((step, i) => (
                <li
                  key={step.title}
                  className={`${styles.card} ${i === 0 ? styles.isDefault : ''}`}
                >
                  <span className={styles.blob} aria-hidden="true" />
                  <span className={styles.circle} aria-hidden="true" />
                  <span className={styles.fill} aria-hidden="true" />
                  <Image className={styles.icon} src={step.icon} alt="" width={60} height={48} />
                  <h3 className={styles.title}>{step.title}</h3>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
      <JsonLd data={schema} />
    </section>
  );
}