import type { LangCode } from '../languages';
import { en } from './en';

export type StringDict = Record<string, string>;

/** English stays in the entry chunk; other dictionaries load only when selected. */
export const STRINGS: Partial<Record<LangCode, StringDict>> = { en };

const loaders: Partial<Record<LangCode, () => Promise<StringDict>>> = {
  fr: async () => (await import('./fr')).fr,
  ur: async () => (await import('./ur')).ur,
  es: async () => (await import('./es')).es,
  zh: async () => (await import('./zh')).zh,
  hi: async () => (await import('./hi')).hi,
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
