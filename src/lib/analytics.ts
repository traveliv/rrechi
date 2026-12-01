/**
 * События сайта — имена из opora/08, раздел 5.
 *
 * Счётчик ещё не выбран, и без согласия мамы мы ничего не отправляем (opora/08, раздел 1).
 * Поэтому track() пока только объявляет событие внутри страницы. Когда появятся счётчик
 * и согласие, отправку подключаем здесь, в одном месте.
 */
export type EventName =
  | 'age_click'
  | 'faq_open'
  | 'video_play'
  // Страница возраста и игры (предложение Claude — сверить с opora/08, раздел 5):
  | 'start_click'
  | 'game_click'
  | 'waitlist_submit';

export type EventParams = Record<string, string | number>;

export function track(name: EventName, params: EventParams = {}): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('rr:track', { detail: { name, params } }));
  if (process.env.NODE_ENV !== 'production') {
    console.debug('[track]', name, params);
  }
}

/** Атрибуты для ссылок, клики по которым считает <TrackClicks />. */
export function trackAttrs(name: EventName, params: EventParams = {}) {
  return {
    'data-track': name,
    'data-track-params': JSON.stringify(params),
  } as const;
}
