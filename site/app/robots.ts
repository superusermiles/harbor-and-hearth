export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://harbor-and-hearth.vercel.app/sitemap.xml',
  };
}
