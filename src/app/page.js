import home from '@/content/home.json';
import about from '@/content/about.json';
import services from '@/content/services.json';
import { getWorks, getTestimonials, getBlogs } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';
import DarkSection from '@/components/ui/DarkSection';
import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import ServicesTabs from '@/components/sections/ServicesTabs';
import OnDemand from '@/components/sections/OnDemand';
import AboutProcess from '@/components/sections/AboutProcess';
import OurServices from '@/components/sections/OurServices';
import WorkShowcase from '@/components/sections/WorkShowcase';
import Testimonials from '@/components/sections/Testimonials';
import Blogs from '@/components/sections/Blogs';

export const metadata = buildMetadata(home.seo);

export default async function HomePage() {
  const works = await getWorks();
  const testimonials = await getTestimonials();
   const blogs = await getBlogs();      

  return (
    <>
      <DarkSection bgImage={home.hero.bgImage}>
        <Hero data={home.hero} />
        <Stats stats={home.stats} trusted={home.trusted} />
      </DarkSection>
      <ServicesTabs data={home.services} />
      <OnDemand data={home.onDemand} />
      <AboutProcess data={about} />
      <OurServices data={services} />
      <WorkShowcase data={works} />
       <Testimonials data={testimonials} /> 
       <Blogs data={blogs} />            
    </>
  );
}