import Image from 'next/image';
import type { ReactNode } from 'react';
import { home } from '@/content/home';
import s from './Specialist.module.css';

/**
 * Блок специалиста — один и тот же на главной и на странице возраста (opora/uroki-maketov).
 * Компьютер: фото слева; справа плитка «кто показывает» и тёмная плитка-акцент.
 * Телефон: заголовок и текст на фоне страницы → фото → факты в плитке → акцент.
 */
export function Specialist({ action }: { action?: ReactNode } = {}) {
  const { specialist } = home;

  return (
    <section className="wrap" aria-labelledby="specialist-title">
      <div className={s.grid}>
        <div className={s.photo}>
          {specialist.photo.src ? (
            <Image
              src={specialist.photo.src}
              alt={specialist.photo.alt}
              fill
              sizes="(min-width: 1200px) 650px, (min-width: 768px) 720px, 100vw"
              className={s.image}
            />
          ) : (
            <p className="t2 muted">{specialist.photo.placeholder}</p>
          )}
        </div>

        <div className={s.card}>
          <h2 id="specialist-title" className={`d2 ${s.title}`}>
            {specialist.title}
          </h2>
          <p className={`t1 ${s.text}`}>{specialist.text}</p>
          <dl className={s.facts}>
            {specialist.facts.map((fact) => (
              <div key={fact.label} className={s.fact}>
                <dt className="t2 muted">{fact.label}</dt>
                <dd className="t1">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Тёмная плитка-акцент: одна на блок, Д3 и Т1 белым. */}
        <div className={s.accent} data-tone="dark">
          <p className="d3">{specialist.accent.title}</p>
          <p className={`t1 ${s.accentText}`}>{specialist.accent.text}</p>
        </div>
      </div>
      {/* На странице возраста под блоком — кнопка (spec/16, круг 4: после специалиста, без подписи). */}
      {action ? <div className={s.action}>{action}</div> : null}
    </section>
  );
}
