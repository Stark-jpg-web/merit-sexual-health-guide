import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useI18n } from '../i18n/I18nProvider';

interface PageMeta {
  title: string;
  description?: string;
}

export function usePageMeta({ title, description }: PageMeta) {
  const { t, lang } = useI18n();
  const initiativeName = t('site.initiativeName', SITE_CONFIG.initiativeName);
  const guideTitle = t('site.guideTitle', SITE_CONFIG.guideTitle);

  useEffect(() => {
    document.title = title
      ? `${title} | ${initiativeName}`
      : `${guideTitle} | ${initiativeName}`;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description, initiativeName, guideTitle, lang]);
}
