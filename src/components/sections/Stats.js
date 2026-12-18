import Image from 'next/image';
import Container from '@/components/ui/Container';
import { Icon } from '@/lib/icons';
import styles from './Stats.module.css';

export default function Stats({ stats, trusted }) {
  return (
    <section className={styles.section} aria-label="Company highlights">
      <Container>
        <div className={styles.wrap}>
          <ul className={styles.cards}>
            {stats.map((s) => (
              <li key={s.label} className={styles.card}>
                <span className={styles.icon}><Icon name={s.icon} size={20} /></span>
                <strong className={styles.value}>{s.value}</strong>
                <span className={styles.label}>{s.label}</span>
              </li>
            ))}
          </ul>

          <div className={styles.trusted}>
            <p className={styles.trustedTitle}>{trusted.title}</p>
            <ul className={styles.logos}>
              {trusted.logos.map((l) => (
                <li key={l.name} className={styles.logo}>
                  <Image src={l.src} alt={l.name} width={110} height={40} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
