import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';
import TestimonialVideo from './TestimonialVideo';
import styles from './Testimonials.module.css';

export default function Testimonials({ data }) {
  // SEO: VideoObject structured data (only for items that have a video)
  const videos = data.items.filter((item) => item.videoId && item.uploadDate);
  const schema = videos.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: data.title,
        itemListElement: videos.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'VideoObject',
            name: `${item.name} – client testimonial`,
            description: item.description,
            thumbnailUrl: new URL(item.thumbnail.src, siteConfig.url).toString(),
            uploadDate: item.uploadDate,
            embedUrl: `https://www.youtube.com/embed/${item.videoId}`,
          },
        })),
      }
    : null;

  return (
    <section className={styles.section} aria-labelledby="testimonial-title">
      <Container>
        <header className={styles.head}>
          <h2 id="testimonial-title" className={styles.heading}>{data.title}</h2>
        </header>

        <ul className={styles.list}>
          {data.items.map((item, i) => (
            <li key={item.id} className={styles.li}>
              <Reveal from={i % 2 === 0 ? 'left' : 'right'} delay={i * 120} className={styles.rv}>
                <article className={styles.card}>
                  <TestimonialVideo name={item.name} videoId={item.videoId} image={item.thumbnail} />
                  <h3 className={styles.name}>{item.name}</h3>
                  <p className={styles.desc}>{item.description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        {data.cta?.href && (
          <div className={styles.more}>
            <Button href={data.cta.href} size="sm" className={styles.cta}>{data.cta.label}</Button>
          </div>
        )}
      </Container>
      {schema && <JsonLd data={schema} />}
    </section>
  );
}