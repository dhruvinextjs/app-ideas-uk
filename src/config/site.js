import settings from '@/content/settings.json';

/**
 * Global site settings are stored in src/content/settings.json
 * (editable from the CMS at /admin — "Site Settings").
 */
export const siteConfig = {
  name: settings.name,
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://theappideas.com',
  locale: 'en_GB',
  lang: 'en-GB',
  description: settings.description,
  ogImage: settings.ogImage,
  logo: settings.logo,
  twitterHandle: settings.twitterHandle,
  email: settings.email,
  social: settings.social || [],
};

export const headerCta = settings.headerCta;
export const navigation = settings.navigation;
