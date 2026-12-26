import { useI18n } from './I18nProvider';
import { fallbackSectionSlugs, getContent, type ContentBundle } from './content';

/** Content bundle for the active language (Arabic is the source and the fallback). */
export function useContent(): ContentBundle {
  const { lang } = useI18n();
  return getContent(lang);
}

/** Slugs currently shown in the Arabic source for this language. */
export function useFallbackSlugs(): Set<string> {
  const { lang } = useI18n();
  return fallbackSectionSlugs(lang);
}
