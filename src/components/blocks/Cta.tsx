import type { ReactNode } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { home } from '@/content/home';
import s from './Cta.module.css';

/**
 * Призыв (spec/03, раздел 10): последний блок, единственная тёмная плитка-призыв на странице.
 * Компьютер: мысль слева, действие справа; телефон: друг под другом, кнопка во всю ширину.
 */
export function Cta({ title, text, action }: { title?: string; text?: string; action?: ReactNode } = {}) {
  const { cta } = home;

  return (
    <section className="wrap" aria-labelledby="cta-title">
      <div className={s.tile} data-tone="dark">
        <div>
          <h2 id="cta-title" className="d2">
            {title ?? cta.title}
          </h2>
          <p className={`t1 ${s.text}`}>{text ?? cta.text}</p>
        </div>
        {action ?? (
          <ButtonLink tone="light" href={cta.button.href}>
            {cta.button.label}
          </ButtonLink>
        )}
      </div>
    </section>
  );
}
