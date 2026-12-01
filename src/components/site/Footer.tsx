import Link from 'next/link';
import { FOOTER, type NavLink } from '@/content/site';
import { trackAttrs } from '@/lib/analytics';
import { Logo } from './Logo';
import s from './Footer.module.css';

function FooterLink({ link }: { link: NavLink }) {
  const isExternal = /^(https?:|mailto:)/.test(link.href);
  if (isExternal) {
    return (
      <a className={s.link} href={link.href} {...(link.href.startsWith('http') ? { rel: 'noopener', target: '_blank' } : {})}>
        {link.label}
      </a>
    );
  }
  return (
    <Link
      className={s.link}
      href={link.href}
      {...(link.age ? trackAttrs('age_click', { place: 'footer', age: link.age }) : {})}
    >
      {link.label}
    </Link>
  );
}

/** Подвал — карта сайта; данные продавца — отдельной строкой (spec/03, раздел 12). */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="wrap">
      <div className={s.footer}>
        <Link href="/" className={s.brand} aria-label="Развитие речи — на главную">
          <Logo className={s.logo} />
        </Link>
        <nav className={s.columns} aria-label="Карта сайта">
          {FOOTER.columns.map((column) => (
            <div key={column.title}>
              <p className={s.head}>{column.title}</p>
              <ul className={s.list}>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className={s.bottom}>
          <p>{FOOTER.disclaimer}</p>
          <p>
            © {year} {FOOTER.seller}
          </p>
        </div>
      </div>
    </footer>
  );
}
