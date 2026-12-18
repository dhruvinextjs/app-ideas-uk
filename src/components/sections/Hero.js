import Image from 'next/image';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { Icon } from '@/lib/icons';
import { highlight, bold } from '@/lib/richText';
import styles from './Hero.module.css';

export default function Hero({ data }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Container>
        <div className={styles.grid}>
          <div className={styles.visual}>
            <div className={styles.frame}>
              <Image
                src={data.image.src}
                alt={data.image.alt}
                width={data.image.width}
                height={data.image.height}
                priority
              />
            </div>
            {data.chips.map((chip) => (
              <div key={chip.title} className={`${styles.chip} ${styles[chip.position]}`}>
                <span className={styles.chipIcon}><Icon name={chip.icon} size={18} /></span>
                <span>
                  <strong className={styles.chipTitle}>{chip.title}</strong>
                  <span className={styles.chipSub}>{chip.subtitle}</span>
                </span>
              </div>
            ))}
          </div>

          <div className={styles.content}>
            <Badge>{data.badge}</Badge>
            <h1 id="hero-title" className={styles.title}>{highlight(data.title, styles.highlight)}</h1>
            <p className={styles.desc}>{bold(data.description)}</p>
            <Button href={data.cta.href} className={styles.cta}>{data.cta.label}</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
