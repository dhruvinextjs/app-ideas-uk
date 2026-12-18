import Image from 'next/image';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import RevealUp from '@/components/ui/RevealUp';
import JsonLd from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';
import BlogCarousel from './BlogCarousel';
import styles from './Blogs.module.css';

const dateFormat = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const formatDate = (iso) => dateFormat.format(new Date(`${iso}T00:00:00Z`));

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="currentColor">
      <circle cx="12" cy="7" r="5" />
      <path d="M2.5 22c0-5 3.8-8 9.5-8s9.5 3 9.5 8z" />
    </svg>
  );
}
function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4.5" width="18" height="16.5" rx="2" />
      <path d="M3 10h18M8 2.5v4M16 2.5v4" />
    </svg>
  );
}

export default function Blogs({ data }) {
  const postUrl = (item) => new URL(`/blog/${item.slug}`, siteConfig.url).toString();

  // SEO: Blog + BlogPosting structured data
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: data.title,
    url: siteConfig.url,
    publisher: { '@type': 'Organization', name: siteConfig.name },
    blogPost: data.items.map((item) => ({
      '@type': 'BlogPosting',
      headline: item.title,
      description: item.excerpt,
      url: postUrl(item),
      image: new URL(item.image.src, siteConfig.url).toString(),
      datePublished: item.date,
      articleSection: item.category,
      author: { '@type': 'Person', name: item.author },
      publisher: { '@type': 'Organization', name: siteConfig.name },
    })),
  };

  return (
    <section className={styles.section} aria-labelledby="blogs-title">
      <Container>
        <header className={styles.head}>
          <RevealUp>
            <h2 id="blogs-title" className={styles.heading}>{data.title}</h2>
          </RevealUp>
        </header>

        <div className={styles.carousel}>
          <RevealUp mode="items" delay={100}>
            <BlogCarousel count={data.items.length}>
              {data.items.map((item, i) => {
                const href = `/blog/${item.slug}`;
                return (
                  <li key={item.id} className={styles.slide} data-reveal-item style={{ '--i': i % 3 }}>
                    <article className={styles.card}>
                      <Link href={href} className={styles.thumb} tabIndex={-1} aria-hidden="true">
                        <Image
                          src={item.image.src}
                          alt={item.image.alt || item.title}
                          fill
                          sizes="(max-width: 599px) 100vw, (max-width: 899px) 50vw, 320px"
                          className={styles.thumbImg}
                        />
                      </Link>

                      <span className={styles.tag}>{item.category}</span>

                      <p className={styles.meta}>
                        <span className={styles.metaItem}><UserIcon /><span className={styles.small}>{item.author}</span></span>
                        <span className={styles.metaItem}>
                          <CalendarIcon />
                          <time className={styles.small} dateTime={item.date}>{formatDate(item.date)}</time>
                        </span>
                        <span className={styles.dotSep} aria-hidden="true" />
                        <span className={styles.read}>{item.readTime} min read</span>
                      </p>

                      <h3 className={styles.title}><Link href={href}>{item.title}</Link></h3>
                      <p className={styles.excerpt}>{item.excerpt}</p>

                      <div className={styles.action}>
                        <Button href={href} size="sm" className={styles.cta}>
                          View More<span className="sr-only"> – {item.title}</span>
                        </Button>
                      </div>
                    </article>
                  </li>
                );
              })}
            </BlogCarousel>
          </RevealUp>
        </div>
      </Container>
      <JsonLd data={schema} />
    </section>
  );
}