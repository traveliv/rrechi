import type { CSSProperties } from 'react';
import { BlockHeader } from '@/components/ui/BlockHeader';
import { Tab, tabColor, tabStripClass } from '@/components/ui/Tab';
import type { AgePage } from '@/content/ages/types';
import { AGE_COMMON } from '@/content/age-common';
import type { Game } from '@/content/games-types';
import { LINES } from '@/content/site';
import { quoted } from '@/lib/rich';
import s from './HiddenInGame.module.css';

/**
 * «Что прячется за игрой» (spec/03, раздел 10; принят 23 ноября): игра — что она закладывает
 * по линиям — что из этого вырастет — итог. Игра — пример без ссылки. Кнопки под блоком нет (бизнес-панель, 2 декабря).
 * Компьютер: четыре колонки с подписями сверху. Телефон: игра, три отдельные карточки линий, итог;
 * подпись ступени — закладкой в углу: у игры, у первой карточки линий и у итога; между ступенями шеврон вниз
 * (владелец, 4 декабря: «подписи — закладкой в углу», «цветные блоки были разъединены — так и оставить»,
 * «„Что закладывает игра“ — внутри первой карточки»).
 */
const STAGE_TAB = 'var(--c-dark-hover)';

export function HiddenInGame({ data, game }: { data: AgePage['hidden']; game: Game }) {
  const t = AGE_COMMON.hidden;

  return (
    <section className="wrap" aria-labelledby="hidden-title">
      <BlockHeader id="hidden-title" title={data.title} intro={data.intro} />
      <div className={s.grid}>
        <p className={`t2 muted ${s.label} ${s.l1}`}>{t.labels[0]}</p>
        <p className={`t2 muted ${s.label} ${s.l2}`} aria-hidden="true">
          {t.labels[1]}
        </p>
        <p className={`t2 muted ${s.label} ${s.l3}`} aria-hidden="true">
          {t.labels[2]}
        </p>
        <div className={`${s.game} ${tabStripClass}`} style={tabColor(STAGE_TAB)}>
          <span className={s.inTab}>
            <Tab label={t.phone[0]} light />
          </span>
          <p className="d3">{quoted(game.name)}</p>
          {game.kit ? <p className={`t1 muted ${s.meta}`}>{game.kit}</p> : null}
        </div>
        <span className={s.step} aria-hidden="true">
          <StepDown />
        </span>
        <ul className={s.rows}>
          {data.rows.map((row, i) => (
            <li
              key={row.line}
              className={i === 0 ? `${s.row} ${s.rowFirst} ${tabStripClass}` : s.row}
              style={i === 0 ? tabColor(STAGE_TAB) : undefined}
            >
              {i === 0 ? (
                <span className={s.inTab}>
                  <Tab label={t.phone[1]} light />
                </span>
              ) : null}
              <div className={s.fill} style={{ '--c': LINES[row.line].color } as CSSProperties}>
                {/* Название линии на цвете линии — жирным, иначе теряется (владелец, 3 декабря). */}
                <p className="t2 strong">{LINES[row.line].name}</p>
                <p className={`t1 ${s.skill}`}>{row.skill}</p>
              </div>
              <div className={s.next}>
                <p className={`t2 muted ${s.nextLabel}`}>{t.next}</p>
                <p className={`t1 ${s.nextText}`}>{row.next}</p>
              </div>
            </li>
          ))}
        </ul>
        <span className={s.step} aria-hidden="true">
          <StepDown />
        </span>
        <p className={`t2 muted ${s.label} ${s.l4}`}>{t.labels[3]}</p>
        <div className={`${s.result} ${tabStripClass}`} style={tabColor(STAGE_TAB)} data-tone="dark">
          <span className={s.inTab}>
            <Tab label={t.phone[2]} light />
          </span>
          <p className="d3">{data.result.title}</p>
          <p className={`t1 ${s.resultText}`}>{data.result.text}</p>
        </div>
      </div>
    </section>
  );
}

/** Шеврон вниз между ступенями: широкий и плоский, приглушённый — украшение, не ссылка (владелец, 3 декабря). */
function StepDown() {
  return (
    <svg viewBox="0 0 40 16" focusable="false">
      <path d="M4 4l16 8 16-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
