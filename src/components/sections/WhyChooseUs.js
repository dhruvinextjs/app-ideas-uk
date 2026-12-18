import Image from 'next/image';
import Container from '@/components/ui/Container';
import styles from './WhyChooseUs.module.css';

export default function WhyChooseUs({ data }) {
  return (
    <section className={styles.section} aria-labelledby="why-title">
      <Container>
        <header className={styles.head}>
          <h2 id="why-title" className={styles.heading}>{data.title}</h2>
        </header>

        <div className={styles.row}>
          {/* TEXT */}
          <div className={styles.copy}>
            <h3 className={styles.subtitle}>{data.subtitle}</h3>

            {data.body.map((block, i) =>
              block.type === 'statement' ? (
                <p key={i} className={styles.statement}>{block.text}</p>
              ) : (
                <p key={i} className={styles.text}>{block.text}</p>
              )
            )}
          </div>

          {/* IMAGE */}
          <div className={styles.media}>
            <Image
              src={data.image.src}
              alt={data.image.alt}
              fill
              sizes="(max-width: 899px) 100vw, 560px"
              className={styles.img}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}