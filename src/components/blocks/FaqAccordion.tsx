'use client';

import { useId, useState } from 'react';
import { MoreLink } from '@/components/ui/MoreLink';
import { track, trackAttrs } from '@/lib/analytics';
import s from './FaqAccordion.module.css';

type Item = {
  question: string;
  answer: string;
  /** Фраза малышу в плашке — ответ кончается ею или ссылкой на игры возраста (opora/15). */
  phrase?: string;
  link?: { label: string; href: string; age: string };
};

/**
 * Компонент «Вопросы» (spec/03, раздел 10). Открыт один вопрос за раз, первый — открыт.
 * Ответы лежат в HTML сразу (для поиска), закрытые просто свёрнуты.
 * Раскрытие 300 мс, плюс поворачивается в «×» за то же время (spec/03, раздел 12).
 * Компьютер — две колонки, каждая раскрывается сама по себе; телефон — одна.
 */
export function FaqAccordion({ items, place = 'home_faq' }: { items: Item[]; place?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  const half = Math.ceil(items.length / 2);
  const columns = [items.slice(0, half), items.slice(half)];

  function toggle(index: number) {
    const next = open === index ? null : index;
    setOpen(next);
    if (next !== null) track('faq_open', { question: items[index].question, place });
  }

  return (
    <div className={s.tile}>
      {columns.map((column, c) => (
        <div key={c} className={s.column}>
          {column.map((item, k) => {
            const index = c * half + k;
            const isOpen = open === index;
            const qId = `${uid}-q${index}`;
            const aId = `${uid}-a${index}`;
            return (
              <div key={item.question} className={s.row} data-open={isOpen || undefined}>
                <h3 className={s.heading}>
                  <button
                    type="button"
                    id={qId}
                    className={s.question}
                    aria-expanded={isOpen}
                    aria-controls={aId}
                    onClick={() => toggle(index)}
                  >
                    <span className="t1 strong">{item.question}</span>
                    <i className={s.icon} aria-hidden="true" />
                  </button>
                </h3>
                <div id={aId} role="region" aria-labelledby={qId} className={s.answer}>
                  <div className={s.answerClip}>
                    <div className={s.answerBody}>
                      <p className="t1">{item.answer}</p>
                      {item.phrase ? <p className={`t1 strong ${s.phrase}`}>{item.phrase}</p> : null}
                      {item.link ? (
                        <MoreLink
                          className={s.link}
                          href={item.link.href}
                          {...trackAttrs('age_click', { place, age: item.link.age })}
                        >
                          {item.link.label}
                        </MoreLink>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
