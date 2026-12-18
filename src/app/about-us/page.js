import Link from 'next/link';
import { Eye, Target, Monitor, ShoppingCart, Smartphone, Cpu, Gamepad2, Megaphone, Workflow, Users } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import Container from '@/components/ui/Container';
import DarkSection from '@/components/ui/DarkSection';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import RevealUp from '@/components/ui/RevealUp';
import JsonLd from '@/components/seo/JsonLd';
import styles from './page.module.css';
import { Roboto } from 'next/font/google';
import { AppWindow, TabletSmartphone, CloudCog, PanelTop } from 'lucide-react';
import AnimateIn from '@/components/ui/AnimateIn';
import { Montserrat } from 'next/font/google';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';


/* hero text in the design is Roboto */
const roboto = Roboto({ subsets: ['latin'], weight: ['400', '500', '700'], display: 'swap' });
/* buttons in the design are Montserrat */
const montserrat = Montserrat({ subsets: ['latin'], weight: ['600'], display: 'swap' });

/* =====================================================================
   SEO  (title / description / canonical / Open Graph — all from here)
   ===================================================================== */
export const metadata = buildMetadata({
  title: 'About Us | Company Overview',
  description:
    'The App Ideas is the leading Web & Mobile App Development Company that can help your business grow with innovative and engaging App solutions.',
  path: '/about-us',
});

/* =====================================================================
   PAGE DATA  (static for now).
   Later: replace the body of getAboutData() with the backend API call —
   keep the same shape and nothing else in this file needs to change.
   ===================================================================== */
const aboutData = {
  hero: {
       title: 'Company Overview',
    intro:
      'We are The App Ideas, a creative bunch of thinkers and developers having expertise in shaping future ready mobile and web apps across niches.',
    /* YouTube video ID (the part after v= in the video link) */
    video: { id: '9tOqqOLoI2M', title: 'The App Ideas | App Ideas Infotech Pvt Ltd – company video' },
  },
  overview: {
    before: 'The App Ideas is the leading Web & ',
    linkText: 'Mobile App Development Company',
    linkHref: '/',
    after:
      ' that can help your business grow with innovative and engaging solutions. We build cutting-edge digital solutions with the quick-engaging user interface and user experience. Over the years we have established ourselves as the leading service provider for mobile app development, web development, Web and graphic design, e-commerce development, IoT development and games development.',
  },
  visionMission: {
    title: 'Our Vision & Mission',
    items: [
      {
        id: 'vision',
        icon: '/images/icon-vision.png',
        title: 'Our Vision',
        text: 'Continuously deliver future-ready, comprehensive, high-performance, cost-competitive solutions for business across the niches by leveraging the latest technologies, design and development expertise and strategic decisions reached through a consistent and collaborative team effort',
      },
      {
        id: 'mission',
        icon: '/images/icon-mission.png',
        title: 'Our Mission',
        text: 'Our mission is to materialise our visionary objectives of providing cutting-edge business solutions by consistently applying the latest technologies, expertise and skills through a pool of talented design, development and strategic decision-making professionals.',
      },
    ],
  },
  skills: {
    title: 'Our Skill',
    items: [
  { icon: 'web', label: 'Website Development', gap: [351, 357] },
  { icon: 'shop', label: 'Ecommerce Development', gap: [267, 273] },
  { icon: 'mobile', label: 'Mobile Development', gap: [349, 355] },
  { icon: 'iot', label: 'IoT Development', gap: [290, 338] },
  { icon: 'game', label: 'Game Development', gap: [280, 335] },
  { icon: 'marketing', label: 'Digital Marketing', gap: [278, 350] },
],
  },
  /* ⚠ numbers below are PLACEHOLDERS — put the real values from the live page here */
  achievements: {
    title: 'Our Achievements',
    items: [
      { value: 10, label: 'Years Of Establishment' },
      { value: 50, label: 'Our Team' },
      { value: 500, label: 'Our Happy Clients' },
      { value: 150, label: 'Clients Testimonials' },
      { value: 400, label: 'Websites Developed' },
      { value: 250, label: 'Mobile App Developed' },
      { value: 100, label: 'Ecommerce Stores Developed' },
      { value: 20, label: 'Games Developed' },
    ],
  },
  process: {
    title: 'Our Process',
    text: 'We use a strategically planned and well-organised approach to design, develop, deploy and evaluate the solutions for businesses across the niches. We give enough focus and effort to strategic decisions about the solution followed by a well-articulated and appropriate design approach and lastly smooth deployment to ensure smooth operation as it was meant to deliver.',
    button: { label: 'Check out our process', href: '/our-process' },
    /* process infographic (524 x 380) */
    image: { src: '/images/process.png', alt: 'Our 6-step process: requirements gathering and analysis, initial meetings, project estimation and proposal, project handover and support, daily/weekly updates, resource and team allocation' },
  },
  join: {
    title: 'Join Us',
    text: 'The App Ideas is a leading Web and app development company. We are highly skilled in providing successful solutions for all kinds of businesses and Startups. We have a team of highly proficient developers, creative designers and a team of a creative bunch of thinkers who are having knowledgeable in shaping future-ready mobile and web apps across niches. The App Ideas is a great environment to start a tech career in the best possible way. If you are looking for a job then feel free to reach us and join our team.',
    button: { label: 'Join our team', href: '/our-team' },
    /* team photos (4) — portrait photos, ratio about 5:6 */
    photos: [
      { src: '/images/team/team-1.jpg', alt: 'The App Ideas team member 1' },
      { src: '/images/team/team-2.jpg', alt: 'The App Ideas team member 2' },
      { src: '/images/team/team-3.jpg', alt: 'The App Ideas team member 3' },
      { src: '/images/team/team-4.jpg', alt: 'The App Ideas team member 4' },
    ],
  },
  clients: {
    title: 'Our Clients',
    /* client logos (6) — each shown inside a white rounded card (about 161 x 138) */
    logos: [
      { src: '/images/clients/bolt.png', alt: 'Bolt Delivery – client logo' },
      { src: '/images/clients/footnote.png', alt: 'Footnote – client logo' },
      { src: '/images/clients/mindweel.png', alt: 'Mindweel – client logo' },
      { src: '/images/clients/bravura.png', alt: 'Bravura – client logo' },
      { src: '/images/clients/chefs-club-collective.png', alt: 'Chefs Club Collective – client logo' },
      { src: '/images/clients/snagpay.png', alt: 'SnagPay – client logo' },
    ],
    subtitle: 'Work With Us',
    text: 'The App Ideas is a leading software development company. We are highly experienced in developing Website development, Mobile app development, Web app development and E-commerce platform development. We have a team of highly skilled developers and designers who will offer the best and successful software solutions at the best rates. We initially analyze and understand the requirements. We strictly follow the agile methodology, in which we divide projects into small milestones. We take clients approval in every step of the development and deliver the project on the given timeline. You can check our client’s list as well as clients testimonials.',
    button: { label: 'Start A project', href: '/testimonials' },
  },
};

