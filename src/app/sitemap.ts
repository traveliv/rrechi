import type { MetadataRoute } from 'next';
import { gameHref, isAgePageDraft, isGamePageDraft } from '@/content/catalog';
import { GAMES } from '@/content/games';
import { AGES } from '@/content/site';
import { SITE_IS_DRAFT } from '@/lib/draft';
import { SITE_URL } from '@/lib/site-url';

export const dynamic = 'force-static';

/**
 * Карта сайта с честной датой изменения (opora/08, раздел 1).
 * Черновые страницы в карту не попадают: они закрыты от поиска (SITE_IS_DRAFT в lib/draft.ts).
 */
const PAGES = [
  { path: '/', updated: '2026-11-30', draft: SITE_IS_DRAFT },
  ...AGES.map((a) => ({ path: a.href, updated: '2026-12-01', draft: isAgePageDraft(a.slug) })),
  ...GAMES.map((g) => ({ path: gameHref(g), updated: '2026-12-01', draft: isGamePageDraft(g) })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.filter((page) => !page.draft).map((page) => ({
    url: `${SITE_URL}${page.path}`,
    lastModified: page.updated,
  }));
}
