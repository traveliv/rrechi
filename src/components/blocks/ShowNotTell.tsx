import { BlockHeader } from '@/components/ui/BlockHeader';
import { AnswerArrow } from '@/components/ui/icons';
import { MoreLink } from '@/components/ui/MoreLink';
import { Tab, tabColor, tabStripClass } from '@/components/ui/Tab';
import { home } from '@/content/home';
import { age } from '@/content/site';
import { trackAttrs } from '@/lib/analytics';
import { VideoPreview } from './VideoPreview';
import s from './ShowNotTell.module.css';

/**
 * «Не советуем, а показываем» — блок-исключение главной (opora/uroki-maketov, «Главная»):
 * общий совет из статей → вопросы, которые остаются, → тёмная плитка с примером игры.
 */
export function ShowNotTell() {
  const { show } = home;
  const { example } = show;

  return (
    <section className="wrap" aria-labelledby="show-title">
      <BlockHeader id="show-title" title={show.title} />

      <div className={s.grid}>
        <figure className={s.articles}>
          <figcaption className="t2 muted">{show.articles.label}</figcaption>
          <blockquote className={s.quote}>
            <p>{show.articles.quote}</p>
          </blockquote>
        </figure>

        <div className={s.questions}>
          <p className="t2 muted">{show.questionsLabel}</p>
          <ul className={s.questionGrid}>
            {show.questions.map((item) => (
              <li key={item.question} className={s.question}>
                {/* Вопрос — подписью, ответ — текстом со значком-стрелкой «с хвостиком сверху».
                    Между ними 16 / 24, иначе на телефоне вопрос и ответ сливаются (владелец, 3 декабря). */}
                <p className="t2 muted">{item.question}</p>
                <p className={s.answer}>
                  <span className={s.mark}>
                    <AnswerArrow />
                  </span>
                  <span className="t1">{item.answer}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Закладка тёмно-серая, текст белый (владелец, 3 декабря: «не белым, а другим цветом» → вариант Б). */}
        <div className={`${s.example} ${tabStripClass}`} style={tabColor('var(--c-dark-hover)')} data-tone="dark">
          {/* Возраст — в закладке через точку по середине строки (владелец, 3 декабря). */}
          <Tab label={`${example.tab}\u00a0· ${example.age}`} light />
          <VideoPreview className={s.video} title={example.game} src={example.video.src} poster={example.video.poster} />
          <div className={s.exampleText}>
            {/* Под видео две строки: название и подзаголовок. */}
            <h3 className="d3">{example.game}</h3>
            <p className={`t1 ${s.exampleLead}`}>{example.text}</p>
            <MoreLink
              href={age(example.ageSlug).href}
              className={s.exampleLink}
              {...trackAttrs('age_click', { place: 'home_example', age: example.ageSlug })}
            >
              {age(example.ageSlug).games}
            </MoreLink>
          </div>
        </div>
      </div>
    </section>
  );
}
