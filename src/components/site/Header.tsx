'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { MINE, NAV, SIGN_IN, type NavLink } from '@/content/site';
import { trackAttrs } from '@/lib/analytics';
import { Logo } from './Logo';
import s from './Header.module.css';

function linkTracking(link: NavLink) {
  return link.age ? trackAttrs('age_click', { place: 'header', age: link.age }) : {};
}

/**
 * Шапка: три пункта и вход (opora/05, раздел 2). У залогиненной мамы вместо «Войти» — «Моё».
 * Компьютер — пункты с выпадающими списками; телефон и планшет — «Войти» и кнопка меню.
 * Все ссылки меню лежат в HTML сразу (для поиска), закрытые списки просто скрыты.
 */
export function Header({ signedIn = false }: { signedIn?: boolean }) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const account = signedIn ? MINE : SIGN_IN;
  // Где мы: пункт шапки подсвечен на своих страницах и глубже (страница игры — внутри «Игр по возрасту»).
  const isHere = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const activeItem = NAV.find((item) => item.groups.flat().some((link) => isHere(link.href)))?.id;

  // Переход на другую страницу закрывает меню.
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // Нажатие мимо шапки и Escape закрывают меню; фокус возвращается на кнопку.
  useEffect(() => {
    if (!openMenu && !mobileOpen) return;

    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      const trigger = openMenu
        ? headerRef.current?.querySelector<HTMLButtonElement>(`[aria-controls="menu-${openMenu}"]`)
        : headerRef.current?.querySelector<HTMLButtonElement>('[aria-controls="menu-mobile"]');
      setOpenMenu(null);
      setMobileOpen(false);
      trigger?.focus();
    }

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openMenu, mobileOpen]);

  const close = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <div className={s.bar}>
      <header ref={headerRef} className={s.header}>
        <Link href="/" className={s.logoLink} aria-label="Развитие речи — на главную">
          <Logo className={s.logo} />
        </Link>

        <nav className={s.nav} aria-label="Основное меню">
          <ul className={s.menu}>
            {NAV.map((item, index) => {
              const isOpen = openMenu === item.id;
              return (
                <li key={item.id} className={s.menuItem}>
                  <button
                    type="button"
                    className={s.navButton}
                    data-active={activeItem === item.id || undefined}
                    aria-expanded={isOpen}
                    aria-controls={`menu-${item.id}`}
                    onClick={() => setOpenMenu(isOpen ? null : item.id)}
                  >
                    {item.label}
                    <i className={s.chevron} aria-hidden="true" />
                  </button>
                  <div
                    id={`menu-${item.id}`}
                    className={`${s.panel} ${index === NAV.length - 1 ? s.panelEnd : ''}`}
                    hidden={!isOpen}
                  >
                    {item.groups.map((group, g) => (
                      <ul key={g} className={s.group}>
                        {group.map((link) => (
                          <li key={link.href}>
                            <Link
                              className={s.panelLink}
                              href={link.href}
                              aria-current={isHere(link.href) ? 'page' : undefined}
                              onClick={close}
                              {...linkTracking(link)}
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>

          <span className={s.divider} aria-hidden="true" />
          <Link className={s.navButton} href={account.href}>
            {account.label}
          </Link>

          <button
            type="button"
            className={s.burger}
            aria-label="Меню"
            aria-expanded={mobileOpen}
            aria-controls="menu-mobile"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className={s.burgerLines} />
          </button>
        </nav>

        <div id="menu-mobile" className={s.mobilePanel} hidden={!mobileOpen}>
          {NAV.map((item) => (
            <div key={item.id} className={s.mobileGroup}>
              <p className={s.mobileTitle}>{item.label}</p>
              {item.groups.map((group, g) => (
                <ul key={g} className={s.group}>
                  {group.map((link) => (
                    <li key={link.href}>
                      <Link
                        className={s.mobileLink}
                        href={link.href}
                        aria-current={isHere(link.href) ? 'page' : undefined}
                        onClick={close}
                        {...linkTracking(link)}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
        </div>
      </header>
    </div>
  );
}
