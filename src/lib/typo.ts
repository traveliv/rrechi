/**
 * Типографика текстов из папки content.
 *
 * В текстах «~» — неразрывный пробел: «по~плану», «снять~платок».
 * Ручных переносов не ставим (spec/03, раздел 7): висячее слово держим неразрывным пробелом.
 * Тире само прилипает к слову перед ним, чтобы строка не начиналась с «—».
 */
const NBSP = ' ';

/** Ключи, значения которых не текст: адреса, идентификаторы, имена линий. */
const RAW_KEYS = /^(href|src|id|slug|line|place|range)$/;

export function typo(text: string): string {
  return text.replace(/~/g, NBSP).replace(/ —/g, `${NBSP}—`);
}

/** Применяет typo() ко всем текстам объекта. Типы не меняет. */
export function typoDeep<T>(value: T, key = ''): T {
  if (typeof value === 'string') {
    return (RAW_KEYS.test(key) ? value : typo(value)) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => typoDeep(item, key)) as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = typoDeep(v, k);
    return out as T;
  }
  return value;
}
