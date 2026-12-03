import type { CSSProperties } from 'react';
import s from './Tab.module.css';

/**
 * Закладка (spec/03, раздел 4): полоса 4 px цвета по верхнему краю плитки и ярлык
 * с названием в левом углу, переход к полосе плавный. Ставим только там, где рядом разные линии.
 *
 * Плитка с закладкой получает класс tabStripClass и style={tabColor(цвет)}:
 * она рисует полосу и обрезает ярлык по своему скруглению. Отступ сверху задаёт сама плитка.
 */
export function Tab({ label, light = false }: { label: string; light?: boolean }) {
  // light — белый текст на тёмном ярлыке (закладка примера на главной, владелец, 3 декабря).
  return <span className={`t2 ${s.tab}${light ? ` ${s.light}` : ''}`}>{label}</span>;
}

export const tabStripClass = s.strip;

export function tabColor(color: string): CSSProperties {
  return { '--tab-color': color } as CSSProperties;
}
