import { LANGUAGES, type LangCode } from './languages';

/** Only enable locales with both a UI dictionary and a content bundle. */
export const READY_LANGS: LangCode[] = LANGUAGES
  .filter((language) => language.translated)
  .map((language) => language.code);

export function isReady(code: LangCode): boolean {
  return READY_LANGS.includes(code);
}
