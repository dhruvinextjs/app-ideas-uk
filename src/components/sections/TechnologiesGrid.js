import Image from 'next/image';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import JsonLd from '@/components/seo/JsonLd';
import styles from './TechnologiesGrid.module.css';

export default function TechnologiesGrid({ data }) {
  // SEO: structured list of the technologies used
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: data.title,
    itemListElement: data.items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
    })),
  };

  return (
    <section className={styles.section} aria-labelledby="tech-title">
      <Container>
        <header className={styles.head}>
          <h2 id="tech-title" className={styles.heading}>{data.title}</h2>
        </header>

        <ul className={styles.grid}>
          {data.items.map((item) => (
            <li key={item.id} className={styles.card}>
              <Image
                className={styles.icon}
                src={item.icon}
                alt={item.alt || ''}
                width={47}
                height={47}
              />
              <h3 className={styles.name}>
                {item.href ? (
                  <Link href={item.href} className={styles.link}>{item.name}</Link>
                ) : (
                  item.name
                )}
              </h3>
            </li>
          ))}
        </ul>
      </Container>
      <JsonLd data={schema} />
    </section>
  );
}