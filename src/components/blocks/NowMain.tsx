'use client';

import { useId, useState, type CSSProperties } from 'react';
import { BlockHeader } from '@/components/ui/BlockHeader';
import { MoreLink } from '@/components/ui/MoreLink';
import { Tab, tabColor, tabStripClass } from '@/components/ui/Tab';
import { OwnIcon, StepArrow, VideoIcon } from '@/components/ui/icons';
import { AGE_COMMON } from '@/content/age-common';
import type { Game } from '@/content/games-types';
import { LINES, type Line } from '@/content/site';
import { trackAttrs } from '@/lib/analytics';
import { quoted, rich } from '@/lib/rich';
import { VideoPreview } from './VideoPreview';
import s from './NowMain.module.css';

export type NowItem = { line: Line; text: string; nextLabel?: string; game: Game; href: string };

/**
 * «Сейчас главное» — блок-исключение (spec/09): перенесён с доски как есть, кодом.
 * Компьютер: сверху слово специалиста, под ним две линии колонками, у каждой — её игра;
 * выбранная полоса залита цветом линии, и цвет уходит под карточку игры (стык).
 * Смена игры в два такта: 0,09 + 0,11 с (владелец, 11 ноября).
 * Телефон: та же плитка списком, карточка игры — с закладкой линии; переход ко второй игре — под видео.
 * Карточка — пример (вариант Б): полное — на странице игры.
 */
export function NowMain({ title, quote, items }: { title: string; quote: string; items: NowItem[] }) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const t = AGE_COMMON.now;
  const color = (i: number) => LINES[items[i].line].color;

  return (
    <section className="wrap" aria-labelledby={`${uid}-title`}>
      <BlockHeader id={`${uid}-title`} title={title} />

      <div className={s.box}>
        <div className={s.row}>
          {items.map((_, i) => (
            <i
              key={i}
              className={s.joint}
              data-now-joint=""
              data-side={i}
              data-on={active === i || undefined}
              style={{ '--c': color(i) } as CSSProperties}
              aria-hidden="true"
            />
          ))}

          <div className={s.top} data-now-top="" data-active={active}>
            <figure className={s.quote}>
              <blockquote className={`t1 ${s.q}`}>
                <p>{quote}</p>
              </blockquote>
              <figcaption className={s.sign}>
                <span className={s.signText}>
                  <span className={s.who}>{t.who}</span>
                  <span className="visually-hidden">, </span>
                  <span className={`t2 muted ${s.role}`}>{t.role}</span>
                </span>
                <span className={s.avatar} aria-hidden="true">
                  <OwnIcon name="person" size={28} />
                </span>
              </figcaption>
            </figure>

            <div className={s.cols}>
              {items.map((item, i) => (
                <button
                  key={item.game.slug}
                  type="button"
                  className={s.col}
                  data-now-col={i}
                  aria-pressed={active === i}
                  aria-controls={`${uid}-g${i}`}
                  onClick={() => setActive(i)}
                  style={{ '--c': color(i) } as CSSProperties}
                >
                  <span className={s.colBody}>
                    <span className={`t1 strong ${s.lineName}`}>{LINES[item.line].name}</span>
                    <span className="visually-hidden">. </span>
                    <span className={`t1 ${s.lineText}`}>{item.text}</span>
                  </span>
                  <span className={`t1 ${s.gameRow}`} aria-hidden="true">
                    <VideoIcon className={s.vi} />
                    <b className="strong">{quoted(item.game.name)}</b>
                    <span className={s.show}>
                      {t.show}
                      <StepArrow className={s.showArrow} />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={s.card}>
          <div className={s.stack}>
            {items.map((item, i) => {
              const off = active !== i;
              const other = items[(i + 1) % items.length];
              const { game } = item;
              return (
                <article
                  key={game.slug}
                  id={`${uid}-g${i}`}
                  className={s.game}
                  data-now-game={i}
                  data-off={off || undefined}
                  aria-hidden={off || undefined}
                  inert={off}
                  aria-labelledby={`${uid}-n${i}`}
                >
                  <div className={`${s.tabWrap} ${tabStripClass}`} style={tabColor(color(i))}>
                    <Tab label={LINES[item.line].name} />
                  </div>

                  <div className={s.media}>
                    <div className={s.video} data-tone="dark">
                      <VideoPreview
                        className={s.frame}
                        title={game.name}
                        src={game.video?.src}
                        poster={game.video?.poster}
                        place="age_now"
                      />
                      {items.length > 1 ? (
                        <button
                          type="button"
                          className={s.next}
                          data-now-next={(i + 1) % items.length}
                          onClick={() => setActive((i + 1) % items.length)}
                        >
                          <span>
                            <span className={`t1 strong ${s.nextName}`}>{quoted(other.game.name)}</span>
                            <span className={`t2 ${s.nextSub}`}>{other.nextLabel ?? LINES[other.line].name}</span>
                          </span>
                          <StepArrow className={s.nextArrow} />
                        </button>
                      ) : null}
                    </div>

                    <div className={s.right}>
                      <div className={s.head}>
                        <p className={`t2 strong ${s.pill}`}>{t.example}</p>
                        <h3 id={`${uid}-n${i}`} className={`d3 ${s.name}`}>
                          {game.name}
                        </h3>
                        <p className={`t1 ${s.lead}`}>{game.lead}</p>
                      </div>

                      <div className={s.do}>
                        <p className={`t1 strong ${s.doTitle}`}>{AGE_COMMON.game.todo}</p>
                        <p className={`t2 muted ${s.kit}`}>
                          <OwnIcon name="box" size={20} className={s.kitIcon} />
                          <span>
                            {AGE_COMMON.game.kit} <b>{game.kit ?? AGE_COMMON.game.stub.kit}</b>
                          </span>
                        </p>
                        <ol className={s.steps}>
                          {(game.steps ?? [1, 2, 3].map(() => AGE_COMMON.game.stub.step)).map((step, k) => (
                            <li key={k}>
                              <span className={s.num} aria-hidden="true">
                                {k + 1}
                              </span>
                              <p className="t1">{rich(step)}</p>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className={s.more}>
                        <MoreLink href={item.href} {...trackAttrs('game_click', { place: 'age_now', game: game.slug })}>
                          {t.open}
                          <span className="visually-hidden">: {quoted(game.name)}</span>
                        </MoreLink>
                        <p className={`t2 muted ${s.rest}`}>{t.rest}</p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
