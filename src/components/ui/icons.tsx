import type React from 'react';
/** Значки сайта. Цвет — currentColor, размер — по месту (spec/03, «Основа»). */

type IconProps = { className?: string };

/** Стрелка ссылки, 20 × 20: «Все вопросы родителей ›». */
export function LinkArrow({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
      <path d="M7 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Шеврон шага шкалы, 24 × 24. */
export function StepArrow({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
      <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Значок ответа — стрелка «с хвостиком сверху» (↳), в лавандовом кружке. */
export function AnswerArrow({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M4.5 2.5v5a3 3 0 0 0 3 3h5M10 8l2.5 2.5L10 13"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Значок сноски «i», 16 × 16. */
export function InfoIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="6.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="7.25" y="7" width="1.5" height="4.5" rx=".75" fill="currentColor" />
      <circle cx="8" cy="4.9" r=".95" fill="currentColor" />
    </svg>
  );
}

/** Значок видео в строке игры, 20 × 20. */
export function VideoIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
      <rect x="1.75" y="3.75" width="16.5" height="12.5" rx="3.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8.5 7.4v5.2l4.3-2.6z" fill="currentColor" />
    </svg>
  );
}

/** Значок заметки в строке «Читать заметку», 20 × 20. */
export function NoteIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
      <rect x="3.75" y="2.75" width="12.5" height="14.5" rx="2.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 7h6M7 10h6M7 13h4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Значки карточки игры: рисунок 48 × 48, линия 4,2 при 20 px и 3,5 при 24 px. */
const OWN: Record<string, React.ReactNode> = {
  eye: (
    <>
      <path d="M4 24c4.5-8.5 11.5-13 20-13s15.5 4.5 20 13c-4.5 8.5-11.5 13-20 13S8.5 32.5 4 24z" />
      <circle cx="24" cy="24" r="7.5" />
    </>
  ),
  box: (
    <>
      <rect x="5.5" y="9.5" width="37" height="10" rx="4" />
      <path d="M9 19.5V35a7.5 7.5 0 0 0 7.5 7.5h15A7.5 7.5 0 0 0 39 35V19.5" />
      <path d="M19.5 28h9" />
    </>
  ),
  down: (
    <>
      <path d="M24 7.5v31" />
      <path d="M12 27l12 12 12-12" />
    </>
  ),
  right: (
    <>
      <path d="M7.5 24h31" />
      <path d="M27 12l12 12-12 12" />
    </>
  ),
  note: (
    <>
      <path d="M14 5.5h15.5L41.5 17.5V36a7.5 7.5 0 0 1-7.5 7.5H14A7.5 7.5 0 0 1 6.5 36V13A7.5 7.5 0 0 1 14 5.5z" />
      <path d="M29 5.5v8a4 4 0 0 0 4 4h8.5" />
      <path d="M15.5 27h17M15.5 34h10.5" />
    </>
  ),
  person: (
    <>
      <circle cx="24" cy="17" r="8" />
      <path d="M8 41c2-9 8.5-13.5 16-13.5S38 32 40 41" />
    </>
  ),
};

export function OwnIcon({ name, size = 24, className }: IconProps & { name: keyof typeof OWN; size?: 18 | 20 | 24 | 28 }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={size <= 20 ? 4.2 : 3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {OWN[name]}
    </svg>
  );
}
