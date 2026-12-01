import type { MetadataRoute } from 'next';
import { gameHref, isAgePageDraft, isGamePageDraft } from '@/content/catalog';
import { GAMES } from '@/content/games';
import { home } from '@/content/home';
import { AGES, FOOTER, NAV } from '@/content/site';
import { hasDraftMarks } from '@/lib/draft';
import { SITE_URL } from '@/lib/site-url';

export const dynamic = 'force-static';

/**
 * Карта сайта с честной датой изменения (opora/08, раздел 1).
 * Страницы со [скобками] в карту не попадают: они закрыты от поиска.
 */
const PAGES = [
  { path: '/', updated: '2026-11-30', draft: hasDraftMarks(home, NAV, FOOTER) },
  ...AGES.map((a) => ({ path: a.href, updated: '2026-12-01', draft: isAgePageDraft(a.slug) })),
  ...GAMES.map((g) => ({ path: gameHref(g), updated: '2026-12-01', draft: isGamePageDraft(g) })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.filter((page) => !page.draft).map((page) => ({
    url: `${SITE_URL}${page.path}`,
    lastModified: page.updated,
  }));
}
