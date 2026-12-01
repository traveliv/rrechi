import type { CSSProperties } from 'react';
import { BlockHeader } from '@/components/ui/BlockHeader';
import type { AgePage } from '@/content/ages/types';
import { AGE_COMMON } from '@/content/age-common';
import type { Game } from '@/content/games-types';
import { LINES, type AgeSlug } from '@/content/site';
import { quoted } from '@/lib/rich';
import { StartAction } from './StartAction';
import s from './HiddenInGame.module.css';

/**
 * «Что прячется за игрой» (spec/03, раздел 10; принят 23 ноября): игра — что она закладывает
 * по линиям — что из этого вырастет — итог. Игра — пример без ссылки. Под блоком — кнопка.
 * Компьютер: четыре колонки с подписями сверху; телефон — подписи над каждой частью.
 */
export function HiddenInGame({ age, data, game }: { age: AgeSlug; data: AgePage['hidden']; game: Game }) {
  const t = AGE_COMMON.hidden;

  return (
    <section className="wrap" aria-labelledby="hidden-title">
      <BlockHeader id="hidden-title" title={data.title} intro={data.intro} />
      <div className={s.grid}>
        <p className={`t1 strong ${s.label} ${s.l1}`}>{t.labels[0]}</p>
        <p className={`t1 strong ${s.label} ${s.l2}`} aria-hidden="true">
          {t.labels[1]}
        </p>
        <p className={`t1 strong ${s.label} ${s.l3}`} aria-hidden="true">
          {t.labels[2]}
        </p>
        <div className={s.game}>
          <p className="d3">{quoted(game.name)}</p>
          {game.kit ? <p className={`t1 muted ${s.meta}`}>{game.kit}</p> : null}
        </div>
        <p className={`t1 strong ${s.label} ${s.lp}`}>{t.phone[1]}</p>
        <ul className={s.rows}>
          {data.rows.map((row) => (
            <li key={row.line} className={s.row}>
              <div className={s.fill} style={{ '--c': LINES[row.line].color } as CSSProperties}>
                <p className="t2">{LINES[row.line].name}</p>
                <p className={`t1 strong ${s.skill}`}>{row.skill}</p>
              </div>
              <div className={s.next}>
                <p className={`t2 muted ${s.nextLabel}`}>{t.next}</p>
                <p className={`t1 ${s.nextText}`}>{row.next}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className={`t1 strong ${s.label} ${s.l4}`}>{t.labels[3]}</p>
        <div className={s.result} data-tone="dark">
          <p className="d3">{data.result.title}</p>
          <p className={`t1 ${s.resultText}`}>{data.result.text}</p>
        </div>
      </div>
      <div className={s.action}>
        <StartAction age={age} place="age_hidden" />
      </div>
    </section>
  );
}
