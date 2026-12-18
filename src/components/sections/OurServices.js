import Image from 'next/image';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import JsonLd from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';
import { bold } from '@/lib/richText';
import styles from './OurServices.module.css';

const plain = (text) => text.replace(/\*\*/g, '');

export default function OurServices({ data }) {
  // SEO: structured data so Google understands each service
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: data.title,
    itemListElement: data.items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: item.title,
        description: plain(item.description),
        url: new URL(item.href, siteConfig.url).toString(),
        provider: { '@type': 'Organization', name: siteConfig.name },
      },
    })),
  };

  return (
    <section className={styles.section} aria-labelledby="services-title">
      <Container>
        <header className={styles.head}>
          <h2 id="services-title" className={styles.heading}>{data.title}</h2>
          <p className={styles.intro}>{data.intro}</p>
        </header>

        <ul className={styles.grid}>
          {data.items.map((item) => (
            <li key={item.id} className={styles.card}>
              <span className={styles.blob} aria-hidden="true" />
              <span className={styles.liquid} aria-hidden="true" />

              <div className={styles.content}>
                <Image className={styles.icon} src={item.icon} alt="" width={48} height={48} />

                {/* Link is on the title; ::after stretches it over the whole card */}
                <h3 className={styles.title}>
                  <Link href={item.href} className={styles.link}>{item.title}</Link>
                </h3>

                {/* Short text (visual only) */}
                <div className={styles.excerptWrap} aria-hidden="true">
                  <div className={styles.clip}>
                    <p className={`${styles.desc} ${styles.excerpt}`}>{item.excerpt}</p>
                  </div>
                </div>

                {/* Full text — always in the HTML, so Google + screen readers read it */}
                <div className={styles.fullWrap}>
                  <div className={styles.clip}>
                    <p className={`${styles.desc} ${styles.full}`}>{bold(item.description)}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
      <JsonLd data={schema} />
    </section>
  );
}