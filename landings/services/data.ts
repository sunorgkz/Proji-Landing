import type { Lang } from '../board/copy';
import { ROLE_IDS } from '../manager/roles';
import { AUDIENCE } from '../use/list';

/**
 * Список услуг и функций Proji для /services: разделы и порядок карточек.
 * Имена и описания страниц /for-*, функций и цифровых менеджеров берутся из их же текстов, остальные — в copy.ts.
 * Скрытые страницы proGPT сюда не ставим.
 */

export const SITE = 'https://landing.proji.org';
/** адрес страницы для отправки: язык добавляем, чтобы получатель открыл тот же язык; site='' — ссылка внутри сайта */
export const pageUrl = (slug: string, lang: Lang, site = SITE) => `${site}/${slug && `${slug}/`}${lang === 'ru' ? '' : `?lang=${lang}`}`;

export const GROUPS = [
  { id: 'who', items: AUDIENCE },
  { id: 'work', items: ['phrase', 'priority', 'projects', 'board', 'forecast', 'morning'] },
  { id: 'ai', items: ['ask', 'chrome-extension', 'secondbrain'] },
  { id: 'clients', items: ['crm', 'client-bots', 'context-flow'] },
  { id: 'docs', items: ['documents', 'knowledge', 'knowledge-vault', 'knowledge-twin'] },
  { id: 'team', items: ['team-access', 'talent-manager', 'insight-hub'] },
  { id: 'agents', items: ['agents', 'ai-agents', 'digital-team', 'flow-forge'] },
  { id: 'managers', items: ROLE_IDS.map(r => `manager-${r}` as const) },
  { id: 'company', items: ['platform', 'sunnet', 'os-engine', 'integrations', 'sunnet-business'] },
  { id: 'start', items: ['tariffs', 'match', 'tour', 'start', 'quiz', 'calc', 'vs', 'guide', 'faq', 'glossary', 'safe'] },
] as const;
export type GroupId = (typeof GROUPS)[number]['id'];

/** соседние сайты команды: ссылки друг на друга помогают людям и поиску понять, что это одна семья */
export const SITES = ['proji.org', 'sunnet.kz', 'corptech.kz', 'aiagent.kz', 'labels.kz', 'tokens.kz', 'sun.com.kz', 'aqtobe.me'] as const;
export type Site = (typeof SITES)[number];
