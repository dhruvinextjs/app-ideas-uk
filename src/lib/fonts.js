import { Open_Sans } from 'next/font/google';

/** Change the site font here (one place). */
export const mainFont = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-main',
  display: 'swap',
});