import Link from 'next/link';
import type { ComponentProps } from 'react';
import s from './Button.module.css';

type ButtonLinkProps = ComponentProps<typeof Link> & {
  /** dark — тёмная на светлом; light — белая на тёмной плитке. */
  tone?: 'dark' | 'light';
};

/**
 * Кнопка «Основы»: 60 / 52, Т1 600, скругление полное; на телефоне во всю ширину.
 * Под кнопкой — только подпись, второй ссылки нет (spec/03, раздел 9).
 */
export function ButtonLink({ tone = 'dark', className, ...props }: ButtonLinkProps) {
  return <Link className={[s.button, s[tone], className].filter(Boolean).join(' ')} {...props} />;
}
