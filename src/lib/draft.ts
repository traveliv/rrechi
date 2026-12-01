/**
 * Черновые места — текст в [квадратных скобках]: его ещё должен дать специалист или владелец.
 * Правило opora/08, раздел 1: пока в тексте страницы есть [скобки], страница закрыта от поиска.
 */
const DRAFT_MARK = /\[[^\]\n]+\]/;

/** Пути ко всем строкам со [скобками] — чтобы видеть, что осталось дописать. */
export function findDraftMarks(value: unknown, path = ''): string[] {
  if (typeof value === 'string') return DRAFT_MARK.test(value) ? [path || '(текст)'] : [];
  if (Array.isArray(value)) return value.flatMap((item, i) => findDraftMarks(item, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => findDraftMarks(v, path ? `${path}.${k}` : k));
  }
  return [];
}

export function hasDraftMarks(...values: unknown[]): boolean {
  return values.some((v) => findDraftMarks(v).length > 0);
}
