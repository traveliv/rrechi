import Link from 'next/link';
import s from './Crumbs.module.css';

/** Крошки над карточкой: «Главная / Игры для 6–12 месяцев / Где мишка?». На телефоне последней нет — она в заголовке. */
export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className={`t2 ${s.crumbs}`} aria-label="Где вы на сайте">
      <ol className={s.list}>
        {items.map((item, i) => (
          <li key={item.label} className={item.href ? s.item : `${s.item} ${s.current}`}>
            {i > 0 ? (
              <span className={s.sep} aria-hidden="true">
                /
              </span>
            ) : null}
            {item.href ? (
              <Link className={s.link} href={item.href}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
