'use client';

import { useState } from 'react';
import { track } from '@/lib/analytics';
import s from './VideoPreview.module.css';

type Props = {
  /** Название игры — для подписи кнопки и события video_play. */
  title: string;
  /** Адрес видео. Пока игры не сняты — пусто: кадр без воспроизведения. */
  src?: string;
  poster?: string;
  className?: string;
  /** Где стоит видео — для события video_play. */
  place?: string;
};

/**
 * Кадр видео 16 : 9 в тёмной плитке, кнопка воспроизведения по центру.
 * Видео — для мамы: малышу экран не нужен (opora/04, формулы).
 */
export function VideoPreview({ title, src, poster, className, place = 'home_example' }: Props) {
  const [playing, setPlaying] = useState(false);
  const frame = [s.frame, className].filter(Boolean).join(' ');

  if (src && playing) {
    return (
      <div className={frame}>
        {/* Субтитров пока нет — вернёмся, когда игры будут сняты (opora/00, очередь решений, п. 5). */}
        <video className={s.media} src={src} poster={poster || undefined} controls autoPlay playsInline />
      </div>
    );
  }

  return (
    <div className={frame}>
      {poster ? <img className={s.media} src={poster} alt="" /> : null}
      <span className={s.shade} />
      {src ? (
        <button
          type="button"
          className={s.play}
          aria-label={`Смотреть видео: ${title}`}
          onClick={() => {
            setPlaying(true);
            track('video_play', { game: title, place });
          }}
        />
      ) : (
        <span className={s.play} aria-hidden="true" />
      )}
    </div>
  );
}
