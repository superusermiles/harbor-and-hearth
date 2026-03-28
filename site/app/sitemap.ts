export const dynamic = 'force-static';

export default function sitemap() {
  const baseUrl = 'https://harbor-and-hearth.vercel.app';

  return [
    '',
    '/about/',
    '/menu/',
    '/private-dining/',
    '/contact/',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  }));
}
