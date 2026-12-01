'use client';

import Link from 'next/link';
import { useId, useState, type FormEvent } from 'react';
import { AGE_COMMON } from '@/content/age-common';
import type { AgeSlug } from '@/content/site';
import { track } from '@/lib/analytics';
import s from './Waitlist.module.css';

type State = 'idle' | 'sending' | 'done' | 'error' | 'invalid';

/**
 * Лист ожидания (opora/05, раздел 4): возраст ещё не открыт — вместо «Начать бесплатную неделю»
 * поле почты и «Сообщить, когда откроется подписка». Одно письмо, когда откроется (opora/16, раздел 14).
 * Поле почты — новый элемент, ждёт «да» владельца; включается в `SUBSCRIPTION_OPEN`.
 */
export function Waitlist({ age, place, tone = 'dark' }: { age: AgeSlug; place: string; tone?: 'dark' | 'light' }) {
  const t = AGE_COMMON.waitlist;
  const id = useId();
  const [state, setState] = useState<State>('idle');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get('email') ?? '').trim();
    if (!email.includes('@')) {
      setState('invalid');
      return;
    }
    setState('sending');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, age }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState('done');
      track('waitlist_submit', { age, place });
    } catch {
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <p className={`t1 strong ${s.done}`} role="status" data-tone={tone}>
        {t.done}
      </p>
    );
  }

  return (
    <form className={s.form} data-tone={tone} onSubmit={onSubmit} noValidate>
      <label className={`t2 ${s.label}`} htmlFor={`${id}-email`}>
        {t.label}
      </label>
      <div className={s.row}>
        <input
          id={`${id}-email`}
          className={`t1 ${s.input}`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          aria-describedby={`${id}-note`}
          aria-invalid={state === 'invalid' || undefined}
        />
        <button className={`t1 strong ${s.button}`} type="submit" disabled={state === 'sending'}>
          {t.button}
        </button>
      </div>
      <p id={`${id}-note`} className={`t2 ${s.note}`} aria-live="polite">
        {state === 'invalid' ? t.invalid : state === 'error' ? t.error : t.note}{' '}
        {t.consent.before}
        <Link href={t.consent.href} className={s.consent}>
          {t.consent.link}
        </Link>
        {t.consent.after}
      </p>
    </form>
  );
}
