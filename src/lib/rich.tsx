import { Fragment, type ReactNode } from 'react';
import { gluePhrases } from './typo';

/**
 * Строка содержимого → разметка: «**…**» — жирное (Т1 600), «\n» — перенос строки.
 * Только это: тексты пишут люди, HTML в них не бывает.
 */
export function rich(text: string): ReactNode {
  return text.split('\n').map((line, i) => (
    <Fragment key={i}>
      {i > 0 ? <br /> : null}
      {line.split('**').map((part, k) => (k % 2 === 1 ? <b key={k}>{part}</b> : <Fragment key={k}>{part}</Fragment>))}
    </Fragment>
  ));
}

/** Без разметки: для title, alt, aria-label. */
export function plainText(text: string) {
  return text.replace(/\*\*/g, '').replace(/\n/g, ' ');
}

/** Название в кавычках: Где мишка? → «Где мишка?». Короткое название не рвётся (жёсткое правило переносов). */
export function quoted(name: string) {
  return gluePhrases(`«${name}»`);
}
