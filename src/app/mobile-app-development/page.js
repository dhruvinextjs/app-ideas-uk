import page from '@/content/mobile-app-development.json';
import home from '@/content/home.json';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import DarkSection from '@/components/ui/DarkSection';
import Stats from '@/components/sections/Stats';
import ServiceHero from '@/components/sections/ServiceHero';
import ServiceCards from '@/components/sections/ServiceCards';
import IndustriesTabs from '@/components/sections/IndustriesTabs';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import CaseStudySlider from '@/components/sections/CaseStudySlider';
import TechnologiesGrid from '@/components/sections/TechnologiesGrid';
import FaqSection from '@/components/sections/FaqSection';
import JsonLd from '@/components/seo/JsonLd';

export const metadata = buildMetadata(page.seo);

export default function MobileAppDevelopmentPage() {
  // SEO: tells Google what this page offers
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Mobile App Development',
    serviceType: 'Mobile app development',
    description: page.seo.description,
    url: new URL(page.seo.path, siteConfig.url).toString(),
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
    provider: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <>
      <DarkSection bgImage={page.hero.bgImage}>
        <ServiceHero hero={page.hero} form={page.form} pagePath={page.seo.path} />
        <Stats stats={home.stats} trusted={home.trusted} />
      </DarkSection>

      <ServiceCards data={page.services} />
      <IndustriesTabs data={page.industries} />
      <WhyChooseUs data={page.whyChoose} />
      <CaseStudySlider data={page.caseStudies} />
      <TechnologiesGrid data={page.technologies} />
      <FaqSection data={page.faq} />

      <JsonLd data={serviceSchema} />
    </>
  );
}