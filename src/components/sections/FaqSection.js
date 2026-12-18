'use client';
import { useState } from 'react';
import Container from '@/components/ui/Container';
import JsonLd from '@/components/seo/JsonLd';
import { bold } from '@/lib/richText';
import styles from './FaqSection.module.css';

const plain = (text) => text.replace(/\*\*/g, '');

export default function FaqSection({ data }) {
  // every question opens / closes on its own (first one is open at the start)
  // want "only one open at a time"? add  "allowMultiple": false  in the faq JSON
  const multiple = data.allowMultiple !== false;
  const [open, setOpen] = useState(() => new Set(data.items[0] ? [data.items[0].id] : []));

  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(multiple ? prev : []);
      if (prev.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  // SEO: FAQPage structured data (lets Google show the questions in search results)
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: plain(item.answer) },
    })),
  };

  return (
    <section className={styles.section} aria-labelledby="faq-title">
      <Container>
        <header className={styles.head}>
          <h2 id="faq-title" className={styles.heading}>{data.title}</h2>
        </header>

        <div className={styles.list}>
          {data.items.map((item) => {
            const isOpen = open.has(item.id);
            return (
              <div key={item.id} className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}>
                <h3 className={styles.q}>
                  <button
                    type="button"
                    id={`faq-q-${item.id}`}
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${item.id}`}
                    onClick={() => toggle(item.id)}
                  >
                    {item.question}
                  </button>
                </h3>

                {/* every answer stays in the HTML (good for SEO); closed ones are only collapsed */}
                <div
                  id={`faq-a-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-q-${item.id}`}
                  className={`${styles.panel} ${isOpen ? styles.panelOpen : ''}`}
                >
                  <div className={styles.clip}>
                    <p className={styles.answer}>{bold(item.answer)}</p>
                  </div>
                </div>

                {/* round + / − icon: mouse-clickable copy of the question button */}
                <button
                  type="button"
                  className={styles.icon}
                  tabIndex={-1}
                  aria-hidden="true"
                  onClick={() => toggle(item.id)}
                />
              </div>
            );
          })}
        </div>
      </Container>
      <JsonLd data={schema} />
    </section>
  );
}