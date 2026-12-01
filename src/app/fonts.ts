import localFont from 'next/font/local';

/**
 * Golos Text, как в логотипе: 400 — текст, 600 — заголовки и метки (spec/03, раздел 2).
 * Шрифт лежит у нас, а не на Google Fonts: быстрее в России и без передачи адресов посетителей.
 * Файлы — подмножество кириллицы и латиницы с ₽, «», — и неразрывными знаками. Лицензия — OFL.txt.
 */
export const golos = localFont({
  src: [
    { path: './fonts/GolosText-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/GolosText-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-golos',
  display: 'swap',
  fallback: ['Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
});
