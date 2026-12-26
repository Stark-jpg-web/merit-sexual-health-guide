import { GUIDE_SECTIONS } from '../data/guideSections';
import { useI18n } from './I18nProvider';
import type { ContentBundle } from './content';

/** Active content is loaded together with the language before the UI switches. */
export function useContent(): ContentBundle {
  return useI18n().content;
}

/** Find sections that intentionally fall back to the Arabic source in this locale. */
export function useFallbackSlugs(): Set<string> {
  const { lang, content, contentReady } = useI18n();
  if (!contentReady || lang === 'ar') return new Set();

  const localizedSlugs = new Set(content.guideSections.map((section) => section.slug));
  return new Set(
    GUIDE_SECTIONS.filter((section) => !localizedSlugs.has(section.slug)).map((section) => section.slug),
  );
}
