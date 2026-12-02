import type { CSSProperties, ReactNode } from 'react';
import s from './Scale.module.css';

export type ScaleItem = { key: string; head: ReactNode; text?: string; bottom: ReactNode };

/**
 * «Шкала» (spec/03, раздел 10), шаги без ссылок.
 * Б — периоды: сверху маркер периода (Д2), снизу «Что развиваем»; линия с точками и стрелкой.
 *     Строки «что малыш делает» нет (бизнес-панель, 2 декабря): мама сверяла по ней малыша, как по норме.
 * В — шаги «Сегодня → Всю неделю → Восьмой день»: без номеров, тихая линия, на краях уходит в прозрачность.
 * Компьютер — колонки равной высоты; телефон — список, низ шага в лавандовой плашке.
 */
export function Scale({ items, variant }: { items: ScaleItem[]; variant: 'periods' | 'steps' }) {
  return (
    <ol className={`${s.scale} ${s[variant]}`} style={{ '--n': items.length } as CSSProperties}>
      {items.map((item) => (
        <li key={item.key} className={s.col}>
          <div className={s.top}>
            {item.head}
            {item.text ? <p className={`t1 ${s.text}`}>{item.text}</p> : null}
          </div>
          <div className={s.bottom}>{item.bottom}</div>
        </li>
      ))}
    </ol>
  );
}

/** Маркер периода: «6–9 месяцев» — число Д2, слово Т1 серым по базовой линии. */
export function PeriodHead({ range, unit }: { range: string; unit: string }) {
  return (
    <p className={`d2 ${s.range}`}>
      {range}
      <span className="visually-hidden"> </span>
      <small className={`t1 muted ${s.unit}`}>{unit}</small>
    </p>
  );
}

export function StepHead({ title }: { title: string }) {
  return <p className="d3">{title}</p>;
}

/** Низ периода: «Что развиваем» и список с точками. */
export function PeriodBottom({ label, list }: { label: string; list: string[] }) {
  return (
    <>
      <p className="t2 muted">{label}</p>
      <ul className={s.list}>
        {list.map((li) => (
          <li key={li} className="t1">
            {li}
          </li>
        ))}
      </ul>
    </>
  );
}
