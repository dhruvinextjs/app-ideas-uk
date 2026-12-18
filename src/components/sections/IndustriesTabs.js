'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import Container from '@/components/ui/Container';
import JsonLd from '@/components/seo/JsonLd';
import { bold } from '@/lib/richText';
import styles from './IndustriesTabs.module.css';

export default function IndustriesTabs({ data }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const items = data.items;

  // SEO: structured list of the industries served
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: data.title,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.title,
    })),
  };

  function select(i, focus = false) {
    setActive(i);
    if (focus) tabRefs.current[i]?.focus();
  }

  function onKeyDown(e) {
    const n = items.length;
    let next = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (active + 1) % n;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (active - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    if (next !== null) {
      e.preventDefault();
      select(next, true);
    }
  }

  function onTabClick(i, e) {
    select(i);
    // on phones the tabs are a horizontal row: keep the chosen one in view
    if (window.matchMedia('(max-width: 639px)').matches) {
      e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  return (
    <section className={styles.section} aria-labelledby="industries-title">
      <Container>
        <header className={styles.head}>
          <h2 id="industries-title" className={styles.heading}>{data.title}</h2>
          <p className={styles.intro}>{bold(data.intro)}</p>
        </header>

        <div className={styles.wrap}>
          <div className={styles.layout}>
            {/* dark panel background (tabs overlap its left part) */}
            <span className={styles.bg} aria-hidden="true" />

            {/* TABS */}
            <div
              className={styles.tabs}
              role="tablist"
              aria-orientation="vertical"
              aria-label={data.ariaLabel}
              onKeyDown={onKeyDown}
            >
              {items.map((item, i) => (
                <button
                  key={item.id}
                  ref={(el) => (tabRefs.current[i] = el)}
                  id={`ind-tab-${item.id}`}
                  role="tab"
                  type="button"
                  aria-selected={i === active}
                  aria-controls={`ind-panel-${item.id}`}
                  tabIndex={i === active ? 0 : -1}
                  className={`${styles.tab} ${i === active ? styles.tabActive : ''}`}
                  onClick={(e) => onTabClick(i, e)}
                >
                  <Image className={styles.icon} src={item.icon} alt="" width={30} height={30} />
                  <span className={styles.label}>{item.title}</span>
                  <span className={styles.go} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7M8 7h9v9" />
                    </svg>
                  </span>
                </button>
              ))}
            </div>

            {/* PANELS — every panel stays in the HTML (good for SEO), only one is visible */}
            <div className={styles.panels}>
              {items.map((item, i) => (
                <div
                  key={item.id}
                  id={`ind-panel-${item.id}`}
                  role="tabpanel"
                  aria-labelledby={`ind-tab-${item.id}`}
                  className={`${styles.panel} ${i === active ? styles.panelActive : ''}`}
                >
                  <h3 className={styles.panelTitle}>{item.heading || item.title}</h3>
                  <div className={styles.panelBody}>
                    {item.paragraphs.map((p, j) => (
                      <p key={j}>{bold(p)}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
      <JsonLd data={schema} />
    </section>
  );
}