import { Link } from 'react-router-dom';
import { BookCheck, ExternalLink } from 'lucide-react';
import { GuideSection, SourceItem } from '../../data/types';
import { useContent } from '../../i18n/useContent';
import { useI18n } from '../../i18n/I18nProvider';

interface PageReferencesProps {
  sections: GuideSection[];
}

/**
 * Collects every citation for the sections shown on the page into one block at
 * the bottom, instead of repeating a reference line inside each card. The set of
 * citations is unchanged: it is the same `sourceIds` each card used to render,
 * de-duplicated across the page.
 */
export function PageReferences({ sections }: PageReferencesProps) {
  const { t } = useI18n();
  const { sourceMap: SOURCE_MAP } = useContent();

  const seen = new Set<string>();
  const sources: SourceItem[] = [];
  for (const section of sections) {
    for (const id of section.sourceIds || []) {
      if (seen.has(id)) continue;
      seen.add(id);
      const source = SOURCE_MAP[id];
      if (source) sources.push(source);
    }
  }

  if (sources.length === 0) return null;

  return (
    <section
      id="page-references"
      aria-labelledby="page-references-title"
      className="merit-card scroll-anchor p-5 sm:p-7 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border">
        <h2
          id="page-references-title"
          className="flex items-center gap-2 text-lg font-bold text-primary m-0"
        >
          <BookCheck className="w-5 h-5 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>
            {t('footer.sources', 'المراجع الطبية')} ({sources.length})
          </span>
        </h2>
        <Link
          to="/sources"
          className="text-[13px] font-bold text-primary hover:underline underline-offset-4"
        >
          {t('nav.sources', 'المراجع')}
        </Link>
      </div>

      <ul className="m-0 p-0 list-none grid gap-2.5 sm:grid-cols-2">
        {sources.map((src) => (
          <li key={src.id}>
            <a
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2 text-[14px] font-bold text-text hover:text-primary hover:underline underline-offset-4 transition break-words"
            >
              <ExternalLink
                className="w-4 h-4 shrink-0 mt-0.5 text-primary"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>
                {src.title}
                <span className="block text-[12px] font-medium text-text-subtle">{src.org}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
