import Link from 'next/link';
import { BlockHeader } from '@/components/ui/BlockHeader';
import { MoreLink } from '@/components/ui/MoreLink';
import { home } from '@/content/home';
import { age, type AgeSlug } from '@/content/site';
import { FaqAccordion } from './FaqAccordion';
import s from './Faq.module.css';

export type FaqData = {
  title: string;
  /** Подпись «Отвечает [Имя Фамилия], специалист…» с именем-ссылкой. */
  answeredBy?: boolean;
  items: { question: string; answer: string; phrase?: string; age?: AgeSlug }[];
  /** Ссылка «Все вопросы родителей» под блоком. */
  all?: boolean;
};

const HOME_FAQ: FaqData = { title: home.faq.title, answeredBy: true, items: home.faq.items, all: true };

/** Компонент «Вопросы»: на главной — «Что чаще всего спрашивают родители», на странице возраста — свои вопросы. */
export function Faq({ data = HOME_FAQ, place = 'home_faq', id = 'faq-title' }: { data?: FaqData; place?: string; id?: string }) {
  const { answeredBy, all } = home.faq;
  const items = data.items.map((item) => {
    const a = item.age ? age(item.age) : null;
    return {
      question: item.question,
      answer: item.answer,
      phrase: item.phrase,
      link: a ? { label: a.games, href: a.href, age: a.slug } : undefined,
    };
  });

  return (
    <section className="wrap" aria-labelledby={id}>
      <BlockHeader
        id={id}
        title={data.title}
        intro={
          data.answeredBy ? (
            <>
              {answeredBy.before}
              {/* Имя в подписи «Отвечает…» — ссылка на страницу специалиста (opora/08, раздел 2). */}
              <Link className={s.person} href={answeredBy.href}>
                {answeredBy.name}
              </Link>
              {answeredBy.after}
            </>
          ) : undefined
        }
      />
      <FaqAccordion items={items} place={place} />
      {data.all ? (
        <MoreLink className={s.all} href={all.href}>
          {all.label}
        </MoreLink>
      ) : null}
    </section>
  );
}
