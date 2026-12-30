/** Страницы «для кого» и страницы функций (UsePage.tsx). Тексты — в ru/kk/en/ar.ts, порядок здесь — порядок на сайте. */
export const AUDIENCE = ['for-startups', 'for-social-development', 'for-small-business', 'for-corporations', 'for-government', 'for-experts'] as const;
export const FEATURES = ['projects', 'documents', 'team-access', 'client-bots', 'forecast', 'integrations'] as const;
export const USE_SLUGS = [...AUDIENCE, ...FEATURES] as const;
export type UseSlug = (typeof USE_SLUGS)[number];

/** куда ведут четыре карточки «Что вы получаете» — одинаково на всех языках */
export const LINKS: Record<UseSlug, [string, string, string, string]> = {
  'for-startups': ['projects', 'documents', 'ask', 'tariffs'],
  'for-social-development': ['projects', 'documents', 'team-access', 'tariffs'],
  'for-small-business': ['phrase', 'client-bots', 'morning', 'tariffs'],
  'for-corporations': ['team-access', 'ask', 'integrations', 'tariffs'],
  'for-government': ['projects', 'documents', 'team-access', 'integrations'],
  'for-experts': ['projects', 'documents', 'phrase', 'tariffs'],
  projects: ['phrase', 'forecast', 'documents', 'team-access'],
  documents: ['ask', 'knowledge', 'projects', 'team-access'],
  'team-access': ['projects', 'documents', 'safe', 'for-corporations'],
  'client-bots': ['crm', 'documents', 'agents', 'for-small-business'],
  forecast: ['morning', 'projects', 'ask', 'calc'],
  integrations: ['tariffs', 'client-bots', 'safe', 'for-corporations'],
};

export interface UseCopy {
  /** короткое имя для карточки */
  name: string;
  title: string;
  desc: string;
  h: string;
  grad: string;
  sub: string;
  cta: string;
  /** сейчас → с Proji */
  before: [string, string][];
  steps: [string, string][];
  get: [string, string][];
  faq: [string, string][];
  end: string;
}
export type UseSet = Record<UseSlug, UseCopy>;
