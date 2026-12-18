import Image from 'next/image';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import JsonLd from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';
import styles from './WorkShowcase.module.css';

/* ---------- small icons ---------- */
function GooglePlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="#00a0ff" d="M3.8 2 13.3 12 3.8 22c-.3-.3-.4-.7-.4-1.1V3.1c0-.4.1-.8.4-1.1z" />
      <path fill="#00e07a" d="M3.8 2c.4-.2.9-.1 1.4.2l11 6.3-2.9 3.5z" />
      <path fill="#ff3a44" d="M3.8 22 13.3 12l2.9 3.5-11 6.3c-.5.3-1 .4-1.4.2z" />
      <path fill="#ffc800" d="m16.2 8.5 4.1 2.3c.8.5.8 1.9 0 2.4l-4.1 2.3-2.9-3.5z" />
    </svg>
  );
}
function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="#fff">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}
function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M4.5 19.5h15" />
    </svg>
  );
}

function StoreLink({ href, store, appName }) {
  const google = store === 'google';
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.store}
      aria-label={`${google ? 'Get' : 'Download'} ${appName} on ${google ? 'Google Play' : 'the App Store'}`}
    >
      {google ? <GooglePlayIcon /> : <AppleIcon />}
      <span>
        <span className={`${styles.storeSmall} ${google ? styles.upper : ''}`}>
          {google ? 'Get it on' : 'Download on the'}
        </span>
        <span className={styles.storeBig}>{google ? 'Google Play' : 'App Store'}</span>
      </span>
    </a>
  );
}

export default function WorkShowcase({ data }) {
  // SEO: structured data for every app shown
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: data.title,
    itemListElement: data.items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'SoftwareApplication',
        name: item.title,
        description: item.description,
        applicationCategory: 'MobileApplication',
        operatingSystem:
          [item.stores?.googlePlay && 'Android', item.stores?.appStore && 'iOS'].filter(Boolean).join(', ') || undefined,
        image: new URL(item.phones.src, siteConfig.url).toString(),
        publisher: { '@type': 'Organization', name: siteConfig.name },
      },
    })),
  };

  return (
    <section className={styles.section} aria-labelledby="work-title">
      <Container>
        <header className={styles.head}>
          <h2 id="work-title" className={styles.heading}>{data.title}</h2>
        </header>

        <ul className={styles.list}>
          {data.items.map((item, i) => {
            // image side comes from the backend; falls back to alternating
            const imageRight = (item.imagePosition ?? (i % 2 === 0 ? 'right' : 'left')) === 'right';
            const mediaFrom = imageRight ? 'right' : 'left';
            const textFrom = imageRight ? 'left' : 'right';
            const badge = item.badge;

            return (
              <li key={item.id}>
                <article
                  className={`${styles.item} ${imageRight ? styles.imgRight : styles.imgLeft}`}
                  style={{ '--c': item.overlayColor || '#4a1d78' }}
                >
                  <div className={styles.card}>
                    {/* background photo + colour overlay (decorative) */}
                    <div className={styles.bg} aria-hidden="true">
                      {item.background?.src && (
                        <Image
                          src={item.background.src}
                          alt=""
                          fill
                          sizes="(max-width: 800px) 100vw, 670px"
                          className={styles.bgImg}
                        />
                      )}
                      <span className={styles.overlay} />
                    </div>

                    {/* TEXT — slides in from the side opposite to the phones */}
                    <Reveal from={textFrom} delay={150} className={styles.text}>
                      <h3 className={styles.title}>{item.title}</h3>
                      <p className={styles.desc}>{item.description}</p>
                      {(item.stores?.googlePlay || item.stores?.appStore) && (
                        <div className={styles.stores}>
                          {item.stores.googlePlay && (
                            <StoreLink href={item.stores.googlePlay} store="google" appName={item.title} />
                          )}
                          {item.stores.appStore && (
                            <StoreLink href={item.stores.appStore} store="apple" appName={item.title} />
                          )}
                        </div>
                      )}
                    </Reveal>

                    {/* PHONES — slide in from their own side */}
                    <Reveal from={mediaFrom} className={styles.media}>
                      <Image
                        src={item.phones.src}
                        alt={item.phones.alt || `${item.title} app screens`}
                        fill
                        sizes="(max-width: 700px) 100vw, 320px"
                        className={styles.phones}
                      />
                      {badge && (
                        <div
                          className={`${styles.badge} ${badge.variant === 'note' ? styles.badgeNote : styles.badgeStat}`}
                          style={{
                            '--b-from': badge.from,
                            '--b-to': badge.to,
                            '--b-angle': badge.angle || '45deg',
                          }}
                        >
                          <span className={styles.badgeIcon}><DownloadIcon /></span>
                          <span>
                            <strong className={styles.badgeTitle}>{badge.title}</strong>
                            <span className={styles.badgeSub}>{badge.subtitle}</span>
                          </span>
                        </div>
                      )}
                    </Reveal>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Container>
      <JsonLd data={schema} />
    </section>
  );
}