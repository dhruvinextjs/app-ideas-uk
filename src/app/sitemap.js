import { siteConfig } from '@/config/site';

/** Add every new page path here so Google finds it. */
const paths = ['/', '/services/mobile-app-development','/about-us', '/our-process'];

export default function sitemap() {
  return paths.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: path === '/' ? 1 : 0.7,
  }));
}
