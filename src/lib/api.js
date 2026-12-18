import works from '@/content/works.json';
import testimonials from '@/content/testimonials.json';
import blogs from '@/content/blogs.json';
import footer from '@/content/footer.json';
/**
 * Single place that loads the "Work We Had Done" data.
 * Today: static JSON. When the backend is ready, replace the body with:
 *
 *   const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/works`, { next: { revalidate: 300 } });
 *   if (!res.ok) throw new Error('Failed to load works');
 *   return res.json();
 *
 * The API response must have the same shape as src/content/works.json.
 */
export async function getWorks() {
  return works;
}


/** Client testimonials (same idea: swap for an API call later, same JSON shape). */
export async function getTestimonials() {
  return testimonials;
}

/** Latest blog posts (same idea: swap for an API call later, same JSON shape). */
export async function getBlogs() {
  return blogs;
}

/** Footer content + per-page CTA banner (same idea: swap for an API call later, same JSON shape). */
export async function getFooter() {
  return footer;
}