async function getAboutData() {
  return aboutData; // ← swap for: const res = await fetch(`${API_URL}/about-us`); return res.json();
}

/* icon names used in the data above → lucide icons */
const icons = {
  eye: Eye, target: Target, web: Monitor, shop: ShoppingCart, mobile: Smartphone,
  iot: Cpu, game: Gamepad2, marketing: Megaphone, process: Workflow, team: Users,
};
function Ico({ name, size = 28 }) {
  const C = icons[name];
  return C ? <C size={size} strokeWidth={1.7} aria-hidden="true" /> : null;
}

const skillIcons = { web: AppWindow, mobile: TabletSmartphone, iot: CloudCog, game: Gamepad2, marketing: PanelTop };
function SkillIcon({ name }) {
  if (name === 'shop') {
    return (
      <span className={styles.shopIcon}>
        <Smartphone strokeWidth={1.4} aria-hidden="true" />
        <ShoppingCart className={styles.shopCart} strokeWidth={1.8} aria-hidden="true" />
      </span>
    );
  }
  const C = skillIcons[name];
  return C ? <C strokeWidth={1.4} aria-hidden="true" /> : null;
}

/* yellow pill button used in Our Process / Join Us */
function PillBtn({ href, children }) {
  return (
    <Link href={href} className={`${styles.pillBtn} ${montserrat.className}`}>
      <span>{children}</span>
      <ArrowRight size={22} strokeWidth={1.8} aria-hidden="true" />
    </Link>
  );
}

/* =====================================================================
   PAGE
   ===================================================================== */
