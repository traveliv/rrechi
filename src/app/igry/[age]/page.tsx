import { Fragment } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AgeFirstScreen } from '@/components/blocks/AgeFirstScreen';
import { AgeLinks } from '@/components/blocks/AgeLinks';
import { Cta } from '@/components/blocks/Cta';
import { Faq } from '@/components/blocks/Faq';
import { HiddenInGame } from '@/components/blocks/HiddenInGame';
import { NowMain } from '@/components/blocks/NowMain';
import { PeriodBottom, PeriodHead, Scale, StepHead } from '@/components/blocks/Scale';
import { Specialist } from '@/components/blocks/Specialist';
import { StartAction } from '@/components/blocks/StartAction';
import { TileGrid } from '@/components/blocks/TileGrid';
import { BlockHeader } from '@/components/ui/BlockHeader';
import { Footnote } from '@/components/ui/Footnote';
import { AGE_COMMON } from '@/content/age-common';
import {
  AGE_PAGES,
  ageBySegment,
  agePathSegment,
  findGame,
  gameHref,
  gamesOf,
  isAgePageDraft,
  minutes,
  noteHref,
} from '@/content/catalog';
import { AGES, type AgeSlug } from '@/content/site';
import { trackAttrs } from '@/lib/analytics';
import { quoted } from '@/lib/rich';
import { SITE_URL } from '@/lib/site-url';

type Props = { params: Promise<{ age: string }> };

/** Четыре страницы возраста собираются заранее; других адресов нет. */
export const dynamicParams = false;

export function generateStaticParams() {
  return AGES.map((a) => ({ age: agePathSegment(a.slug) }));
}

function load(segment: string) {
  const a = ageBySegment(segment);
  if (!a) notFound();
  return { a, page: AGE_PAGES[a.slug as AgeSlug] };
}

/** Длинная форма для метки: «от 6 до 12 месяцев». */
const PILL: Record<AgeSlug, string> = {
  '0-6': 'от~0 до~6~месяцев',
  '6-12': 'от~6 до~12~месяцев',
  '1-2': 'от~1~года до~2~лет',
  '2-3': 'от~2~до~3~лет',
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { a, page } = load((await params).age);
  return {
    title: { absolute: page.meta.title },
    description: page.meta.description,
    alternates: { canonical: a.href },
    openGraph: {
      type: 'website',
      locale: 'ru_RU',
      url: a.href,
      title: page.meta.title,
      description: page.meta.description,
    },
    // Пока сайт — черновик, страница закрыта от поиска (opora/08, раздел 1).
    robots: isAgePageDraft(a.slug) ? { index: false, follow: true } : undefined,
  };
}

/**
 * Страница возраста (opora/05, раздел 4): что происходит с речью, как устроен план, пример игры,
 * цена и условия. Здесь же вход на бесплатные игры возраста. Устройство — доска `age-6-12-biz`,
 * одно на четыре возраста (spec/16, «Перенос на 0–6, 1–2, 2–3»).
 */
