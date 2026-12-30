import type { APIRoute } from 'astro';
import { getAllCases } from '../lib/cases';
import { getAllGuides } from '../lib/guides';
import { getAllSkins } from '../lib/skins';
import { buildSitemapXml, type SitemapEntry } from '../lib/sitemap';
import { SITE_URL } from '../lib/site';

export const GET: APIRoute = async () => {
  const [cases, guides, skins] = await Promise.all([getAllCases(), getAllGuides(), getAllSkins()]);

  const guideDates = guides.map(guide => guide.updatedAt).sort();
  const latestGuideDate = guideDates.length ? guideDates[guideDates.length - 1] : undefined;
  const buildDate = new Date().toISOString().slice(0, 10);

  const entries: SitemapEntry[] = [
    { path: '/', lastmod: buildDate },
    { path: '/kalkulator', lastmod: buildDate },
    { path: '/skins', lastmod: buildDate },
    { path: '/poradniki', lastmod: latestGuideDate },
    { path: '/porownaj', lastmod: buildDate },
    ...cases.map(c => ({ path: `/kalkulator/${c.slug}`, lastmod: buildDate })),
    ...skins.map(s => ({ path: `/skins/${s.slug}`, lastmod: buildDate })),
    ...guides.map(guide => ({ path: `/poradniki/${guide.slug}`, lastmod: guide.updatedAt })),
  ];

  return new Response(buildSitemapXml(SITE_URL, entries), {
    status: 200,
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