export default async function AboutUsPage() {
  const d = await getAboutData();
  const pageUrl = new URL('/about-us', siteConfig.url).toString();

  // SEO: structured data (AboutPage + breadcrumb)
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About Us | Company Overview',
      url: pageUrl,
      inLanguage: siteConfig.lang,
      description: d.hero.intro,
      about: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
    },
  ];

  return (
    <>
           {/* ============ HERO / COMPANY OVERVIEW ============ */}
      <section className={`${styles.hero} ${roboto.className}`} aria-labelledby="about-title">
        <Container>
          <header className={styles.heroHead}>
            <h1 id="about-title" className={styles.h1}>{d.hero.title}</h1>
          </header>
          <p className={styles.heroText}>{d.hero.intro}</p>
          <p className={styles.heroText}>
            {d.overview.before}
            <Link href={d.overview.linkHref} className={styles.heroLink}>{d.overview.linkText}</Link>
            {d.overview.after}
          </p>
        </Container>
      </section>

      <div className={styles.videoWrap}>
        <Container>
          <div className={styles.frame}>
             <svg className={styles.beam} aria-hidden="true" focusable="false">
              <rect pathLength="100" width="100%" height="100%" rx="18" ry="18" />
            </svg>
            <div className={styles.player}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${d.hero.video.id}?rel=0`}
                title={d.hero.video.title}
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </Container>
      </div>

  {/* ============ VISION & MISSION ============ */}
<section className={`${styles.vm} ${roboto.className}`} aria-labelledby="vm-title">
  <Container>
    <div className={styles.vmInner}>
      <AnimateIn as="h2" id="vm-title" className={`${styles.vmHeading} ${styles.zoom}`}>{d.visionMission.title}</AnimateIn>
      <div className={styles.vmGrid}>
        {d.visionMission.items.map((it, i) => (
          <Reveal key={it.id} from={i % 2 === 0 ? 'left' : 'right'} delay={i * 100} className={styles.fill}>
            <article className={styles.vmCard}>
              <span className={styles.vmIcon}>
                <span className={styles.vmIconIn}>
                  <img src={it.icon} alt="" width="52" height="52" />
                </span>
              </span>
              <h3 className={styles.vmTitle}>{it.title}</h3>
              <p className={styles.vmText}>{it.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </Container>
</section>

    {/* ============ OUR SKILL ============ */}
<section className={`${styles.skills} ${roboto.className}`} aria-labelledby="skill-title">
  <Container>
    <div className={styles.inner}>
      <AnimateIn as="h2" id="skill-title" className={`${styles.skillHeading} ${styles.zoom}`}>{d.skills.title}</AnimateIn>
      <AnimateIn as="ul" className={`${styles.skillGrid} ${styles.slide}`}>
        {d.skills.items.map((s) => (
          <li key={s.label} className={styles.skillItem}>
            <span className={styles.ring} style={{ '--g1': `${s.gap[0]}deg`, '--g2': `${s.gap[1]}deg` }}>
              <span className={styles.skillIcon}><SkillIcon name={s.icon} /></span>
            </span>
            <h3 className={styles.skillTitle}>{s.label}</h3>
          </li>
        ))}
      </AnimateIn>
    </div>
  </Container>
</section>

    {/* ============ OUR ACHIEVEMENTS ============ */}
<section className={styles.achieve} aria-labelledby="ach-title">
  <Container>
    <div className={styles.inner}>
      <AnimateIn as="h2" id="ach-title" className={`${styles.heading} ${styles.zoom}`}>{d.achievements.title}</AnimateIn>
      <ul className={styles.stats}>
        {d.achievements.items.map((s) => (
          <AnimateIn as="li" key={s.label} className={styles.stat}>
            <span className={styles.hex}>
              <span className={`${styles.value} ${roboto.className}`} style={{ '--to': s.value }} aria-hidden="true" />
            </span>
            <span className="sr-only">{s.value}+ </span>
            <p className={styles.statLabel}>{s.label}</p>
          </AnimateIn>
        ))}
      </ul>
    </div>
  </Container>
</section>

           {/* ============ OUR PROCESS ============ */}
      <section className={`${styles.proc} ${roboto.className}`} aria-labelledby="process-title">
        <Container>
          <div className={styles.procGrid}>
            <Reveal from="left">
              <div className={styles.procCard}>
                <Image
                  src={d.process.image.src}
                  alt={d.process.image.alt}
                  fill
                  sizes="(max-width: 899px) 100vw, 524px"
                  className={styles.procImg}
                />
              </div>
            </Reveal>
            <Reveal from="right" delay={100}>
              <div className={styles.procText}>
                <h2 id="process-title" className={styles.secTitle}>{d.process.title}</h2>
                <p className={styles.secText}>{d.process.text}</p>
                <PillBtn href={d.process.button.href}>{d.process.button.label}</PillBtn>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ============ JOIN US ============ */}
      <section className={`${styles.join} ${roboto.className}`} aria-labelledby="join-title">
        <Container>
          <div className={styles.joinGrid}>
            <RevealUp mode="items">
              <ul className={styles.team}>
                {d.join.photos.map((ph, i) => (
                  <li key={ph.src} data-reveal-item style={{ '--i': i }}>
                    <div className={styles.photo}>
                      <span className={styles.photoIn}>
                        <Image src={ph.src} alt={ph.alt} fill sizes="(max-width: 599px) 45vw, 234px" className={styles.photoImg} />
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </RevealUp>
            <Reveal from="right" delay={100}>
              <div className={styles.joinText}>
                <h2 id="join-title" className={styles.secTitle}>{d.join.title}</h2>
                <p className={styles.secText}>{d.join.text}</p>
                <PillBtn href={d.join.button.href}>{d.join.button.label}</PillBtn>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ============ OUR CLIENTS ============ */}
           {/* ============ OUR CLIENTS ============ */}
      <section className={`${styles.cl} ${roboto.className}`} aria-labelledby="clients-title">
        <Container>
          <div className={styles.clGrid}>
            <Reveal from="left">
              <div className={styles.clLeft}>
                <h2 id="clients-title" className={styles.secTitle}>{d.clients.title}</h2>
                <ul className={styles.logos}>
                  {d.clients.logos.map((l) => (
                    <li key={l.src} className={styles.logo}>
                      <Image src={l.src} alt={l.alt} fill sizes="(max-width: 479px) 45vw, 161px" className={styles.logoImg} />
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal from="right">
              <div className={styles.clRight}>
                <h3 className={styles.secTitle}>{d.clients.subtitle}</h3>
                <p className={styles.secText}>{d.clients.text}</p>
                <PillBtn href={d.clients.button.href}>{d.clients.button.label}</PillBtn>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <JsonLd data={schema} />
    </>
  );
}