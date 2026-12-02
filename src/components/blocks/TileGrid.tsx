import Link from 'next/link';
import type { CSSProperties } from 'react';
import { NoteIcon, StepArrow, VideoIcon } from '@/components/ui/icons';
import { Tab, tabColor, tabStripClass } from '@/components/ui/Tab';
import { LINES, type Line } from '@/content/site';
import s from './TileGrid.module.css';

/** Плашка-ссылка (spec/03, «Основа»): строка игры или заметки со стрелкой. */
export type PlaqueLink = {
  href: string;
  label: string;
  icon: 'video' | 'note';
  /** Время чтения: на компьютере через «·», на телефоне — своей строкой. */
  meta?: string;
  /** Продолжение подписи для читалки: «Читать заметку: «Зачем ждать ответа»». */
  hidden?: string;
  track?: Record<string, string>;
};

export type TileItem = {
  title: string;
  text: string;
  /** Закладка линии — только когда рядом стоят разные линии. */
  line?: Line;
  /** Плашка внизу плитки: фраза Т1 (600, в шкале «чище» — 400) или плашка-ссылка. Прижата к низу. */
  plaque?: string | PlaqueLink;
};

/**
 * Сетка плиток (spec/03, раздел 10): несколько равноправных вещей рядом.
 * Плитка: закладка → заголовок Д3 в одну строку → текст → плашка внизу.
 * Плитки одного ряда — одной высоты. В шкале «чище» (globals.css) на телефоне плитки идут по своему тексту.
 */
export function TileGrid({ items, columns }: { items: TileItem[]; columns: 2 | 3 | 4 }) {
  return (
    <ul className={s.grid} style={{ '--cols': columns } as CSSProperties}>
      {items.map((item) => {
        const line = item.line ? LINES[item.line] : null;
        const plaque = item.plaque;
        return (
          <li
            key={item.title}
            className={[s.tile, line ? `${tabStripClass} ${s.withTab}` : ''].join(' ')}
            style={line ? tabColor(line.color) : undefined}
          >
            {line ? <Tab label={line.name} /> : null}
            <h3 className="d3">{item.title}</h3>
            <p className={`t1 ${s.text}`}>{item.text}</p>
            {typeof plaque === 'string' ? <p className={`t1 ${s.plaque} ${s.plaqueText}`}>{plaque}</p> : null}
            {plaque && typeof plaque === 'object' ? (
              <Link className={`${s.plaque} ${s.plaqueLink}`} href={plaque.href} {...plaque.track}>
                <span className={s.plaqueMain}>
                  {plaque.icon === 'video' ? <VideoIcon className={s.icon} /> : <NoteIcon className={s.icon} />}
                  <span className="t1 strong">
                    {plaque.label}
                    {plaque.hidden ? <span className="visually-hidden">{plaque.hidden}</span> : null}
                  </span>
                  {plaque.meta ? (
                    <span className={`t1 muted ${s.meta}`}>
                      <span className={s.dot} aria-hidden="true">
                        ·
                      </span>
                      {plaque.meta}
                    </span>
                  ) : null}
                </span>
                <StepArrow className={s.go} />
              </Link>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
