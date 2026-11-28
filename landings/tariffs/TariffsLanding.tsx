import React, { useState } from 'react';
import { trackEvent } from '../../analytics';
import type { Lang } from '../board/copy';
import { AiShell, REGISTER_URL } from '../ai/Shell';
import { SketchPaid } from '../ai/Sketches';
import { Faq, LeadForm, Sec } from '../kit/Kit';
import '../manager/manager.css';
import '../kit/kit.css';
import './tariffs.css';

/**
 * /tariffs — тарифы Proji. Цены, лимиты и пояснения взяты со страницы тарифов самого сервиса (proji.org/tariffs),
 * своих цифр здесь нет. Названия тарифов — в NAME ниже: их можно менять в одном месте.
 * Кнопки: «Начать» ведёт на регистрацию, платные тарифы — на страницу тарифов сервиса (после входа там выбор и оплата),
 * Enterprise — на форму заявки внизу страницы.
 * Тексты на русском и английском (EN ниже — перевод RU, цены и условия те же); для kk и ar — русский текст с пометкой.
 */

const ONLY_RU: Record<Lang, string> = {
  ru: '',
  kk: 'Беттің қазақ тіліндегі нұсқасы дайындалуда.',
  en: '',
  ar: 'النسخة العربية من هذه الصفحة قيد الإعداد.',
};

/**
 * Покупка: страница оплаты самого сервиса, как после кнопки на proji.org/tariffs. Тариф и срок передаём в адресе;
 * если человек не вошёл, сервис сначала предложит войти и потом вернёт его на оплату.
 * Идентификаторы тарифов — как в сервисе (не менять при переименовании): basic — Старт, pro — Стандарт, enterprise — Премиум.
 */
const PAY_URL = 'https://proji.org/payment';
const API_PLAN: Partial<Record<PlanId, string>> = { start: 'basic', business: 'pro', company: 'enterprise' };

export const NAME = { free: 'Бесплатный', start: 'Старт', business: 'Стандарт', company: 'Премиум', enterprise: 'Enterprise' };
type PlanId = keyof typeof NAME;
const IDS: PlanId[] = ['free', 'start', 'business', 'company', 'enterprise'];
const REC: PlanId = 'business';

const nb = (s: string) => s.replace(/ /g, ' ');
export const MONEY = {
  kzt: { free: '0 ₸', m: ['9 900 ₸', '49 900 ₸', '99 900 ₸'], y: ['99 000 ₸', '499 000 ₸', '999 000 ₸'], save: ['19 800 ₸', '99 800 ₸', '199 800 ₸'], ent: '200 000 ₸', ai: '9 900 ₸' },
  usd: { free: '$0', m: ['$24', '$119', '$239'], y: ['$240', '$1 190', '$2 390'], save: ['$48', '$238', '$478'], ent: '$479', ai: '$24' },
};

const DESC: Record<PlanId, string> = {
  free: 'Познакомиться с Proji небольшой командой',
  start: 'Для небольшой команды и первых клиентов',
  business: 'Растущая компания, AI-агенты и API',
  company: 'Коллектив от 100 человек, персональный менеджер',
  enterprise: 'Лимиты и функции под задачи крупного бизнеса',
};
const CTA: Record<PlanId, string> = { free: 'Начать', start: 'Выбрать', business: 'Попробовать 14 дней', company: 'Подключить', enterprise: 'Связаться' };
/* сюда можно вписать тариф, чтобы скрыть его кнопку покупки (так был скрыт «Старт» до 28.11.2026) */
const HIDE_BUY: PlanId[] = [];

const hrefFor = (id: PlanId, yearly: boolean): string => {
  if (id === 'free') return REGISTER_URL;
  if (id === 'enterprise') return '#enterprise';
  return `${PAY_URL}?plan=${API_PLAN[id]}&billing=${yearly ? 'yearly' : 'monthly'}`;
};

