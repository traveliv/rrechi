import Link from 'next/link';
import { BlockHeader } from '@/components/ui/BlockHeader';
import { Tab, tabColor, tabStripClass } from '@/components/ui/Tab';
import { AGE_COMMON } from '@/content/age-common';
import { gameHref } from '@/content/catalog';
import type { Game } from '@/content/games-types';
import { LINES } from '@/content/site';
import { trackAttrs } from '@/lib/analytics';
import s from './OtherGames.module.css';

/** «Другие игры для 6–12 месяцев»: остальные бесплатные игры возраста, карточка — одна ссылка с именем игры. Без времени. */
export function OtherGames({ title, games }: { title: string; games: Game[] }) {
  return (
    <section className="wrap" aria-labelledby="other-title">
      <BlockHeader id="other-title" title={title} intro={AGE_COMMON.game.otherSub} />
      <ul className={s.grid}>
        {games.map((game) => {
          const line = LINES[game.line];
          return (
            <li key={game.slug} className={s.item}>
              <Link
                className={`${s.card} ${tabStripClass}`}
                style={tabColor(line.color)}
                href={gameHref(game)}
                {...trackAttrs('game_click', { place: 'game_other', game: game.slug })}
              >
                <Tab label={line.name} />
                <span className={`d3 ${s.name}`}>{game.name}</span>
                <span className={s.lead}>{game.lead}</span>
                <span className={s.go} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="16" height="16">
                    <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
