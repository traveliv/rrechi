import type { AgeSlug, Line } from '@/content/site';

/**
 * Игра — одна запись и для страницы игры, и для примера в «Сейчас главное», и для продукта (opora/16, раздел 5).
 * В строках «**…**» — жирное, «~» — неразрывный пробел, [скобки] — черновик.
 */
export type Game = {
  slug: string;
  age: AgeSlug;
  line: Line;
  /** Без кавычек: «Где мишка?» ставит шаблон. */
  name: string;
  /** «Малыш учится …» — одно предложение. */
  lead: string;
  /** Период внутри возраста, например «9–12 месяцев». Нет — пишем возраст целиком. */
  period?: string;
  /** Что понадобится — без слова «Понадобится». */
  kit?: string;
  video?: { src?: string; poster?: string };
  /** Подсказка под видео. Первую фразу «Посмотрите заранее, без малыша.» шаблон ставит сам, если подсказки нет. */
  hint?: string;
  /** «Что делать» — три шага. */
  steps?: string[];
  /** «На что обратить внимание». */
  look?: string;
  easier?: string;
  harder?: string;
  /** «Где ещё сегодня»: два обычных дела с фразой малышу. */
  elsewhere?: { title: string; text: string; phrase: string }[];
  /** Заметки «зачем» к игре. */
  notes?: { title: string; slug: string; minutes: number }[];
};
