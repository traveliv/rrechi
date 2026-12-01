import type { ReactNode } from 'react';
import s from './BlockHeader.module.css';

/**
 * Заголовок блока (spec/03, раздел 10): Д2 — одно утверждение, до двух строк;
 * по ситуации вводка Т1 66 %, до 720. Ссылка в заголовке не стоит — только под телом блока.
 */
export function BlockHeader({ id, title, intro }: { id?: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <div className={s.head}>
      <h2 id={id} className="d2">
        {title}
      </h2>
      {intro ? <p className={`t1 muted ${s.intro}`}>{intro}</p> : null}
    </div>
  );
}
