import { ButtonLink } from '@/components/ui/Button';
import { AGE_COMMON, SUBSCRIPTION_OPEN } from '@/content/age-common';
import { agePathSegment } from '@/content/catalog';
import type { AgeSlug } from '@/content/site';
import { trackAttrs } from '@/lib/analytics';
import { FirstCharge } from './FirstCharge';
import { Waitlist } from './Waitlist';
import s from './StartAction.module.css';

/**
 * Действие страницы возраста: «Начать бесплатную неделю» — только здесь (opora/pravki-maketov).
 * С подписью — у первой кнопки: цена, дата первого списания и отмена.
 * Подписка для возраста не открыта — лист ожидания.
 */
export function StartAction({
  age,
  place,
  caption = false,
  tone = 'dark',
}: {
  age: AgeSlug;
  place: string;
  caption?: boolean;
  tone?: 'dark' | 'light';
}) {
  const t = AGE_COMMON.start;

  if (!SUBSCRIPTION_OPEN[age]) return <Waitlist age={age} place={place} tone={tone} />;

  return (
    <div className={s.action}>
      <ButtonLink
        tone={tone}
        className={s.button}
        href={`${t.href}?vozrast=${agePathSegment(age)}`}
        {...trackAttrs('start_click', { place, age })}
      >
        {t.label}
      </ButtonLink>
      {caption ? (
        <p className={`t2 muted ${s.caption}`}>
          {t.caption} {t.charge.before}
          <FirstCharge fallback={t.charge.fallback} />
          {t.charge.after}
        </p>
      ) : null}
    </div>
  );
}
