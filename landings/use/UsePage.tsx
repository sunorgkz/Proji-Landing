import React from 'react';
import type { Lang } from '../board/copy';
import { SketchChat, SketchClock, SketchRead, SketchTask } from '../board/Sketches';
import { Cta } from '../ai/Shell';
import { Faq, landing, LeadForm, PicList, Sec, type L4 } from '../kit/Kit';
import { pageUrl } from '../services/data';
import { AR } from './ar';
import { EN } from './en';
import { KK } from './kk';
import { AUDIENCE, FEATURES, LINKS, type UseCopy, type UseSet, type UseSlug } from './list';
import { RU } from './ru';
import { UseViz } from './Scenes';
import './use.css';

/** Один шаблон для шести страниц «Proji для …» и шести страниц функций. Тексты — в ru/kk/en/ar.ts. */

export const USE: L4<UseSet> = { ru: RU, kk: KK, en: EN, ar: AR };

const UI: L4<{ before: string; old: string; now: string; steps: string; get: string; faq: string; aud: string; feat: string; all: string; open: string }> = {
  ru: { before: 'Что изменится', old: 'Сейчас', now: 'С Proji', steps: 'Как начать', get: 'Что вы получаете', faq: 'Вопросы и ответы', aud: 'Proji для других', feat: 'Другие функции', all: 'Все услуги и функции', open: 'Подробнее' },
  kk: { before: 'Не өзгереді', old: 'Қазір', now: 'Proji-мен', steps: 'Қалай бастау керек', get: 'Не аласыз', faq: 'Сұрақ-жауап', aud: 'Proji басқаларға', feat: 'Басқа функциялар', all: 'Барлық қызметтер мен функциялар', open: 'Толығырақ' },
  en: { before: 'What will change', old: 'Now', now: 'With Proji', steps: 'How to start', get: 'What you get', faq: 'Questions and answers', aud: 'Proji for others', feat: 'Other features', all: 'All services and features', open: 'Learn more' },
  ar: { before: 'ما الذي سيتغيّر', old: 'الآن', now: 'مع Proji', steps: 'كيف تبدأ', get: 'على ماذا تحصل', faq: 'أسئلة وأجوبة', aud: 'Proji لغيرك', feat: 'وظائف أخرى', all: 'كل الخدمات والوظائف', open: 'المزيد' },
};
const PICS = [SketchTask, SketchChat, SketchRead, SketchClock];

const Page: React.FC<{ slug: UseSlug; c: UseCopy; lang: Lang }> = ({ slug, c, lang }) => {
  const ui = UI[lang];
  const isAudience = (AUDIENCE as readonly string[]).includes(slug);
  const siblings = (isAudience ? AUDIENCE : FEATURES).filter(s => s !== slug);
  return (
    <>
      <section className="ai-hero is-split mg-hero us-hero" aria-labelledby="use-h">
        <div className="ai-aurora" aria-hidden />
        <div>
          <h1 id="use-h">{c.h} <span className="bd-grad">{c.grad}</span></h1>
          <p className="ai-lead">{c.sub}</p>
          <div className="ai-actions"><Cta slug={slug} place="hero" label={c.cta} lang={lang} /></div>
        </div>
        <figure className="mg-card"><UseViz slug={slug} /></figure>
      </section>

      <Sec id="change" h={ui.before}>
        <ul className="us-change">
          <li className="us-head" aria-hidden><span>{ui.old}</span><span>{ui.now}</span></li>
          {c.before.map(([a, b]) => (
            <li key={a}>
              <p className="kt-vs-old"><span className="bd-sr">{ui.old}: </span>{a}</p>
              <p className="kt-vs-new"><span className="bd-sr">{ui.now}: </span>{b}</p>
            </li>
          ))}
        </ul>
      </Sec>

      <Sec id="steps" h={ui.steps}>
        <ol className="kt-steps us-steps">{c.steps.map(([t, x]) => <li key={t}><h3>{t}</h3><p>{x}</p></li>)}</ol>
        <div className="ai-actions"><Cta slug={slug} place="steps" label={c.cta} lang={lang} /></div>
      </Sec>

      <Sec id="get" h={ui.get}>
        <PicList
          items={c.get}
          pics={PICS}
          more={i => <a className="us-more" href={pageUrl(LINKS[slug][i], lang, '')} aria-label={`${ui.open}: ${c.get[i][0]}`}>{ui.open}</a>}
        />
      </Sec>

      <Sec id="faq" h={ui.faq}><Faq items={c.faq.map(([q, a]) => ({ q, a }))} /></Sec>

      <Sec id="more" h={isAudience ? ui.aud : ui.feat}>
        <div className="mg-others">
          {siblings.map(s => (
            <a key={s} href={pageUrl(s, lang, '')} className="glass"><UseViz slug={s} /><span>{USE[lang][s].name}</span></a>
          ))}
        </div>
        <a className="us-more" href={pageUrl('services', lang, '')}>{ui.all}</a>
      </Sec>

      <section className="ai-end is-center ai-in">
        <h2>{c.end}</h2>
        <div className="ai-actions"><Cta slug={slug} place="final" label={c.cta} lang={lang} /></div>
      </section>
      <LeadForm slug={slug} lang={lang} detail={c.name} />
    </>
  );
};

const cache = new Map<UseSlug, React.ComponentType>();

/** Для registry.ts: один компонент на страницу. */
export function featureLanding(slug: UseSlug): React.ComponentType {
  let C = cache.get(slug);
  if (!C) {
    const copy = { ru: RU[slug], kk: KK[slug], en: EN[slug], ar: AR[slug] };
    C = landing<UseCopy>({
      slug,
      copy,
      Page: ({ c, lang }) => <Page slug={slug} c={c} lang={lang} />,
      links: c => {
        const ui = UI[(Object.keys(copy) as Lang[]).find(l => copy[l] === c)!];
        return [['#change', ui.before], ['#steps', ui.steps], ['#get', ui.get], ['#faq', ui.faq]];
      },
      ld: c => ({
        '@graph': [
          { '@type': 'WebPage', name: c.title, description: c.desc, url: pageUrl(slug, 'ru'), about: { '@type': 'SoftwareApplication', name: 'Proji', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', url: 'https://proji.org' }, isPartOf: { '@id': `${pageUrl('services', 'ru')}#list` } },
          { '@type': 'FAQPage', mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
          { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Proji', item: pageUrl('', 'ru') }, { '@type': 'ListItem', position: 2, name: 'Services', item: pageUrl('services', 'ru') }, { '@type': 'ListItem', position: 3, name: c.name, item: pageUrl(slug, 'ru') }] },
        ],
      }),
    });
    cache.set(slug, C);
  }
  return C;
}
