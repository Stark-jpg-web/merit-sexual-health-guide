import { useI18n } from './I18nProvider';
import type { ContentBundle } from './content';

/** Active content is loaded together with the language before the UI switches. */
export function useContent(): ContentBundle {
  return useI18n().content;
}
