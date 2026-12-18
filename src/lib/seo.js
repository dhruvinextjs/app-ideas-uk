import { siteConfig } from '@/config/site';

/** Use in every page: export const metadata = buildMetadata({...}) */
export function buildMetadata({ title, description, path = '/', image } = {}) {
  const url = new URL(path, siteConfig.url).toString();
  const ogImage = image || siteConfig.ogImage;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: title ? `${title} | ${siteConfig.name}` : siteConfig.name,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: 'website',
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: title ? `${title} | ${siteConfig.name}` : siteConfig.name,
      description,
      images: [ogImage],
    },
  };
}
