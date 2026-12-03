import Link from 'next/link';
import { VideoPreview } from '@/components/blocks/VideoPreview';
import { OwnIcon } from '@/components/ui/icons';
import { Tab, tabColor, tabStripClass } from '@/components/ui/Tab';
import { AGE_COMMON } from '@/content/age-common';
import { minutes, noteHref } from '@/content/catalog';
import type { Game } from '@/content/games-types';
import { LINES, age } from '@/content/site';
import { trackAttrs } from '@/lib/analytics';
import { rich } from '@/lib/rich';
import { glueTail } from '@/lib/typo';
import s from './GameCard.module.css';

/**
 * Карточка игры, вариант А — страница игры (spec/03, «Карточка игры»; доска `game-desktop`).
 * Порядок — по решению 27–30 ноября (opora/pravki-maketov, opora/16 §5): «Понадобится» над видео,
 * под видео шаги «Что делать», «На что обратить внимание», «Как упростить» и «Когда станет легко»,
 * «Где ещё сегодня», заметки «зачем». Чего нет от специалиста — заглушки.
 */
export function GameCard({ game }: { game: Game }) {
  const t = AGE_COMMON.game;
  const line = LINES[game.line];
  const steps = game.steps ?? [t.stub.step, t.stub.step, t.stub.step];
  const elsewhere = game.elsewhere ?? [t.stub.elsewhere, t.stub.elsewhere];

  return (
    <article className={`${s.card} ${tabStripClass}`} style={tabColor(line.color)} aria-labelledby="game-title">
      <Tab label={line.name} />

      <header className={s.head}>
        {/* Метка периода ведёт на страницу возраста (владелец, 3 декабря: «переходы изо всех точек»). */}
        <p className={`t2 strong ${s.period}`}>
          <Link href={age(game.age).href} className={s.periodLink} {...trackAttrs('age_click', { place: 'game_period', age: game.age })}>
            {game.period ?? age(game.age).label}
          </Link>
        </p>
        <h1 id="game-title" className={`d2 ${s.title}`}>
          {game.name}
        </h1>
        <p className={`t1 muted ${s.lead}`}>{game.lead}</p>
        <p className={`t2 muted ${s.kit}`}>
          <OwnIcon name="box" size={20} className={s.kitIcon} />
          <span>
            {t.kit} <b>{glueTail(game.kit ?? t.stub.kit)}</b>
          </span>
        </p>
      </header>

      <div className={s.media}>
        <div className={s.video} data-tone="dark">
          <VideoPreview className={s.frame} title={game.name} src={game.video?.src} poster={game.video?.poster} place="game" />
          <p className={`t2 ${s.hint}`}>
            <OwnIcon name="eye" size={20} className={s.hintIcon} />
            <span>{rich(game.hint ?? t.hint)}</span>
          </p>
        </div>

        <section className={s.do} aria-labelledby="game-do">
          <h2 id="game-do" className={s.h2}>
            {t.todo}
          </h2>
          <ol className={s.steps}>
            {steps.map((step, k) => (
              <li key={k}>
                <span className={s.num} aria-hidden="true">
                  {k + 1}
                </span>
                <p className="t1">{rich(step)}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className={s.calls}>
        <div className={`${s.call} ${s.look}`}>
          <span className={s.icq} aria-hidden="true">
            <OwnIcon name="eye" className={s.icqIcon} />
          </span>
          <div>
            <h2 className={`t1 strong ${s.h3}`}>{t.look}</h2>
            <p className={`t1 muted ${s.tx}`}>{rich(game.look ?? t.stub.look)}</p>
          </div>
        </div>
        <div className={s.side}>
          <div className={s.call}>
            <span className={s.icq} aria-hidden="true">
              <OwnIcon name="down" className={s.icqIcon} />
            </span>
            <div>
              <h2 className={`t1 strong ${s.h3}`}>{t.easier}</h2>
              <p className={`t1 muted ${s.tx}`}>{rich(game.easier ?? t.stub.easier)}</p>
            </div>
          </div>
          <div className={s.call}>
            <span className={s.icq} aria-hidden="true">
              <OwnIcon name="right" className={s.icqIcon} />
            </span>
            <div>
              <h2 className={`t1 strong ${s.h3}`}>{t.harder}</h2>
              <p className={`t1 muted ${s.tx}`}>{rich(game.harder ?? t.stub.harder)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* «Где ещё сегодня» — в виде блока «Зачем здесь каждая деталь»: тот же приём в обычных делах, с фразой малышу. */}
      <section className={s.part} aria-labelledby="game-elsewhere">
        <div>
          <h2 id="game-elsewhere" className={s.h2}>
            {t.elsewhere.title}
          </h2>
          <p className={`t2 muted ${s.sub}`}>{t.elsewhere.sub}</p>
        </div>
        <ul className={s.rows}>
          {elsewhere.map((item, k) => (
            <li key={k} className={s.where}>
              <p className="t1 strong">{item.title}</p>
              <p className={`t1 muted ${s.tx}`}>{item.text}</p>
              <p className={`t1 strong ${s.phrase}`}>{item.phrase}</p>
            </li>
          ))}
        </ul>
      </section>

      {game.notes?.length ? (
        <section className={s.part} aria-labelledby="game-why">
          <div>
            <h2 id="game-why" className={s.h2}>
              {t.why.title}
            </h2>
            <p className={`t2 muted ${s.sub}`}>{t.why.sub}</p>
          </div>
          <ul className={s.rows}>
            {game.notes.map((note) => (
              <li key={note.slug}>
                <Link className={s.note} href={noteHref(note.slug)}>
                  <span className={s.icq} aria-hidden="true">
                    <OwnIcon name="note" className={s.icqIcon} />
                  </span>
                  <span>
                    <b className={`t1 strong ${s.noteTitle}`}>{note.title}</b>
                    <span className={`t2 muted ${s.noteMeta}`}>
                      {t.noteMeta} · {minutes(note.minutes)} чтения
                    </span>
                  </span>
                  <svg className={s.chevron} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
