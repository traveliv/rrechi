/** Адрес сайта для canonical, Open Graph и карты сайта. Задаётся в .env (NEXT_PUBLIC_SITE_URL). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://rrechi.ru').replace(/\/$/, '');
