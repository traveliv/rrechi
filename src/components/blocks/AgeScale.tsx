import Link from 'next/link';
import { BlockHeader } from '@/components/ui/BlockHeader';
import { Footnote } from '@/components/ui/Footnote';
import { StepArrow } from '@/components/ui/icons';
import { home } from '@/content/home';
import { age } from '@/content/site';
import { trackAttrs } from '@/lib/analytics';
import s from './AgeScale.module.css';

/**
 * Шкала, вариант А · возрасты (spec/03, раздел 10). Главное действие главной — выбрать возраст.
 * Шаг ведёт на страницу возраста и нажимается целиком: верх — что малыш делает,
 * низ — «Что развиваем» и строка-ссылка «Игры для … ›». На компьютере шаги на линии со стрелкой,
 * на телефоне — друг под другом. Владелец, 1 декабря: «переход к возрасту абсолютно неочевидный,
 * у нас только шеврон есть»; 2 декабря: «настроим роутинг с главной на эти страницы».
 */
export function AgeScale() {
  const { ages } = home;

  return (
    <section className="wrap" id={ages.id} aria-labelledby="ages-title">
      <BlockHeader id="ages-title" title={ages.title} intro={ages.intro} />

      <ol className={s.scale}>
        {ages.steps.map((step) => {
          const a = age(step.age);
          return (
            <li key={a.slug} className={s.item}>
              <Link
                href={a.href}
                className={s.step}
                aria-labelledby={`age-${a.slug}-go`}
                aria-describedby={`age-${a.slug}-text`}
                {...trackAttrs('age_click', { place: 'home_scale', age: a.slug })}
              >
                <div className={s.top}>
                  <p className={s.head}>
                    <span id={`age-${a.slug}`} className={s.range}>
                      <span className="d2">{a.range}</span> <span className="t1 muted">{a.unit}</span>
                    </span>
                  </p>
                  <p id={`age-${a.slug}-text`} className={`t1 ${s.text}`}>
                    {step.text}
                  </p>
                </div>
                <div className={s.bottom}>
                  <p className="t2 muted">{ages.developsLabel}</p>
                  <ul className={s.list}>
                    {step.develops.map((item) => (
                      <li key={item} className="t1">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <span id={`age-${a.slug}-go`} className={s.go}>
                    {a.games}
                    <StepArrow className={s.arrow} />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>

      <Footnote>{ages.footnote}</Footnote>
    </section>
  );
}
