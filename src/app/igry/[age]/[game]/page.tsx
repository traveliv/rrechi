import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Cta } from '@/components/blocks/Cta';
import { Crumbs } from '@/components/game/Crumbs';
import { GameCard } from '@/components/game/GameCard';
import { OtherGames } from '@/components/game/OtherGames';
import { ButtonLink } from '@/components/ui/Button';
import { AGE_COMMON } from '@/content/age-common';
import { ageBySegment, agePathSegment, gameHref, gamesOf, isGamePageDraft } from '@/content/catalog';
import { GAMES } from '@/content/games';
import type { AgeSlug } from '@/content/site';
import { trackAttrs } from '@/lib/analytics';
import { plainText } from '@/lib/rich';
import { SITE_URL } from '@/lib/site-url';

type Props = { params: Promise<{ age: string; game: string }> };

/** Бесплатные игры: по четыре на возраст, адрес /igry/6-12-mesyatsev/gde-mishka (opora/08, раздел 2). */
export const dynamicParams = false;

export function generateStaticParams() {
  return GAMES.map((g) => ({ age: agePathSegment(g.age), game: g.slug }));
}

function load(params: { age: string; game: string }) {
  const a = ageBySegment(params.age);
  const game = a ? gamesOf(a.slug as AgeSlug).find((g) => g.slug === params.game) : undefined;
  if (!a || !game) notFound();
  return { a, game };
}

const nbsp = (text: string) => text.replace(/ /g, ' ');

/** «Где мишка?» — игра для малыша 9–12 месяцев. */
function titleOf(name: string, period: string) {
  return nbsp(`${name.replace(/[[\]]/g, '')} — игра для малыша ${period}`);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { a, game } = load(await params);
  const title = titleOf(game.name, game.period ?? a.label);
  const description = nbsp(`${plainText(game.lead).replace(/[[\]]/g, '')} Специалист показывает игру на видео: что сказать, когда подождать и как ответить малышу.`);
  const draft = isGamePageDraft(game);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: gameHref(game) },
    openGraph: { type: 'article', locale: 'ru_RU', url: gameHref(game), title, description },
    // Пока в тексте есть [скобки] или нет слов специалиста, страница закрыта от поиска (opora/08, раздел 1).
    robots: draft ? { index: false, follow: true } : undefined,
  };
}

/**
 * Бесплатная игра (opora/05, раздел 4): шаг плана, показанный целиком, как в подписке.
 * Внизу — другие игры возраста и призыв на страницу возраста, без «Начать бесплатную неделю».
 */
export default async function GamePage({ params }: Props) {
  const { a, game } = load(await params);
  const others = gamesOf(a.slug as AgeSlug).filter((g) => g.slug !== game.slug);
  const t = AGE_COMMON.game;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: nbsp(a.games), item: `${SITE_URL}${a.href}` },
      { '@type': 'ListItem', position: 3, name: nbsp(game.name), item: `${SITE_URL}${gameHref(game)}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="blocks">
        <div className="wrap">
          <Crumbs items={[{ label: t.home, href: '/' }, { label: a.games, href: a.href }, { label: game.name }]} />
          <GameCard game={game} />
        </div>

        <OtherGames title={`Другие ${a.games.charAt(0).toLowerCase()}${a.games.slice(1)}`} games={others} />

        <Cta
          title={t.cta.title}
          text={t.cta.text}
          action={
            <ButtonLink tone="light" href={a.href} {...trackAttrs('age_click', { place: 'game_cta', age: a.slug })}>
              {a.games}
            </ButtonLink>
          }
        />
      </div>
    </>
  );
}
