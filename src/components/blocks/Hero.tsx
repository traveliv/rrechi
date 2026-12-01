import type { CSSProperties } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { home } from '@/content/home';
import { LINES } from '@/content/site';
import s from './Hero.module.css';

/** Цикл облачка: в каждой дорожке по одному слову за раз (spec/03, «Первый экран», вариант А). */
const CYCLE_S = 11;

/**
 * Первый экран главной: облачка со словами малыша, заголовок Д1 с возрастом белым,
 * подзаголовок Т1 и тёмная кнопка. Высота — по содержимому, не на весь экран.
 */
export function Hero() {
  const { hero } = home;

  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className={`wrap ${s.inner}`}>
        <div className={s.bubbles} aria-hidden="true">
          {hero.lanes.map((lane, laneIndex) => (
            <div key={laneIndex} className={`${s.lane} ${s[`lane${laneIndex}`]}`}>
              {lane.map((bubble, i) => (
                <span
                  key={bubble.text}
                  className={s.bubble}
                  style={{ animationDelay: `${-(laneIndex * 0.5 + (i * CYCLE_S) / lane.length).toFixed(2)}s` }}
                >
                  <span className={s.word}>
                    <i style={{ '--dot': LINES[bubble.line].color } as CSSProperties} />
                    {bubble.text}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>

        <div className={s.text}>
          <h1 id="hero-title" className={`d1 ${s.title}`}>
            {hero.titleLead}{' '}
            <span className={s.ageLine}>
              <span className={s.age}>{hero.titleAge}</span>
            </span>
          </h1>
          <p className={`t1 ${s.lead}`}>{hero.lead}</p>
          <ButtonLink href={hero.button.href} className={s.button}>
            {hero.button.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
