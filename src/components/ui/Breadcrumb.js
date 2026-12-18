import Link from 'next/link';
import JsonLd from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';
import styles from './Breadcrumb.module.css';

export default function Breadcrumb({ items, currentPath }) {
  // SEO: BreadcrumbList schema
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: new URL(item.href || currentPath, siteConfig.url).toString(),
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className={styles.nav}>
      <ol className={styles.list}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className={styles.item}>
              {last ? (
                <span aria-current="page" className={styles.current}>{item.label}</span>
              ) : (
                <Link href={item.href} className={styles.link}>{item.label}</Link>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd data={schema} />
    </nav>
  );
}