export default async function AgePageView({ params }: Props) {
  const { a, page } = load((await params).age);
  const slug = a.slug as AgeSlug;
  const games = gamesOf(slug);

  const nowItems = page.now.lines.map((l) => {
    const game = findGame(slug, l.game);
    return { line: l.line, text: l.text, nextLabel: l.nextLabel, game, href: gameHref(game) };
  });

  // «Три раза в неделю»: главные игры — в порядке «Сейчас главное», остальные — как в содержании.
  const mainSlugs = page.now.lines.map((l) => l.game);
  const weekMain = mainSlugs
    .map((g) => page.week.tiles.find((t) => t.game === g))
    .filter((t): t is (typeof page.week.tiles)[number] => Boolean(t));
  const weekMore = page.week.tiles.filter((t) => !mainSlugs.includes(t.game));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Главная', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: a.games.replace(/ /g, ' '), item: `${SITE_URL}${a.href}` },
    ],
  };

  return (
    // .scale-clean — шкала «чище» (globals.css): размеры заголовков на телефоне, отступы, жирное только у заголовков, кнопок и ссылок.
    <div className="scale-clean">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AgeFirstScreen age={slug} page={page} pill={PILL[slug].replace(/~/g, ' ')} />
      <div className="blocks">
        <NowMain title={page.now.title} quote={page.now.quote} items={nowItems} />

        <HiddenInGame data={page.hidden} game={findGame(slug, page.hidden.game)} />

        <section className="wrap" aria-labelledby="days-title">
          <BlockHeader id="days-title" title={page.days.title} intro={page.days.intro} />
          <TileGrid items={page.days.tiles.map((t) => ({ title: t.title, text: t.text, plaque: t.phrase }))} columns={3} />
        </section>

        {/* «Три раза в неделю»: четыре линии, у каждой — бесплатная игра (вход на бесплатные игры возраста).
            Сначала главные — игры из «Сейчас главное», под меткой «А ещё» — остальные (владелец, 3 декабря). */}
        <section className="wrap" aria-labelledby="week-title">
          <BlockHeader id="week-title" title={page.week.title} intro={page.week.intro} />
          {[weekMain, weekMore].map((group, gi) => (
            <Fragment key={gi}>
              <p className={`t2 muted group-label${gi ? ' group-label-next' : ''}`}>
                {gi ? AGE_COMMON.week.more : AGE_COMMON.week.main}
              </p>
              <TileGrid
                columns={2}
                items={group.map((t) => {
                  const game = games.find((g) => g.slug === t.game) ?? findGame(slug, t.game);
                  return {
                    title: t.title,
                    text: t.text,
                    line: t.line,
                    plaque: {
                      href: gameHref(game),
                      label: quoted(game.name),
                      icon: 'video' as const,
                      track: trackAttrs('game_click', { place: 'age_week', game: game.slug }),
                    },
                  };
                })}
              />
            </Fragment>
          ))}
          <div className="block-action">
            <StartAction age={slug} place="age_week" />
          </div>
        </section>

        <section className="wrap" aria-labelledby="notes-title">
          <BlockHeader id="notes-title" title={page.notes.title} intro={page.notes.intro} />
          <TileGrid
            columns={2}
            items={page.notes.tiles.map((t) => ({
              title: t.title,
              text: t.text,
              plaque: {
                href: noteHref(t.slug),
                label: AGE_COMMON.notes.link,
                icon: 'note' as const,
                hidden: `: ${quoted(t.title)}`,
                meta: minutes(t.minutes),
              },
            }))}
          />
          <Footnote>{page.notes.footnote}</Footnote>
        </section>

        <section className="wrap" aria-labelledby="grow-title">
          <BlockHeader id="grow-title" title={page.grow.title} intro={page.grow.intro} />
          <Scale
            variant="periods"
            items={page.grow.periods.map((p) => ({
              key: p.range,
              head: <PeriodHead range={p.range} unit={p.unit} />,
              bottom: <PeriodBottom label="Что развиваем" list={p.list} />,
            }))}
          />
          <Footnote>{page.grow.footnote}</Footnote>
        </section>

        <Specialist />

        <Faq
          id="age-faq-title"
          place="age_faq"
          data={{ title: page.faq.title, answeredBy: Boolean(page.faq.intro), items: page.faq.items, all: page.faq.all }}
        />

        <section className="wrap" aria-labelledby="terms-title">
          <BlockHeader id="terms-title" title={AGE_COMMON.terms.title} intro={AGE_COMMON.terms.intro} />
          <Scale
            variant="steps"
            items={AGE_COMMON.terms.cols.map((c) => ({
              key: c.title,
              head: <StepHead title={c.title} />,
              text: c.text,
              bottom: <p className="t1">{c.bottom}</p>,
            }))}
          />
        </section>

        <Cta
          title={AGE_COMMON.cta.title}
          text={AGE_COMMON.cta.text}
          action={<StartAction age={slug} place="age_cta" tone="light" />}
        />

        {/* Переходы на соседние страницы возраста (владелец, 3 декабря). */}
        <div className="wrap">
          <AgeLinks label={AGE_COMMON.otherAges} place="age_other" exclude={slug} />
        </div>
      </div>
    </div>
  );
}
