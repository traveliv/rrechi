import { ButtonLink } from '@/components/ui/Button';
import { home } from '@/content/home';
import s from './Hero.module.css';

/**
 * Первый экран главной: заголовок Д1 с возрастом белым, подзаголовок Т1 и тёмная кнопка.
 * Высота — по содержимому, не на весь экран. Облачков со словами малыша нет: они мелькали
 * над заголовком и мешали его читать (владелец, 1 декабря).
 */
export function Hero() {
  const { hero } = home;

  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className={`wrap ${s.inner}`}>
        <div className={s.text}>
          <h1 id="hero-title" className={`d1 ${s.title}`}>
            {hero.titleLead}{' '}
            <span className={s.ageLine}>
              <span className={`${s.age} shine`}>{hero.titleAge}</span>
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
