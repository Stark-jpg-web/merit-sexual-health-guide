import type { LangCode } from '../languages';
import { en } from './en';

export type StringDict = Record<string, string>;

// Keep English in the entry bundle and load other locale dictionaries on demand.
export const STRINGS: Partial<Record<LangCode, StringDict>> = { en };

const loaders: Partial<Record<LangCode, () => Promise<StringDict>>> = {
  fr: async () => (await import('./fr')).fr,
  es: async () => (await import('./es')).es,
  de: async () => (await import('./de')).de,
  tr: async () => (await import('./tr')).tr,
  ur: async () => (await import('./ur')).ur,
  zh: async () => (await import('./zh')).zh,
  hi: async () => (await import('./hi')).hi,
  sw: async () => (await import('./sw')).sw,
};

const promises: Partial<Record<LangCode, Promise<StringDict>>> = {};

export function loadStrings(lang: LangCode): Promise<StringDict> {
  if (lang === 'ar') return Promise.resolve({});
  if (STRINGS[lang]) return Promise.resolve(STRINGS[lang]!);
  if (promises[lang]) return promises[lang]!;

  const loader = loaders[lang];
  if (!loader) return Promise.resolve(STRINGS.en ?? {});

  promises[lang] = loader();
  return promises[lang]!;
}
