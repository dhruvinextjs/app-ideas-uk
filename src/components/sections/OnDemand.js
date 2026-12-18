'use client';
import { useState } from 'react';
import Container from '@/components/ui/Container';
import { Icon } from '@/lib/icons';
import { bold, highlight } from '@/lib/richText';
import styles from './OnDemand.module.css';

/**
 * All panels are rendered in the HTML (inactive ones use the `hidden` attribute),
 * so search engines can read every product's content, not only the active tab.
 */
export default function OnDemand({ data }) {
  const [active, setActive] = useState(0);

  return (
    <section className={styles.section} aria-labelledby="ondemand-title">
      <Container>
        <h2 id="ondemand-title" className={styles.title}>{data.title}</h2>

        <div className={styles.wrap}>
          <div className={styles.tabs} role="tablist" aria-label={data.title} aria-orientation="vertical">
            {data.items.map((item, i) => (
              <button
                key={item.id}
                id={`od-tab-${item.id}`}
                role="tab"
                type="button"
                aria-selected={i === active}
                aria-controls={`od-panel-${item.id}`}
                className={`${styles.tab} ${i === active ? styles.tabActive : ''}`}
                onClick={() => setActive(i)}
              >
                <span className={styles.tabIcon}><Icon name={item.icon} size={34} strokeWidth={1.8} /></span>
                <span className={styles.tabLabel}>{item.label}</span>
                <span className={styles.tabNum} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.tabArrow} aria-hidden="true">
                  <Icon name={i === active ? 'ArrowDownRight' : 'ArrowUpRight'} size={11} strokeWidth={2.5} />
                </span>
              </button>
            ))}
          </div>

          {data.items.map((item, i) => (
            <div
              key={item.id}
              id={`od-panel-${item.id}`}
              role="tabpanel"
              aria-labelledby={`od-tab-${item.id}`}
              hidden={i !== active}
              className={styles.panel}
            >
              <h3 className={styles.heading}>{highlight(item.heading, styles.highlight)}</h3>
              <div className={styles.text}>
                {item.description.split(/\n\s*\n/).map((para, k) => (
                  <p key={k}>{bold(para)}</p>
                ))}
              </div>
              <ul className={styles.features}>
                {item.features.map((f) => (
                  <li key={f.label} className={styles.feature}>
                    <Icon name={f.icon} size={44} strokeWidth={1.4} />
                    <span>{f.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
