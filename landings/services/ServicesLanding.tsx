import React, { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { trackEvent } from '../../analytics';
import type { Lang } from '../board/copy';
import { End, Faq, landing, Sec } from '../kit/Kit';
import { ROLES_AR } from '../manager/copy.ar';
import { ROLES_EN } from '../manager/copy.en';
import { ROLES_KK } from '../manager/copy.kk';
import { ROLES_RU } from '../manager/copy.ru';
import type { RoleId } from '../manager/roles';
import type { UseSlug } from '../use/list';
import { UseViz } from '../use/Scenes';
import { USE } from '../use/UsePage';
import { COPY, type ServicesCopy } from './copy';
import { GROUPS, pageUrl, SITES } from './data';
import './services.css';

/** /services — все услуги и функции Proji: карточка, видимый адрес и кнопка «Копировать ссылку». */

const SLUG = 'services';
const ROLES = { ru: ROLES_RU, kk: ROLES_KK, en: ROLES_EN, ar: ROLES_AR };

const cardOf = (slug: string, lang: Lang): readonly [string, string] => {
  const own = COPY[lang].cards[slug];
  if (own) return own;
  if (slug.startsWith('manager-')) {
    const r = ROLES[lang][slug.slice(8) as RoleId];
    return [r.name, r.sub];
  }
  const u = USE[lang][slug as UseSlug];
  return [u.name, u.sub];
};

/* старые браузеры и страницы без https не дают буфер обмена: тогда выделяем текст адреса, чтобы его скопировали вручную */
const copyText = async (text: string, el: HTMLElement | null) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    if (el) getSelection()?.selectAllChildren(el);
    return document.execCommand('copy');
  }
};

const Card: React.FC<{ id: string; card: readonly [string, string]; url: string; href: string; c: ServicesCopy; lang: Lang; children?: React.ReactNode }> = ({ id, card: [name, desc], url, href, c, lang, children }) => {
  const [done, setDone] = useState(false);
  const addr = React.useRef<HTMLSpanElement>(null);
  const onCopy = async () => {
    if (!(await copyText(url, addr.current))) return;
    setDone(true);
    setTimeout(() => setDone(false), 2000);
    trackEvent('service_link_copy', { landing: SLUG, service: id, lang });
  };
  return (
    <li className="sv-card">
      {children}
      <h3>{name}</h3>
      <p>{desc}</p>
      <span className="sv-url" dir="ltr" ref={addr}>{url}</span>
      <div className="sv-act">
        <a href={href} aria-label={`${c.open}: ${name}`} onClick={() => trackEvent('service_open', { landing: SLUG, service: id, lang })}>{c.open}<ArrowRight size={16} aria-hidden /></a>
        <button type="button" onClick={onCopy} aria-label={`${c.copy}: ${name}`}>
          {done ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}<span aria-live="polite">{done ? c.copied : c.copy}</span>
        </button>
      </div>
    </li>
  );
};

const Page: React.FC<{ c: ServicesCopy; lang: Lang }> = ({ c, lang }) => (
  <>
    <section className="ai-hero sv-hero" aria-labelledby="sv-h">
      <div className="ai-aurora" aria-hidden />
      <h1 id="sv-h">{c.h} <span className="bd-grad">{c.grad}</span></h1>
      <p className="ai-lead">{c.sub}</p>
      <div className="ai-actions"><a className="bd-btn" href="#who">{c.cta}</a></div>
      <nav className="sv-jump" aria-label={c.jump}>
        {GROUPS.map(g => <a key={g.id} href={`#${g.id}`}>{c.groups[g.id][0]}</a>)}
        <a href="#sites">{c.sitesH}</a>
      </nav>
    </section>

    {GROUPS.map(g => (
      <Sec key={g.id} id={g.id} h={c.groups[g.id][0]} lead={c.groups[g.id][1]}>
        <ul className="sv-grid">
          {g.items.map(slug => (
            <Card key={slug} id={slug} card={cardOf(slug, lang)} url={pageUrl(slug, lang)} href={pageUrl(slug, lang, '')} c={c} lang={lang}>
              {g.id === 'who' && <UseViz slug={slug as UseSlug} />}
            </Card>
          ))}
        </ul>
      </Sec>
    ))}

    <Sec id="sites" h={c.sitesH} lead={c.sitesX}>
      <ul className="sv-grid">
        {SITES.map(s => <Card key={s} id={s} card={c.sites[s]} url={`https://${s}/`} href={`https://${s}/`} c={c} lang={lang} />)}
      </ul>
    </Sec>

    <Sec id="faq" h={c.faqH}><Faq items={c.faq.map(([q, a]) => ({ q, a }))} /></Sec>
    <End slug={SLUG} lang={lang} h={c.end} />
  </>
);

const langOf = (c: ServicesCopy) => (Object.keys(COPY) as Lang[]).find(l => COPY[l] === c)!;

const ld = (c: ServicesCopy) => {
  const items = GROUPS.flatMap(g => g.items.map(slug => ({ name: cardOf(slug, langOf(c))[0], url: pageUrl(slug, 'ru') })));
  return {
    '@graph': [
      { '@type': 'Organization', '@id': 'https://sunnet.kz/#org', name: 'SUNNET', url: 'https://sunnet.kz/', sameAs: SITES.map(s => `https://${s}/`) },
      { '@type': 'CollectionPage', name: c.title, description: c.desc, url: pageUrl(SLUG, 'ru'), publisher: { '@id': 'https://sunnet.kz/#org' }, mainEntity: { '@id': `${pageUrl(SLUG, 'ru')}#list` } },
      { '@type': 'ItemList', '@id': `${pageUrl(SLUG, 'ru')}#list`, name: c.title, numberOfItems: items.length, itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })) },
      { '@type': 'FAQPage', mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };
};

export default landing({ slug: SLUG, copy: COPY, Page, ld, links: c => [['#who', c.groups.who[0]], ['#work', c.groups.work[0]], ['#agents', c.groups.agents[0]], ['#start', c.groups.start[0]]] });
