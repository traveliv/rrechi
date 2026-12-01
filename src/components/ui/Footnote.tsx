import type { ReactNode } from 'react';
import { InfoIcon } from './icons';
import s from './Footnote.module.css';

/** Сноска: Т2 серым со значком «i», под плиткой через 16 / 12. Не больше одной на блок. */
export function Footnote({ children }: { children: ReactNode }) {
  return (
    <p className={`t2 muted ${s.note}`}>
      <InfoIcon className={s.icon} />
      <span>{children}</span>
    </p>
  );
}
