'use client';

import { useEffect, useState } from 'react';

/**
 * Дата первого списания: сегодня + 7 дней (бесплатная неделя, на восьмой день — списание).
 * На сервере дня мамы не знаем, поэтому в HTML — «на восьмой день», в браузере — число: «8 декабря».
 */
export function FirstCharge({ fallback }: { fallback: string }) {
  const [date, setDate] = useState<string | null>(null);

  useEffect(() => {
    const day = new Date();
    day.setDate(day.getDate() + 7);
    setDate(new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' }).format(day).replace(' ', ' '));
  }, []);

  return <span data-first-charge="">{date ?? fallback}</span>;
}
