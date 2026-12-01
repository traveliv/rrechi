import { age0_6 } from '@/content/ages/0-6';
import { age1_2 } from '@/content/ages/1-2';
import { age2_3 } from '@/content/ages/2-3';
import { age6_12 } from '@/content/ages/6-12';
import type { AgePage } from '@/content/ages/types';
import { AGE_COMMON } from '@/content/age-common';
import { GAMES } from '@/content/games';
import type { Game } from '@/content/games-types';
import { home } from '@/content/home';
import { AGES, FOOTER, NAV, ROUTES, age, type AgeSlug } from '@/content/site';
import { hasDraftMarks } from '@/lib/draft';

/** Страницы возраста, игры и адреса — в одном месте. */
export const AGE_PAGES: Record<AgeSlug, AgePage> = {
  '0-6': age0_6,
  '6-12': age6_12,
  '1-2': age1_2,
  '2-3': age2_3,
};

/** Последняя часть адреса страницы возраста: /igry/6-12-mesyatsev → «6-12-mesyatsev». */
export function agePathSegment(slug: AgeSlug) {
  return age(slug).href.split('/').pop() as string;
}

export function ageBySegment(segment: string) {
  return AGES.find((a) => agePathSegment(a.slug) === segment);
}

export function gamesOf(slug: AgeSlug): Game[] {
  return GAMES.filter((g) => g.age === slug);
}

export function findGame(slug: AgeSlug, gameSlug: string): Game {
  const found = GAMES.find((g) => g.age === slug && g.slug === gameSlug);
  if (!found) throw new Error(`Нет игры ${gameSlug} для ${slug}`);
  return found;
}

/** Адрес игры: /igry/6-12-mesyatsev/gde-mishka (opora/08, раздел 2). */
export function gameHref(game: Game) {
  return `${age(game.age).href}/${game.slug}`;
}

export function noteHref(slug: string) {
  return `${ROUTES.notes}/${slug}`;
}

/** «3 минуты», «5 минут», «1 минута». */
export function minutes(n: number) {
  const m10 = n % 10;
  const m100 = n % 100;
  const word = m10 === 1 && m100 !== 11 ? 'минута' : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 'минуты' : 'минут';
  return `${n} ${word}`;
}

/** Пока в тексте страницы есть [скобки], она закрыта от поиска и не стоит в карте сайта (opora/08, раздел 1). */
export function isAgePageDraft(slug: AgeSlug) {
  return hasDraftMarks(AGE_PAGES[slug], gamesOf(slug), AGE_COMMON.now, AGE_COMMON.terms, home.specialist, NAV, FOOTER);
}

/** Игра — черновик, пока есть [скобки] или нет шагов и «На что обратить внимание» от специалиста. */
export function isGamePageDraft(game: Game) {
  return hasDraftMarks(game, AGE_COMMON.game.cta, NAV, FOOTER) || !game.steps || !game.look;
}