/* лимиты по тарифам: Бесплатный, Старт, Стандарт, Премиум; Enterprise — по договорённости */
const ROWS: [string, string, string, string, string, string][] = [
  ['Пользователи', 'сотрудники, подрядчики, клиенты', '5', '15', '70', '150'],
  ['Рабочие пространства', 'направления бизнеса: маркетинг, продажи, производство и другие', '3', '5', '15', '30'],
  ['Свои рабочие пространства', 'AI создаёт по описанию — например, «Логистика» или «Тендеры»', '—', '2', '5', '10'],
  ['Проекты', 'учёт клиентов, клиентский или внутренний проект — любой формат работы', '10', '20', '100', '200'],
  ['Карточки', 'задачи, лиды, заявки и другие записи', '1 000', '3 000', '15 000', '30 000'],
  ['Документы', 'регламенты, инструкции, договоры', '50', '200', '1 000', '2 000'],
  ['AI-модели', 'лёгкая отвечает быстро, тяжёлая — глубокий анализ и отчёты', 'лёгкая', 'средняя', '+ тяжёлая', '+ приоритетная очередь, свой ключ LLM'],
  ['AI-кредиты в месяц', 'AI-запросы: вопрос, сводка, разбор документа', '300', '3 000', '15 000', '30 000'],
  ['AI-агенты и сценарии', 'AI-сотрудники вроде маркетолога или контент-мейкера, доступны с тарифа «Стандарт»', '—', '—', '5', '10'],
  ['API и вебхуки', 'связь Proji с вашими программами и сайтом', '—', '—', '✓', '✓'],
  ['Личный AI', 'персональные сводки и ассистент для отдельных сотрудников', '—', 'по подписке', '3 места', '10 мест'],
  ['Поддержка', 'помощь по работе с Proji', 'база знаний', 'чат', 'ответ в приоритете', 'персональный менеджер'],
];

const PERSONAL: [string, string][] = [
  ['Персональная сводка дня', 'Каждое утро: ваши задачи, сроки, что изменилось за вчера и что требует внимания'],
  ['Недельный отчёт', 'Итоги по вашим проектам и клиентам за неделю — готово для руководителя'],
  ['Личный ассистент', 'Отвечает с учётом вашей роли и данных: «что по клиенту Х?», «подготовь план на завтра»'],
  ['Сигналы о рисках', 'Напоминает о горящих сроках, забытых лидах и задачах без движения'],
  ['+300 AI-запросов', 'Личный запас сверх общего баланса организации'],
];

const FAQ = [
  { q: 'Что такое карточка', a: 'Любая единица работы в Proji: задача, лид, заявка клиента, договорённость из переписки, заметка по проекту. Все виды входят в один общий лимит.' },
  { q: 'Кто входит в пользователей', a: 'Все, кого вы подключили: сотрудники, подрядчики, клиенты. Права назначаете сами. С полным доступом человек создаёт проекты и документы, с базовым — видит то, куда приглашён, и выполняет свои задачи. Личный AI — отдельная подписка поверх любого уровня.' },
  { q: 'Как считаются AI-запросы', a: 'Короткий вопрос или разбор сообщения списывает 1 кредит. Анализ документов, отчёт или работа агента — несколько, в зависимости от объёма. Баланс общий на организацию, остаток переходит на следующий месяц, пополнить можно на любом платном тарифе.' },
  { q: 'Интеграции', a: 'Доступны начиная с тарифа «Старт». Стоимость подключения 1С, CRM, мессенджеров и других систем зависит от объёма работ и рассчитывается под вашу компанию.' },
];

