import { BlockHeader } from '@/components/ui/BlockHeader';
import { AnswerArrow } from '@/components/ui/icons';
import { Tab, tabColor, tabStripClass } from '@/components/ui/Tab';
import { home } from '@/content/home';
import { VideoPreview } from './VideoPreview';
import s from './ShowNotTell.module.css';

/**
 * «Не совет, а показ» — блок-исключение главной (opora/uroki-maketov, «Главная»):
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
                <p className="t1">{item.question}</p>
                <p className={s.answer}>
                  <span className={s.mark}>
                    <AnswerArrow />
                  </span>
                  <span className="t1 strong">{item.answer}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${s.example} ${tabStripClass}`} style={tabColor('#fff')} data-tone="dark">
          <Tab label={example.tab} />
          <VideoPreview className={s.video} title={example.game} src={example.video.src} poster={example.video.poster} />
          <div className={s.exampleText}>
            <p className={`t2 ${s.dim}`}>{example.label}</p>
            <h3 className={`d3 ${s.game}`}>{example.game}</h3>
            <p className={`t2 ${s.dim} ${s.age}`}>{example.age}</p>
            <p className={`t1 ${s.exampleLead}`}>{example.text}</p>
            <p className={`t2 ${s.dim} ${s.exampleNote}`}>{example.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
