import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ForwardArrow } from '../components/ui/DirIcon';
import { Highlight, POPULAR_TERMS } from '../components/search/searchShared';
import { useSearchState, type SearchResult } from '../hooks/useSearch';
import { usePageMeta } from '../hooks/usePageMeta';
import { useI18n } from '../i18n/I18nProvider';

/**
 * Dedicated search page (/search?q=...). Searching from the header or the
 * homepage lands here, and the query lives in the URL so a results page can
 * be shared or revisited. Nothing is stored on the device.
 */
export default function SearchPage() {
  const { t } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(urlQuery);
  const inputRef = useRef<HTMLInputElement>(null);
  const { results, error: searchError } = useSearchState(query);

  usePageMeta({
    title: t('search.title', 'نتائج البحث'),
    description: t(
      'search.metaDescription',
      'ابحث في دليل ميريت عن عدوى أو عرض أو خدمة.',
    ),
  });

  /* Keep the box in sync when arriving with ?q= or using back/forward. */
  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  const applyQuery = (value: string) => {
    setQuery(value);
    setSearchParams(value.trim() ? { q: value } : {}, { replace: true });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    applyQuery(query);
  };

  /* Results grouped under their section, keeping the ranked order. */
  const groups = useMemo(() => {
    const map = new Map<string, SearchResult[]>();
    results.forEach((result) => {
      const list = map.get(result.categoryLabel) ?? [];
      list.push(result);
      map.set(result.categoryLabel, list);
    });
    return Array.from(map, ([label, items]) => ({ label, items }));
  }, [results]);

  return (
    <div className="max-w-[960px] mx-auto px-4 py-6 sm:py-8 space-y-6">
      <Breadcrumb
        items={[
          { label: t('crumb.home', 'الرئيسية'), to: '/' },
          { label: t('search.title', 'نتائج البحث') },
        ]}
      />

      <div className="page-intro space-y-2">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-primary">
          <Search className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          <span>{t('nav.search', 'البحث في الدليل')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text m-0">
          {t('search.title', 'نتائج البحث')}
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex flex-wrap items-stretch max-w-xl rounded-md overflow-hidden border border-border bg-surface transition focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20"
      >
        <div className="flex items-center flex-1 min-w-0 px-3">
          <Search
            className="hidden sm:block w-5 h-5 shrink-0 text-text-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => applyQuery(e.target.value)}
            placeholder={t('search.placeholder', 'ابحث عن عدوى أو عرض...')}
            aria-label={t('search.inputAria', 'كلمة البحث')}
            className="flex-1 min-w-0 px-2.5 py-3 text-base bg-transparent text-text placeholder:text-text-subtle outline-none focus-visible:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => applyQuery('')}
              aria-label={t('search.clear', 'مسح البحث')}
              className="p-1.5 rounded-lg text-text-muted hover:text-text hover:bg-surface-muted transition"
            >
              <X className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 min-h-11 px-4 shrink-0 bg-primary hover:bg-primary-hover text-primary-ink text-sm font-bold transition"
        >
          <Search className="w-[18px] h-[18px] sm:hidden" strokeWidth={2} aria-hidden="true" />
          <span className="sr-only sm:not-sr-only">{t('home.searchNow', 'بحث الآن')}</span>
        </button>
      </form>

      <div aria-live="polite">
        {searchError ? (
          <div className="merit-card px-5 py-8 text-center space-y-2" role="alert">
            <p className="m-0 text-base font-bold text-text">
              {t('search.errorTitle', 'تعذّر إتمام البحث')}
            </p>
            <p className="m-0 text-sm text-text-muted">
              {t('search.errorBody', 'حدث خطأ أثناء البحث في الدليل. يرجى مسح البحث والمحاولة مرة أخرى.')}
            </p>
            {query && (
              <button
                type="button"
                onClick={() => applyQuery('')}
                className="mt-2 px-4 py-2 rounded-xl bg-primary text-primary-ink text-sm font-bold"
              >
                {t('search.errorClear', 'مسح البحث والمحاولة مجدداً')}
              </button>
            )}
          </div>
        ) : !query.trim() ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[13px] font-bold text-text">
                {t('search.popular', 'الأكثر بحثًا')}
              </span>
              <span className="text-[11.5px] text-text-subtle">
                {t('search.popularNote', 'قائمة مختارة من أكثر المصطلحات طلبًا')}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {POPULAR_TERMS.map((term) => (
                <button
                  key={term.key}
                  type="button"
                  onClick={() => applyQuery(t(term.key, term.ar))}
                  className="px-3 py-1.5 min-h-9 rounded-full bg-surface border border-border text-primary hover:bg-accent-soft text-[13px] font-bold transition"
                >
                  {t(term.key, term.ar)}
                </button>
              ))}
            </div>
            <p className="m-0 pt-1 text-[13px] text-text-muted leading-relaxed">
              {t('search.hintBefore', 'اكتب اسم العدوى (مثل الزهري أو')}{' '}
              <bdi dir="ltr">HIV</bdi>
              {t('search.hintAfter', ')، أو العَرَض (مثل حرقان البول أو قرحة)، أو الاختصار الإنجليزي للوصول السريع.')}
            </p>
          </div>
        ) : results.length === 0 ? (
          <div className="merit-card px-5 py-8 text-center">
            <p className="m-0 text-base font-bold text-text">{t('search.noResults', 'لا توجد نتائج')}</p>
            <p className="m-0 mt-1 text-sm text-text-muted">
              {t('search.tryAnotherBefore', 'جرّب كلمة أخرى أو المصطلح الإنجليزي (مثل')}{' '}
              <bdi dir="ltr">HIV</bdi>{' '}
              {t('search.tryAnotherMid', 'أو')} <bdi dir="ltr">Mpox</bdi>
              {t('search.tryAnotherAfter', ').')}
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {POPULAR_TERMS.map((term) => (
                <button
                  key={term.key}
                  type="button"
                  onClick={() => applyQuery(t(term.key, term.ar))}
                  className="px-3 py-1.5 min-h-9 rounded-full bg-surface border border-border text-primary hover:bg-accent-soft text-[13px] font-bold transition"
                >
                  {t(term.key, term.ar)}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <p className="m-0 text-sm font-bold text-text-muted">
              {t('search.count', 'عدد النتائج:')} {results.length}
            </p>
            {groups.map((group) => (
              <section key={group.label} aria-label={group.label} className="space-y-2">
                <h2 className="m-0 text-[13px] font-bold text-text-subtle">{group.label}</h2>
                <ul className="m-0 p-0 list-none space-y-2">
                  {group.items.map((r) => (
                    <li key={r.id}>
                      <Link
                        to={r.route}
                        className="merit-card flex items-center justify-between gap-3 px-4 py-3.5 transition hover:bg-surface-muted/60"
                      >
                        <span className="min-w-0 flex-1 space-y-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <strong className="text-[15px] font-bold text-text">
                              <Highlight text={r.title} query={query} />
                            </strong>
                            {r.englishTag && (
                              <span
                                dir="ltr"
                                className="text-[11.5px] font-bold px-2 py-0.5 rounded-full bg-accent-soft text-primary"
                              >
                                {r.englishTag}
                              </span>
                            )}
                          </span>
                          <span className="block text-[13px] text-text-muted line-clamp-2 leading-relaxed">
                            <Highlight text={r.snippet} query={query} />
                          </span>
                        </span>
                        <ForwardArrow className="w-4 h-4 text-primary shrink-0" strokeWidth={2} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
