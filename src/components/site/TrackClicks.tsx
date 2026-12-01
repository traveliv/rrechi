'use client';

import { useEffect } from 'react';
import { track, type EventName, type EventParams } from '@/lib/analytics';

/** Считает клики по ссылкам с data-track (см. trackAttrs). Один слушатель на всю страницу. */
export function TrackClicks() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const el = (event.target as Element | null)?.closest?.('[data-track]');
      if (!el) return;
      let params: EventParams = {};
      try {
        params = JSON.parse(el.getAttribute('data-track-params') ?? '{}');
      } catch {
        // некорректные параметры не мешают переходу
      }
      track(el.getAttribute('data-track') as EventName, params);
    }

    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
