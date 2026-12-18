import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/lib/icons';
import { getFooter } from '@/lib/api';
import { siteConfig } from '@/config/site';
import Container from '@/components/ui/Container';
import JsonLd from '@/components/seo/JsonLd';
import FooterCta from './FooterCta';
import { MapPin, Mail, Phone, WhatsAppIcon, TeamsIcon, SocialIcon } from './footerIcons';
import styles from './Footer.module.css';

function LinkList({ links }) {
  return (
    <ul className={styles.list}>
      {links.map((l) => (
        <li key={l.href + l.label}><Link href={l.href} className={styles.link}>{l.label}</Link></li>
      ))}
    </ul>
  );
}

function FooterLink({ href, external, children, className = styles.link, ...rest }) {
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>{children}</a>
  ) : (
    <a href={href} className={className} {...rest}>{children}</a>
  );
}

export default async function Footer() {
  const f = await getFooter();
  const c = f.contact;

  // SEO: business details for Google (address / phone / email)
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteConfig.name,
    url: siteConfig.url,
    image: new URL(siteConfig.logo, siteConfig.url).toString(),
    telephone: c.phone.value,
    email: c.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: c.address.street,
      addressLocality: c.address.locality,
      addressRegion: c.address.region,
      postalCode: c.address.postalCode,
      addressCountry: c.address.country,
    },
  };

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.wrap}>
          <FooterCta data={f.cta} />

          {/* ---------- ROW 1 ---------- */}
          <div className={styles.top}>
            <div className={`${styles.col} ${styles.contact}`}>
              <h2 className={styles.heading}>{c.title}</h2>
              <address className={styles.address}>
                <ul className={styles.list}>
                  <li className={styles.contactItem}>
                    <MapPin size={16} strokeWidth={1.6} aria-hidden="true" className={styles.ci} />
                    <FooterLink href={c.address.mapUrl} external>{c.address.display}</FooterLink>
                  </li>
                  <li className={styles.contactItem}>
                    <Mail size={16} strokeWidth={1.6} aria-hidden="true" className={styles.ci} />
                    <FooterLink href={`mailto:${c.email}`}>{c.email}</FooterLink>
                  </li>
                  <li className={styles.contactItem}>
                    <Phone size={16} strokeWidth={1.6} aria-hidden="true" className={styles.ci} />
                    <FooterLink href={`tel:${c.phone.value}`}>{c.phone.display}</FooterLink>
                  </li>
                  <li className={styles.contactItem}>
                    <WhatsAppIcon className={styles.ci} />
                    <FooterLink href={c.whatsapp.href} external>{c.whatsapp.label}</FooterLink>
                  </li>
                  <li className={styles.contactItem}>
                    <TeamsIcon className={styles.ci} />
                    <FooterLink href={c.teams.href} external>{c.teams.label}</FooterLink>
                  </li>
                </ul>
              </address>
            </div>

            {f.columns.map((col) => (
              <nav key={col.id} className={`${styles.col} ${styles.narrow}`} aria-labelledby={`footer-${col.id}`}>
                <h2 id={`footer-${col.id}`} className={styles.heading}>{col.title}</h2>
                <LinkList links={col.links} />
              </nav>
            ))}
          </div>

          <hr className={styles.divider} />

          {/* ---------- ROW 2 ---------- */}
          <div className={styles.bottom}>
            <nav className={`${styles.col} ${styles.onDemand}`} aria-labelledby="footer-ondemand">
              <h2 id="footer-ondemand" className={styles.heading}>{f.onDemand.title}</h2>
              <LinkList links={f.onDemand.links} />
            </nav>

            <div className={styles.col}>
              <h2 className={styles.heading}>{f.awards.title}</h2>
              <ul className={styles.awards}>
                {f.awards.items.map((a) => {
                  const img = <Image src={a.src} alt={a.alt} width={52} height={52} className={styles.awardImg} />;
                  return (
                    <li key={a.src}>
                      {a.href ? <FooterLink href={a.href} external className={styles.award}>{img}</FooterLink> : <span className={styles.award}>{img}</span>}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className={styles.col}>
              <h2 className={styles.heading}>{f.social.title}</h2>
              <ul className={styles.social}>
                {f.social.items.map((s) => (
                  <li key={s.icon}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer me" className={styles.tile} aria-label={`${siteConfig.name} on ${s.label}`}>
                      <SocialIcon name={s.icon} />
                    </a>
                  </li>
                ))}
              </ul>
              <Link href={f.social.siteMap.href} className={styles.ctaBtn}>
                <span>{f.social.siteMap.label}</span>
                <Icon name="ArrowRight" className={styles.arrow} size={20} strokeWidth={2.2} />
              </Link>
            </div>

            <div className={`${styles.col} ${styles.disclaimer}`}>
              <h2 className={styles.heading}>{f.disclaimer.title}</h2>
              <p className={styles.disc}>
                {f.disclaimer.text}{' '}
                <span className={styles.discLink}>
                  [<Link href={f.disclaimer.href}>{f.disclaimer.linkLabel}</Link>]
                </span>
              </p>
            </div>
          </div>
        </div>
      </Container>
      <JsonLd data={schema} />
    </footer>
  );
}