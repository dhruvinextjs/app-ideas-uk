'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import { Icon } from '@/lib/icons';
import styles from './CaseStudySlider.module.css';

/* small line icons for the methodology steps */
const STEP_ICONS = {
  search: (<><circle cx="11" cy="11" r="6.5" /><path d="M16 16l5 5" /></>),
  target: (<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5.5" /><circle cx="12" cy="12" r="2" /></>),
  pen: (<><path d="M12 3l6 7-3 9H9l-3-9z" /><circle cx="12" cy="11" r="1.6" /><path d="M12 19v2" /></>),
  code: (<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" />),
  rocket: (<><path d="M12 3c3 2 5 5 5 9l-2 3H9l-2-3c0-4 2-7 5-9z" /><circle cx="12" cy="10" r="1.6" /><path d="M9 15l-3 3M15 15l3 3M12 17v4" /></>),
  chat: (<path d="M4 5h16v11H9l-5 4z" />),
  shield: (<><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M8.5 12l2.5 2.5L16 9.5" /></>),
  chart: (<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6" />),
};

function StepIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {STEP_ICONS[name] || STEP_ICONS.search}
    </svg>
  );
}

export default function CaseStudySlider({ data }) {
  const items = data.items;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);

  // autoplay (restarts after every manual change; off for "reduce motion")
  useEffect(() => {
    if (paused || items.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % items.length), 6000);
    return () => clearInterval(id);
  }, [paused, active, items.length]);

  const go = (dir) => setActive((a) => (a + dir + items.length) % items.length);

  function onTouchStart(e) {
    touchX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e) {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  }

  // SEO: structured data for every case study (all slides are in the HTML)
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: data.title,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'CreativeWork',
        name: item.title,
        description: `${item.challenge} ${item.solution}`,
        genre: item.tag,
      },
    })),
  };

  return (
    <section className={styles.section} aria-labelledby="case-title">
      <Container>
        <header className={styles.head}>
          <h2 id="case-title" className={styles.heading}>{data.title}</h2>
          <p className={styles.intro}>{data.intro}</p>
        </header>

        <div
          className={styles.card}
          role="region"
          aria-roledescription="carousel"
          aria-label={data.title}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className={styles.slides}>
            {items.map((item, i) => (
              <article
                key={item.id}
                className={`${styles.slide} ${i === active ? styles.slideActive : ''}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${items.length}`}
              >
                {/* LEFT: story */}
                <div className={styles.left}>
                  <p className={styles.tag}>{item.tag}</p>
                  <h3 className={styles.title}>{item.title}</h3>

                  <h4 className={styles.label}>{data.labels.challenge}</h4>
                  <p className={styles.text}>{item.challenge}</p>

                  <h4 className={styles.label}>{data.labels.solution}</h4>
                  <p className={styles.text}>{item.solution}</p>

                  <div className={styles.stat}>
                    <strong className={styles.statValue}>{item.stat.value}</strong>
                    <span className={styles.statLabel}>{item.stat.label}</span>
                  </div>
                </div>

                {/* RIGHT: methodology + outcome */}
                <div className={styles.right}>
                  <h4 className={styles.method}>{data.methodologyTitle}</h4>

                  <ol className={styles.steps}>
                    {item.steps.map((step) => (
                      <li key={step.title} className={styles.step}>
                        <span className={styles.stepIcon}><StepIcon name={step.icon} /></span>
                        <strong className={styles.stepTitle}>{step.title}</strong>
                        <span className={styles.stepDesc}>{step.description}</span>
                      </li>
                    ))}
                  </ol>

                  <div className={styles.outcome}>
                    <h4 className={styles.outcomeTitle}>{data.labels.outcome}</h4>
                    <p className={styles.outcomeText}>{item.outcome}</p>
                    {item.href ? (
                      <Link href={item.href} className={styles.go} aria-label={`Read the ${item.title} case study`}>
                        <Icon name="ArrowRight" size={22} strokeWidth={2.2} />
                      </Link>
                    ) : (
                      <span className={styles.go} aria-hidden="true">
                        <Icon name="ArrowRight" size={22} strokeWidth={2.2} />
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* PAGINATION DOTS */}
        <div className={styles.dots} role="group" aria-label="Choose a case study">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
              aria-label={`Show case study ${i + 1}: ${item.title}`}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => setActive(i)}
            />
          ))}
        </div>

        <div className={styles.ctaWrap}>
          <Button href={data.cta.href} className={styles.cta}>{data.cta.label}</Button>
        </div>
      </Container>
      <JsonLd data={schema} />
    </section>
  );
}