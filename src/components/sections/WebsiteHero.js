import Container from '@/components/ui/Container';
import Breadcrumb from '@/components/ui/Breadcrumb';
import LeadForm from '@/components/forms/LeadForm';
import { highlight, bold } from '@/lib/richText';
import styles from './ServiceHero.module.css';

export default function WebsiteHero({ hero, form, pagePath }) {
  return (
    <section className={styles.hero} aria-labelledby="page-title">
      <Container>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <Breadcrumb items={hero.breadcrumb} currentPath={pagePath} />
            <h1 id="page-title" className={styles.title}>
              {highlight(hero.title, styles.highlight)}
            </h1>
            <p className={styles.desc}>{bold(hero.description)}</p>
          </div>

          <LeadForm data={form} source={pagePath} />
        </div>
      </Container>
    </section>
  );
}