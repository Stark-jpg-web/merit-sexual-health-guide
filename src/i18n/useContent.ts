import { useI18n } from './I18nProvider';
import type { ContentBundle } from './content';

/** Content bundle for the active language (loaded before switching locale). */
export function useContent(): ContentBundle {
  return useI18n().content;
}
