import { typoDeep } from '@/lib/typo';

/**
 * Общее для всех страниц: название, адреса, линии развития, шапка и подвал.
 * В текстах «~» — неразрывный пробел, [скобки] — черновик (страница закрыта от поиска).
 * Пункты шапки — opora/05, раздел 2.
 */

export const BRAND = 'Развитие речи';

/** Адреса страниц. Меняем здесь — меняются ссылки по всему сайту. */
export const ROUTES = {
  home: '/',
  questions: '/voprosy',
  notes: '/zametki',
  speechInside: '/rech-iznutri',
  specialist: '/o-specialiste',
  consultation: '/konsultaciya',
  signIn: '/vhod',
  /** «Начать бесплатную неделю»: почта → код → дата рождения → карта → дни (opora/16, раздел 11). */
  start: '/nachat',
  mine: '/moe',
  offer: '/oferta',
  privacy: '/politika',
  consent: '/soglasie',
  cancel: '/otmena-podpiski',
} as const;

export type AgeSlug = '0-6' | '6-12' | '1-2' | '2-3';

/** Четыре страницы возраста (opora/05, раздел 4). */
export const AGES = typoDeep([
  { slug: '0-6', range: '0–6', unit: 'месяцев', label: '0–6 месяцев', games: 'Игры для~0–6~месяцев', href: '/igry/0-6-mesyatsev' },
  { slug: '6-12', range: '6–12', unit: 'месяцев', label: '6–12 месяцев', games: 'Игры для~6–12~месяцев', href: '/igry/6-12-mesyatsev' },
  { slug: '1-2', range: '1–2', unit: 'года', label: '1–2 года', games: 'Игры для~1–2~лет', href: '/igry/1-2-goda' },
  { slug: '2-3', range: '2–3', unit: 'года', label: '2–3 года', games: 'Игры для~2–3~лет', href: '/igry/2-3-goda' },
] as const satisfies readonly { slug: AgeSlug; range: string; unit: string; label: string; games: string; href: string }[]);

export function age(slug: AgeSlug) {
  const found = AGES.find((a) => a.slug === slug);
  if (!found) throw new Error(`Нет возраста ${slug}`);
  return found;
}

/** Четыре линии развития (spec/03, раздел 4). Порядок всегда одинаковый. */
export const LINES = {
  understanding: { name: 'Понимание речи', color: 'var(--c-understanding)' },
  attention: { name: 'Внимание и контакт', color: 'var(--c-attention)' },
  imitation: { name: 'Подражание', color: 'var(--c-imitation)' },
  play: { name: 'Игра и мышление', color: 'var(--c-play)' },
} as const;

export type Line = keyof typeof LINES;

export type NavLink = { label: string; href: string; age?: AgeSlug };
/** Пункт шапки: группы ссылок, между группами — разделитель. */
export type NavItem = { id: string; label: string; groups: NavLink[][] };

export const NAV: NavItem[] = typoDeep([
  {
    id: 'games',
    label: 'Игры по~возрасту',
    groups: [AGES.map((a) => ({ label: a.label, href: a.href, age: a.slug }))],
  },
  {
    // От короткого к глубокому: вопросы → «Речь в … года» → заметки → «Речь изнутри».
    id: 'speech',
    label: 'Как растёт речь',
    groups: [
      [{ label: 'Вопросы родителей', href: ROUTES.questions }],
      [
        { label: 'Речь в~1~год', href: '/rech-v-1-god' },
        { label: 'Речь в~1,5~года', href: '/rech-v-1-5-goda' },
        { label: 'Речь в~2~года', href: '/rech-v-2-goda' },
        { label: 'Речь в~2,5~года', href: '/rech-v-2-5-goda' },
        { label: 'Речь в~3~года', href: '/rech-v-3-goda' },
      ],
      [
        { label: 'Заметки', href: ROUTES.notes },
        { label: '«Речь изнутри»', href: ROUTES.speechInside },
      ],
    ],
  },
  {
    id: 'specialist',
    label: 'Специалист',
    groups: [
      [
        { label: 'О~специалисте', href: ROUTES.specialist },
        { label: 'Консультация', href: ROUTES.consultation },
      ],
    ],
  },
]);

export const SIGN_IN = { label: 'Войти', href: ROUTES.signIn };
/** У залогиненной мамы вместо «Войти» — «Моё» (opora/05, раздел 2). */
export const MINE = { label: 'Моё', href: ROUTES.mine };

/** Подвал — карта сайта; данные продавца отдельной строкой (spec/03, раздел 12). */
export const FOOTER = typoDeep({
  columns: [
    { title: 'Игры по~возрасту', links: AGES.map((a) => ({ label: a.label, href: a.href, age: a.slug })) },
    {
      title: 'Как растёт речь',
      links: [
        { label: 'Вопросы родителей', href: ROUTES.questions },
        { label: 'Заметки', href: ROUTES.notes },
        { label: '«Речь изнутри»', href: ROUTES.speechInside },
      ],
    },
    {
      title: 'Специалист',
      links: [
        { label: 'О~специалисте', href: ROUTES.specialist },
        { label: 'Консультация', href: ROUTES.consultation },
      ],
    },
    {
      title: 'Документы',
      links: [
        { label: 'Оферта', href: ROUTES.offer },
        { label: 'Политика обработки данных', href: ROUTES.privacy },
        { label: 'Согласие на~обработку данных', href: ROUTES.consent },
        { label: 'Отмена подписки', href: ROUTES.cancel },
      ],
    },
    {
      title: 'Связь',
      links: [
        { label: '[почта]', href: 'mailto:[почта]' },
        { label: 'Канал в~Телеграме', href: 'https://t.me/[канал]' },
      ],
    },
  ] as { title: string; links: NavLink[] }[],
  disclaimer: 'Сервис не~оказывает медицинских услуг.',
  seller: '[Фамилия Имя Отчество] · [самозанятый] · ИНН [номер]',
});
