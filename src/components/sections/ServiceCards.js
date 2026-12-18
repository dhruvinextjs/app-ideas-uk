import Image from 'next/image';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import TiltCard from '@/components/ui/TiltCard';
import JsonLd from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';
import styles from './ServiceCards.module.css';

export default function ServiceCards({ data }) {
  // SEO: structured data for every service listed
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
        description: item.description,
        provider: { '@type': 'Organization', name: siteConfig.name },
        ...(item.href ? { url: new URL(item.href, siteConfig.url).toString() } : {}),
      },
    })),
  };

  return (
    <section className={styles.section} aria-labelledby="provide-title">
      <Container>
        <header className={styles.head}>
          <h2 id="provide-title" className={styles.heading}>{data.title}</h2>
          <p className={styles.intro}>{data.intro}</p>
        </header>

        <ul className={styles.grid}>
          {data.items.map((item) => {
            const text = <span className={styles.titleText}>{item.title}</span>;
            return (
              <TiltCard key={item.id} className={styles.card}>
                <span className={styles.blob} aria-hidden="true" />
                <Image className={styles.icon} src={item.icon} alt="" width={56} height={56} />
                <h3 className={styles.title}>
                  {item.href ? <Link href={item.href} className={styles.link}>{text}</Link> : text}
                </h3>
                <p className={styles.desc}>{item.description}</p>
              </TiltCard>
            );
          })}
        </ul>
      </Container>
      <JsonLd data={schema} />
    </section>
  );
}