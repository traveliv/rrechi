import Link from 'next/link';
import { StepArrow } from '@/components/ui/icons';
import { AGES, type AgeSlug } from '@/content/site';
import { trackAttrs } from '@/lib/analytics';
import s from './AgeLinks.module.css';

/**
 * Переходы на страницы возраста — белыми пилюлями со стрелкой (владелец, 3 декабря:
 * «переходы на страницу возраста изо всех точек»; «добавим все страницы возраста, а не только 6–12»).
 * Главная — все четыре возраста под примером игры; страница возраста — остальные три в конце страницы.
 */
export function AgeLinks({ label, place, exclude }: { label: string; place: string; exclude?: AgeSlug }) {
  const ages = AGES.filter((a) => a.slug !== exclude);
  return (
    <nav className={s.box} aria-label={label}>
      <p className="t2 muted group-label">{label}</p>
      <ul className={s.list}>
        {ages.map((a) => (
          <li key={a.slug}>
            <Link href={a.href} className={s.pill} {...trackAttrs('age_click', { place, age: a.slug })}>
              <span>{a.label}</span>
              <StepArrow className={s.arrow} />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
