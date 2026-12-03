/**
 * Типографика текстов из папки content.
 *
 * Неразрывные пробелы ставит правило, одно на весь сайт, — руками их в текстах не расставляем
 * (владелец, 2 декабря: «переносы снова хромают»). Ручные склейки подгонялись под одну ширину доски
 * и на другой ширине экрана рвали строки в случайных местах.
 *
 * Правило — строка не кончается на:
 *   1) короткое слово: предлог, союз или частица до двух букв («в», «и», «не»)
 *      и трёхбуквенный предлог («для», «при», «под», «над», «без», «про»);
 *   2) число, за которым идёт слово или знак («7 месяцев», «2 года», «690 ₽»);
 * и не начинается с:
 *   3) тире;
 *   4) частицы «ли», «же», «бы».
 * Ещё два случая:
 *   5) два слова в кавычках не рвутся: «что делает?»;
 *   6) последнее слово не остаётся одно на строке, какой бы длины оно ни было (жёсткое правило, 3 декабря);
 *   7) слово до двух букв в начале предложения держится за следующее: «…вдвоём. Мы не обещаем»;
 *   8) фраза в кавычках до четырёх слов и 20 знаков не рвётся: «Где у мишки нос?».
 *   9) ЖЁСТКОЕ ПРАВИЛО (владелец, 3 декабря): новое предложение не начинается в конце строки —
 *      каждое следующее предложение с новой строки, во всех текстах всех страниц.
 *      Фразу в кавычках («Где мишка? Вот мишка!») не делим. Перенос — «\n», его показывает
 *      `white-space: pre-line` у body (globals.css).
 * Всё остальное переносит браузер: `text-wrap: pretty` у текста и `balance` у заголовков (globals.css).
 *
 * «~» остаётся для редких случаев, которых правило не знает: «Имя~Фамилия».
 */
const NBSP = ' ';

/** Ключи, значения которых не текст: адреса, идентификаторы, имена линий. */
const RAW_KEYS = /^(href|src|id|slug|line|place|range)$/;

const LETTERS = 'А-Яа-яЁёA-Za-z';
/** Предлоги, союзы и частицы до двух букв. Местоимения («мы», «вы», «он») сюда не входят: с ними цепочки выходили слишком длинными. */
const SHORT_WORD = /^(в|во|к|ко|с|со|у|о|об|от|до|из|за|на|по|и|а|но|да|не|ни|то|ну|уж)$/i;
const PREPOSITION_3 = /^(для|при|под|над|без|про)$/i;
const PARTICLE = /^(ли|же|бы)(?=$|[.,;:!?»)…])/i;
const DASH = /^[—–]/;
const OPENING = /^[«„"(]+/;

/** Нужен ли неразрывный пробел между соседними словами. */
function glue(prev: string, next: string, before = ''): boolean {
  if (!prev || !next) return false;
  // слово до двух букв в начале предложения
  if (/[.!?…]["»]?$/.test(before) && new RegExp(`^[${LETTERS}]{1,2}$`).test(prev)) return true;
  if (DASH.test(next) || PARTICLE.test(next)) return true;
  // Слово перед пробелом — без открывающих кавычек и скобок, после последней ручной склейки.
  const word = (prev.split(NBSP).pop() ?? '').replace(OPENING, '');
  if (PARTICLE.test(word)) return false;
  if (SHORT_WORD.test(word) || PREPOSITION_3.test(word)) return true;
  if (/\d$/.test(word) && new RegExp(`^[${LETTERS}₽%]`).test(next)) return true;
  // два слова в кавычках
  if (/^[«„]/.test(prev) && !/»/.test(prev) && /»[.,;:!?…]*$/.test(next)) return true;
  return false;
}

/** Последнее слово держится за предыдущее — если в тексте хотя бы три слова (жёсткое правило: одно слово строкой не висит). */
function shortTail(words: string[], i: number): boolean {
  if (i !== words.length - 1 || words.length < 3) return false;
  const tail = words[i].replace(new RegExp(`[^${LETTERS}]`, 'g'), '');
  return tail.length > 0 && !words[i].includes(NBSP);
}

/** Короткая фраза в кавычках (до четырёх слов и 20 знаков) — одна строка. Длинную держать нельзя: в узкой колонке она рвёт край. */
export function gluePhrases(text: string): string {
  return text.replace(/«[^«»]{1,20}»/g, (m) => (m.split(/[ \u00a0]/).length <= 4 ? m.replace(/ /g, NBSP) : m));
}

/** Пробел между предложениями → перенос строки. Внутри кавычек «…» не трогаем. */
function sentenceBreaks(text: string): string {
  let depth = 0;
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '«') depth++;
    else if (ch === '»') depth = Math.max(0, depth - 1);
    const endsSentence = /[.!?…]["»)]?$/.test(text.slice(Math.max(0, i - 2), i));
    if (ch === ' ' && depth === 0 && endsSentence && /^[А-ЯЁA-Z0-9«]/.test(text[i + 1] ?? '')) {
      out += '\n';
      continue;
    }
    out += ch;
  }
  return out;
}

/**
 * Последнее слово — за предыдущим, когда текст собирается из частей в разметке
 * («Понадобится: <b>любимая игрушка</b>»): typo() видит только часть и двух слов ему мало.
 */
export function glueTail(text: string): string {
  return text.replace(/ (\S+)$/, `${NBSP}$1`);
}

export function typo(text: string): string {
  const words = gluePhrases(text.replace(/~/g, NBSP)).split(' ');
  let out = words[0] ?? '';
  for (let i = 1; i < words.length; i++) {
    out += (glue(words[i - 1], words[i], words[i - 2] ?? '') || shortTail(words, i) ? NBSP : ' ') + words[i];
  }
  return sentenceBreaks(out);
}

/**
 * Применяет typo() ко всем текстам объекта. Типы не меняет.
 * Описания для поиска (`meta`) остаются с обычными пробелами.
 */
export function typoDeep<T>(value: T, key = '', plain = false): T {
  const isPlain = plain || key === 'meta';
  if (typeof value === 'string') {
    if (RAW_KEYS.test(key)) return value;
    return (isPlain ? value.replace(/~/g, ' ') : typo(value)) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => typoDeep(item, key, isPlain)) as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = typoDeep(v, k, isPlain);
    return out as T;
  }
  return value;
}