/* английская версия: перевод русских текстов выше строка в строку; цены и лимиты общие */
const NAME_EN: Record<PlanId, string> = { free: 'Free', start: 'Start', business: 'Standard', company: 'Premium', enterprise: 'Enterprise' };
const DESC_EN: Record<PlanId, string> = {
  free: 'Get to know Proji with a small team',
  start: 'For a small team and first clients',
  business: 'A growing company, AI agents and API',
  company: 'A team of 100 or more, a personal manager',
  enterprise: 'Limits and features tailored to a large business',
};
const CTA_EN: Record<PlanId, string> = { free: 'Get started', start: 'Choose', business: 'Try 14 days', company: 'Subscribe', enterprise: 'Contact us' };
const ROWS_EN: typeof ROWS = [
  ['Users', 'employees, contractors, clients', '5', '15', '70', '150'],
  ['Workspaces', 'business areas: marketing, sales, production and others', '3', '5', '15', '30'],
  ['Custom workspaces', 'AI builds them from a description, for example “Logistics” or “Tenders”', '—', '2', '5', '10'],
  ['Projects', 'client records, a client or internal project: any format of work', '10', '20', '100', '200'],
  ['Cards', 'tasks, leads, requests and other records', '1 000', '3 000', '15 000', '30 000'],
  ['Documents', 'policies, instructions, contracts', '50', '200', '1 000', '2 000'],
  ['AI models', 'the light one answers fast, the heavy one does deep analysis and reports', 'light', 'medium', '+ heavy', '+ priority queue, your own LLM key'],
  ['AI credits per month', 'AI requests: a question, a summary, a document review', '300', '3 000', '15 000', '30 000'],
  ['AI agents and scenarios', 'AI employees such as a marketer or a content maker, available from the Standard plan', '—', '—', '5', '10'],
  ['API and webhooks', 'connect Proji to your software and website', '—', '—', '✓', '✓'],
  ['Personal AI', 'personal summaries and an assistant for individual employees', '—', 'by subscription', '3 seats', '10 seats'],
  ['Support', 'help with using Proji', 'knowledge base', 'chat', 'priority response', 'personal manager'],
];
const PERSONAL_EN: typeof PERSONAL = [
  ['Personal daily summary', 'Every morning: your tasks, deadlines, what changed yesterday and what needs attention'],
  ['Weekly report', 'Results for your projects and clients over the week, ready for your manager'],
  ['Personal assistant', 'Answers with your role and data in mind: “what about client X?”, “prepare a plan for tomorrow”'],
  ['Risk alerts', 'Reminds you about urgent deadlines, forgotten leads and tasks that are not moving'],
  ['+300 AI requests', 'A personal reserve on top of the organization’s shared balance'],
];
const FAQ_EN: typeof FAQ = [
  { q: 'What is a card', a: 'Any unit of work in Proji: a task, a lead, a client request, an agreement from a chat, a project note. All kinds count toward one shared limit.' },
  { q: 'Who counts as a user', a: 'Everyone you have added: employees, contractors, clients. You assign the rights yourself. With full access a person creates projects and documents; with basic access they see what they are invited to and do their tasks. Personal AI is a separate subscription on top of any level.' },
  { q: 'How AI requests are counted', a: 'A short question or a message review uses 1 credit. Document analysis, a report or an agent’s work uses several, depending on the volume. The balance is shared across the organization, the remainder carries over to the next month, and you can top up on any paid plan.' },
  { q: 'Integrations', a: 'Available starting from the Start plan. The cost of connecting 1C, a CRM, messengers and other systems depends on the scope of work and is calculated for your company.' },
];

const UI_RU = {
  name: NAME, desc: DESC, cta: CTA, rows: ROWS, personal: PERSONAL, faq: FAQ,
  byAgreement: 'по договорённости', month: '/ мес', year: '/ год', noTerm: 'без срока', from: 'от', perMonth: 'в месяц', perMonthYearly: 'в месяц, годовой договор', save: 'выгода',
  h1: 'Тарифы', lead: 'Один тариф на всю команду. Личный AI — тем, кому он нужен. Две недели тарифа «Стандарт» — в подарок.',
  pay: 'Оплата', payOptions: ['Помесячно', 'За год — 2 месяца в подарок'], currency: 'Валюта', usdNote: 'Оплата принимается в тенге. В долларах цены показаны для сравнения.',
  plans: 'Тарифы', compare: 'Сравнение тарифов', caption: 'Сравнение тарифов Proji', plan: 'Тариф', price: 'Цена',
  integrations: 'Интеграции', integrationsHint: '1С, CRM, мессенджеры и другие', separately: 'подключаются и оплачиваются отдельно',
  personalH: 'Личный AI', personalLead: 'Подписка на человека. Кто работает только с задачами и документами, пользуется Proji в рамках тарифа организации без доплат. Руководителю, менеджеру проекта или продажнику, которому нужны персональные AI-возможности, подключаете Личный AI — оплата за каждого такого сотрудника.',
  aiPrice: 'за человека в месяц. На «Стандарте» 3 места уже включены, на «Премиуме» — 10.',
  faqH: 'Частые вопросы', entLead: 'Лимиты, функции, размещение на вашем сервере и цена — под задачи компании. Для НКО и образовательных организаций — особые условия.',
  title: 'Тарифы Proji — цены и сравнение', top: 'Начать бесплатно', nav: ['Сравнение', 'Личный AI', 'Вопросы'],
};
const UI_EN: typeof UI_RU = {
  name: NAME_EN, desc: DESC_EN, cta: CTA_EN, rows: ROWS_EN, personal: PERSONAL_EN, faq: FAQ_EN,
  byAgreement: 'by agreement', month: '/ mo', year: '/ yr', noTerm: 'no time limit', from: 'from', perMonth: 'per month', perMonthYearly: 'per month, annual contract', save: 'you save',
  h1: 'Pricing', lead: 'One plan for the whole team. Personal AI for those who need it. Two weeks of the Standard plan as a gift.',
  pay: 'Billing', payOptions: ['Monthly', 'Yearly: 2 months free'], currency: 'Currency', usdNote: 'Payment is accepted in tenge. Prices in dollars are shown for comparison.',
  plans: 'Plans', compare: 'Plan comparison', caption: 'Proji plan comparison', plan: 'Plan', price: 'Price',
  integrations: 'Integrations', integrationsHint: '1C, CRM, messengers and others', separately: 'connected and paid for separately',
  personalH: 'Personal AI', personalLead: 'A per-person subscription. Those who only work with tasks and documents use Proji within the organization’s plan at no extra cost. For a manager, a project manager or a salesperson who needs personal AI features, you add Personal AI and pay for each such employee.',
  aiPrice: 'per person per month. Standard already includes 3 seats, Premium includes 10.',
  faqH: 'Frequently asked questions', entLead: 'Limits, features, hosting on your own server and the price are tailored to your company. Special terms for non-profits and educational organizations.',
  title: 'Proji pricing: plans and comparison', top: 'Start for free', nav: ['Comparison', 'Personal AI', 'FAQ'],
};
const ui = (l: Lang) => (l === 'en' ? UI_EN : UI_RU);

