'use client';
import { useState } from 'react';
import Image from 'next/image';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { Icon } from '@/lib/icons';
import { bold } from '@/lib/richText';
import styles from './ServicesTabs.module.css';

export default function ServicesTabs({ data }) {
  const [active, setActive] = useState(0);
  const current = data.items[active];

  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.tabs} role="tablist" aria-label={data.ariaLabel} aria-orientation="vertical">
            {data.items.map((item, i) => (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                role="tab"
                type="button"
                aria-selected={i === active}
                aria-controls="service-panel"
                className={`${styles.tab} ${i === active ? styles.tabActive : ''}`}
                onClick={() => setActive(i)}
              >
                <span className={styles.tabIcon}><Icon name={item.icon} size={18} /></span>
                <span className={styles.tabText}>
                  <span className={styles.tabNum}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={styles.tabTitle}>{item.title}</span>
                </span>
                {i === active && <Icon name="ChevronRight" size={18} className={styles.chev} />}
              </button>
            ))}
          </div>

          <div className={styles.robot}>
            <span className={styles.circle} aria-hidden="true" />
            <Image
              key={current.id}
              src={current.image.src}
              alt={current.image.alt}
              width={360}
              height={380}
              className={styles.robotImg}
            />
          </div>

          <div id="service-panel" role="tabpanel" aria-labelledby={`tab-${current.id}`} className={styles.panel}>
            <h2 className={styles.heading}>{current.title}</h2>
            <p className={styles.text}>{bold(current.description)}</p>
            <Button href={current.cta.href}>{current.cta.label}</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
