import Link from 'next/link';
import type { ComponentProps } from 'react';
import { LinkArrow } from './icons';
import s from './MoreLink.module.css';

/** Ссылка «Основы»: Т1 600 со стрелкой; при наведении стрелка сдвигается на 3. */
export function MoreLink({ children, className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link className={[s.link, className].filter(Boolean).join(' ')} {...props}>
      <span>{children}</span>
      <LinkArrow className={s.arrow} />
    </Link>
  );
}
