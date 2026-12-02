import type { Metadata } from 'next';
import { AgeScale } from '@/components/blocks/AgeScale';
import { Cta } from '@/components/blocks/Cta';
import { Faq } from '@/components/blocks/Faq';
import { Hero } from '@/components/blocks/Hero';
import { ShowNotTell } from '@/components/blocks/ShowNotTell';
import { Specialist } from '@/components/blocks/Specialist';
import { TileGrid } from '@/components/blocks/TileGrid';
import { BlockHeader } from '@/components/ui/BlockHeader';
import { home } from '@/content/home';
import { BRAND, FOOTER, NAV } from '@/content/site';
import { hasDraftMarks } from '@/lib/draft';
import { SITE_URL } from '@/lib/site-url';

/** Пока в тексте главной или шапки и подвала есть [скобки], страница закрыта от поиска (opora/08). */
const isDraft = hasDraftMarks(home, NAV, FOOTER);

export const metadata: Metadata = {
  title: { absolute: `${home.meta.title} · ${BRAND}` },
  description: home.meta.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: '/',
    siteName: BRAND,
    title: home.meta.title,
    description: home.meta.description,
  },
  robots: isDraft ? { index: false, follow: true } : undefined,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: BRAND,
  url: `${SITE_URL}/`,
  inLanguage: 'ru',
};

/**
 * Главная (opora/05, раздел 4): объясняет, что это за проект и кто показывает.
 * Главное действие одно — выбрать возраст малыша. Вопросы — ниже.
 */
export default function HomePage() {
  return (
    // Шкала «чище» пока включена только на главной — см. .scale-clean в globals.css.
    <div className="scale-clean">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <div className="blocks">
        <ShowNotTell />
        <section className="wrap" aria-labelledby="lines-title">
          <BlockHeader id="lines-title" title={home.lines.title} intro={home.lines.intro} />
          <TileGrid items={home.lines.items} columns={2} />
        </section>
        <section className="wrap" aria-labelledby="day-title">
          <BlockHeader id="day-title" title={home.day.title} />
          <TileGrid items={home.day.items} columns={3} />
        </section>
        <AgeScale />
        <Specialist />
        <Faq />
        <Cta />
      </div>
    </div>
  );
}
