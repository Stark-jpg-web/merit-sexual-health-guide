export type LangCode = 'ar' | 'en' | 'fr' | 'ur' | 'es' | 'zh' | 'hi' | 'de' | 'tr' | 'sw';

export type Direction = 'rtl' | 'ltr';

export interface LanguageMeta {
  code: LangCode;
  /** Name of the language in that language. */
  label: string;
  dir: Direction;
  /** Two-letter label for compact switchers. */
  short: string;
  /** True once the guide content for this language is written. */
  translated: boolean;
}

// Opt in locally to proofread drafts. Production builds always exclude them.
const previewDrafts = import.meta.env.DEV && import.meta.env.VITE_PREVIEW_DRAFTS === 'true';

export const LANGUAGES: LanguageMeta[] = [
  { code: 'ar', label: 'العربية', dir: 'rtl', short: 'AR', translated: true },
  { code: 'en', label: 'English', dir: 'ltr', short: 'EN', translated: true },
  { code: 'fr', label: 'Français', dir: 'ltr', short: 'FR', translated: true },
  { code: 'es', label: 'Español', dir: 'ltr', short: 'ES', translated: true },
  { code: 'de', label: 'Deutsch', dir: 'ltr', short: 'DE', translated: true },
  { code: 'tr', label: 'Türkçe', dir: 'ltr', short: 'TR', translated: true },
  { code: 'sw', label: 'Kiswahili', dir: 'ltr', short: 'SW', translated: true },
  // Machine-translated drafts, kept in the repo but not offered in the switcher
  // until a fluent clinician reviews them. Flip to true to publish a language.
  { code: 'ur', label: 'اردو', dir: 'rtl', short: 'UR', translated: previewDrafts },
  { code: 'zh', label: '中文', dir: 'ltr', short: 'ZH', translated: previewDrafts },
  { code: 'hi', label: 'हिन्दी', dir: 'ltr', short: 'HI', translated: previewDrafts },
];

export const DEFAULT_LANG: LangCode = 'ar';

export function getLanguage(code: string | null | undefined): LanguageMeta {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
}

export function dirOf(code: LangCode): Direction {
  return getLanguage(code).dir;
}