const Toggle: React.FC<{ label: string; value: number; options: string[]; onChoose: (i: number) => void }> = ({ label, value, options, onChoose }) => (
  <div className="ai-theme" role="group" aria-label={label}>
    {options.map((o, i) => (
      <button key={o} type="button" aria-pressed={value === i} onClick={() => onChoose(i)}>{o}</button>
    ))}
  </div>
);

const Page: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [yearly, setYearly] = useState(false);
  const [usd, setUsd] = useState(false);
  const c = ui(lang);
  const m = usd ? MONEY.usd : MONEY.kzt;
  const per = yearly ? c.year : c.month;
  const paid = (i: number) => nb(yearly ? m.y[i] : m.m[i]);

  const price = (id: PlanId): { main: string; per?: string; sub: string } => {
    if (id === 'free') return { main: nb(m.free), sub: c.noTerm };
    if (id === 'enterprise') return { main: `${c.from} ${nb(m.ent)}`, sub: yearly ? c.perMonthYearly : c.perMonth };
    const i = IDS.indexOf(id) - 1;
    return { main: paid(i), per, sub: yearly ? `${c.save} ${nb(m.save[i])}` : '' };
  };

  const click = (id: PlanId) => trackEvent('tariff_cta', { landing: 'tariffs', plan: id, billing: yearly ? 'yearly' : 'monthly', currency: usd ? 'usd' : 'kzt' });
  const Act: React.FC<{ id: PlanId }> = ({ id }) => HIDE_BUY.includes(id) ? null : (
    <a className={`bd-btn${id === REC ? '' : ' is-glass'}`} href={hrefFor(id, yearly)} data-cta-dest={hrefFor(id, yearly)} onClick={() => click(id)}>{c.cta[id]}</a>
  );

  return (
    <>
      {ONLY_RU[lang] && <p className="kt-ex sn-note" lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>{ONLY_RU[lang]}</p>}
      <div lang={lang === 'en' ? 'en' : 'ru'} dir="ltr">
        <section className="ai-hero is-split tf-hero" aria-labelledby="tf-h">
          <div className="ai-aurora" aria-hidden />
          <div>
            <h1 id="tf-h">{c.h1} <span className="bd-grad">Proji</span></h1>
            <p className="ai-lead">{c.lead}</p>
            <div className="tf-toggles">
              <Toggle label={c.pay} value={yearly ? 1 : 0} options={c.payOptions} onChoose={i => setYearly(i === 1)} />
              <Toggle label={c.currency} value={usd ? 1 : 0} options={['₸ KZT', '$ USD']} onChoose={i => setUsd(i === 1)} />
            </div>
            {usd && <p className="tf-note">{c.usdNote}</p>}
          </div>
          <figure className="mg-card"><SketchPaid /></figure>
        </section>

        <section className="kt-sec ai-in" aria-label={c.plans}>
          <ul className="tf-cards">
            {IDS.map(id => {
              const p = price(id);
              return (
                <li key={id} className={`tf-card glass${id === REC ? ' is-rec' : ''}`}>
                  <h3>{c.name[id]}</h3>
                  <p>{c.desc[id]}</p>
                  <div className="tf-price">{p.main}{p.per && <small> {p.per}</small>}</div>
                  <div className="tf-save">{p.sub}</div>
                  <Act id={id} />
                </li>
              );
            })}
          </ul>
        </section>

        {/* без .ai-in: на телефоне таблица стоит в одну колонку и выше экрана в 8 раз, блок с порогом 15% никогда бы не показался */}
        <section className="kt-sec" id="compare" aria-labelledby="compare-h">
          <h2 id="compare-h">{c.compare}</h2>
          <div className="bd-table-wrap glass">
            <table className="bd-table tf-table">
              <caption className="bd-sr">{c.caption}</caption>
              <thead>
                <tr>
                  <th scope="col">{c.plan}</th>
                  {IDS.map(id => <th scope="col" key={id} className={id === REC ? 'is-rec' : ''}>{c.name[id]}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">{c.price}</th>
                  {IDS.map(id => {
                    const p = price(id);
                    return <td key={id} className={id === REC ? 'is-rec' : ''} data-plan={c.name[id]}>{p.main}{p.per ? ` ${p.per}` : ` ${p.sub}`}</td>;
                  })}
                </tr>
                {c.rows.map(([label, hint, ...vals]) => (
                  <tr key={label}>
                    <th scope="row">{label}<small className="tf-hint">{hint}</small></th>
                    {[...vals, c.byAgreement].map((v, i) => <td key={i} className={IDS[i] === REC ? 'is-rec' : ''} data-plan={c.name[IDS[i]]}>{v}</td>)}
                  </tr>
                ))}
                <tr>
                  <th scope="row">{c.integrations}<small className="tf-hint">{c.integrationsHint}</small></th>
                  {['—', c.separately, c.separately, c.separately, c.byAgreement].map((v, i) => (
                    <td key={i} className={IDS[i] === REC ? 'is-rec' : ''} data-plan={c.name[IDS[i]]}>{v}</td>
                  ))}
                </tr>
                <tr className="bd-table-act">
                  <th scope="row" />
                  {IDS.map(id => <td key={id} className={id === REC ? 'is-rec' : ''} data-plan={c.name[id]}><Act id={id} /></td>)}
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <Sec id="personal" h={c.personalH} lead={c.personalLead}>
          <p className="tf-ai-price"><b>{nb(m.ai)}</b> {c.aiPrice}</p>
          <ul className="tf-ai">
            {c.personal.map(([t, x]) => <li key={t}><h3>{t}</h3><p>{x}</p></li>)}
          </ul>
        </Sec>

        <Sec id="faq" h={c.faqH}>
          <Faq items={c.faq} />
        </Sec>

        <Sec id="enterprise" h="Enterprise" lead={c.entLead}>
          <LeadForm slug="tariffs" lang={lang === 'en' ? 'en' : 'ru'} detail="Enterprise" />
        </Sec>
      </div>
    </>
  );
};

const title = (l: Lang) => ui(l).title;
/* описание в виде поля объекта: так vite.config.ts берёт его в meta статичной страницы */
const META = { desc: 'Тарифы Proji: бесплатный, Старт, Стандарт, Премиум и Enterprise. Цены в тенге и долларах, сравнение лимитов, Личный AI.' };
const desc = () => META.desc;
const cta = (l: Lang) => ui(l).top;
const links = (l: Lang): [string, string][] => [
  ['#compare', ui(l).nav[0]],
  ['#personal', ui(l).nav[1]],
  ['#faq', ui(l).nav[2]],
  ['#enterprise', 'Enterprise'],
];
const ld = (l: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: ui(l).faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export default function TariffsLanding() {
  return (
    <AiShell slug="tariffs" title={title} desc={desc} cta={cta} links={links} ld={ld}>
      {l => <div className="ai-col is-wide"><Page lang={l} /></div>}
    </AiShell>
  );
}
