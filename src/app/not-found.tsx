import { MoreLink } from '@/components/ui/MoreLink';

export const metadata = { title: 'Такой страницы нет' };

export default function NotFound() {
  return (
    <section className="wrap" style={{ paddingTop: 'var(--hero-pad)' }}>
      <h1 className="d2">Такой страницы нет</h1>
      <p className="t1 muted" style={{ marginTop: 'var(--sp-3)', maxWidth: 720 }}>
        Возможно, адрес изменился. На главной — игры по&nbsp;возрасту малыша.
      </p>
      <MoreLink href="/" style={{ marginTop: 'var(--sp-4)' }}>
        На главную
      </MoreLink>
    </section>
  );
}
