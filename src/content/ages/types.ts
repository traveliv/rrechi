import type { AgeSlug, Line } from '@/content/site';

/** Тексты страницы возраста. Общее для всех возрастов — в `content/age-common.ts`, игры — в `content/games.ts`. */
export type AgePage = {
  slug: AgeSlug;
  /** title и description по одному образцу для четырёх возрастов (opora/08, раздел 2). */
  meta: { title: string; description: string };
  /** Первый экран, вариант Б: метка возраста, Д1, подзаголовок, кнопка. «\n» — перенос в заголовке. */
  hero: { title: string; lead: string };
  /** «Сейчас главное»: слово специалиста и две линии, на которых сейчас упор, — у каждой своя игра-пример. */
  now: {
    title: string;
    quote: string;
    lines: { line: Line; text: string; game: string; nextLabel?: string }[];
  };
  /** «Что прячется за одной игрой»: игра → что закладывает → что дальше → итог. */
  hidden: {
    title: string;
    intro: string;
    game: string;
    rows: { line: Line; skill: string; next: string }[];
    result: { title: string; text: string };
  };
  /** «Игры — в обычных делах»: три дела, фраза малышу в плашке. */
  days: { title: string; intro: string; tiles: { title: string; text: string; phrase: string }[] };
  /** «Три раза в неделю — новые игры»: четыре линии, у каждой — бесплатная игра. */
  week: { title: string; intro: string; tiles: { line: Line; title: string; text: string; game: string }[] };
  /** Заметки специалиста, открытые всем. */
  notes: {
    title: string;
    intro: string;
    footnote: string;
    tiles: { title: string; text: string; slug: string; minutes: number }[];
  };
  /** «Малыш растёт»: периоды по три месяца (opora/perenos-iz-starogo). */
  grow: {
    title: string;
    intro: string;
    footnote: string;
    periods: { range: string; unit: string; text: string; list: string[] }[];
  };
  faq: {
    title: string;
    /** «Отвечает …» — у вопросов по теме; у «Вопросов перед стартом» подписи нет. */
    intro?: string;
    /** Ссылка «Все вопросы родителей» под блоком. */
    all?: boolean;
    items: { question: string; answer: string; phrase?: string }[];
  };
};
