import type { CSSProperties } from 'react';
import type { AgePage } from '@/content/ages/types';
import { AGE_COMMON } from '@/content/age-common';
import { LINES, type AgeSlug } from '@/content/site';
import { StartAction } from './StartAction';
import s from './AgeFirstScreen.module.css';

/**
 * Первый экран страницы возраста — вариант Б (spec/03): метка возраста с двухцветной точкой,
 * Д1, подзаголовок, одна кнопка и подпись под ней. Высота — по содержимому; поля — из шкалы страницы.
 * Метка — обычным начертанием, точка не движется (2 декабря: жирное — только заголовки, кнопки, ссылки; движения на первом экране нет).
 * Точка — цвета двух линий «Сейчас главное» (исключение только для первого экрана).
 * Перенос в заголовке («\n») — только на компьютере; после конца предложения («?», «!», «.») — на всех экранах:
 * вопрос и ответ не слипаются в одну строку (панель, 2 декабря).
 */
export function AgeFirstScreen({ age, page, pill }: { age: AgeSlug; page: AgePage; pill: string }) {
  const [a, b] = page.now.lines.map((l) => LINES[l.line].color);
  const lines = page.hero.title.split('\n');

  return (
    <section className={`wrap ${s.hero}`} aria-labelledby="age-title">
      <p className={`${s.pill} shine`}>
        <span>{AGE_COMMON.pill}</span>
        <span className="visually-hidden">: </span>
        <i className={s.dot} style={{ '--a': a, '--b': b } as CSSProperties} aria-hidden="true" />
        <span>{pill}</span>
      </p>
      <h1 id="age-title" className={`d1 ${s.title}`}>
        {lines.map((line, i) => (
          <span key={i}>
            {i > 0 ? (
              <>
                {' '}
                <br className={/[?!.]$/.test(lines[i - 1]) ? undefined : s.br} />
              </>
            ) : null}
            {line}
          </span>
        ))}
      </h1>
      <p className={`t1 ${s.lead}`}>{page.hero.lead}</p>
      <div className={s.action}>
        <StartAction age={age} place="age_hero" caption />
      </div>
    </section>
  );
}
