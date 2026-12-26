import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { ForwardArrow } from '../ui/DirIcon';
import { useSearchState, type SearchResult } from '../../hooks/useSearch';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useI18n } from '../../i18n/I18nProvider';

interface SearchModalProps {
  open: boolean;
  initialQuery?: string;
  onClose: () => void;
}

/**
 * The most searched terms are a fixed, hand-picked list of what people look
 * for on this guide. Nothing here is measured or stored: the site has no
 * analytics, and the visitor's own searches are never written to the device.
 */
const POPULAR_TERMS: { key: string; ar: string }[] = [
  { key: 'home.chip.syphilis', ar: 'الزهري' },
  { key: 'home.chip.burning', ar: 'حرقان البول' },
  { key: 'home.chip.discharge', ar: 'إفرازات' },
  { key: 'home.chip.hiv', ar: 'HIV' },
  { key: 'home.chip.hpv', ar: 'HPV' },
  { key: 'home.chip.mpox', ar: 'Mpox' },
  { key: 'search.chip.pep', ar: 'PEP' },
  { key: 'search.chip.bv', ar: 'BV' },
];

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function Highlight({ text, query }: { text: string; query: string }) {
  const parts = useMemo(() => {
    const terms = query
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map(escapeRegExp);
    if (!terms.length) return [text];
    const re = new RegExp(`(${terms.join('|')})`, 'gi');
    return text.split(re);
  }, [text, query]);

  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="bg-accent-soft text-primary rounded px-0.5">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function SearchModal({
  open,
  initialQuery = '',
  onClose,
}: SearchModalProps) {
  const { t } = useI18n();
  const [query, setQuery] = useState(initialQuery);
  const [activeIdx, setActiveIdx] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { results, error: searchError } = useSearchState(query);

  useBodyScrollLock(open);
  useFocusTrap({
    active: open,
    containerRef: panelRef,
    onEscape: onClose,
    initialFocusRef: inputRef,
  });

  useEffect(() => {
    if (open) {
      setQuery(initialQuery);
      setActiveIdx(0);
    }
  }, [open, initialQuery]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  /* Results grouped under their section, keeping the flat order for the keyboard. */
  const groups = useMemo(() => {
    const map = new Map<string, { result: SearchResult; index: number }[]>();
    results.forEach((result, index) => {
      const label = result.categoryLabel;
      const list = map.get(label) ?? [];
      list.push({ result, index });
      map.set(label, list);
    });
    return Array.from(map, ([label, items]) => ({ label, items }));
  }, [results]);

  useEffect(() => {
    if (!open || searchError || results.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (i + 1) % results.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (i - 1 + results.length) % results.length);
      } else if (e.key === 'Enter' && results[activeIdx]) {
        e.preventDefault();
        navigate(results[activeIdx].route);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, searchError, results, activeIdx, navigate, onClose]);

  if (!open) return null;

  const handleGo = (route: string) => {
    navigate(route);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-3 bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={t('nav.search', 'البحث في الدليل')}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="w-full max-w-2xl rounded-2xl border border-border bg-surface shadow-modal overflow-hidden outline-none"
      >
        <div className="flex items-center gap-2.5 px-4 py-3.5 border-b border-border">
          <Search
            className="w-5 h-5 text-text-muted shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search.placeholder', 'ابحث عن عدوى أو عرض...')}
            aria-label={t('search.inputAria', 'كلمة البحث')}
            className="flex-1 min-w-0 bg-transparent outline-none text-[13.5px] sm:text-[15px] text-text placeholder:text-text-subtle"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t('search.clear', 'مسح البحث')}
              className="p-1.5 rounded-lg text-text-muted hover:text-text hover:bg-surface-muted transition"
            >
              <X className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-xl border border-border bg-surface-muted text-text-muted hover:text-text text-[13px] font-bold transition"
          >
            {t('search.close', 'إغلاق')}
          </button>
        </div>

        <div
          className="max-h-[58vh] overflow-y-auto thin-scroll divide-y divide-border"
          aria-live="polite"
        >
          {searchError ? (
            <div className="px-5 py-8 text-center space-y-2" role="alert">
              <p className="m-0 text-base font-bold text-text">
                {t('search.errorTitle', 'تعذّر إتمام البحث')}
              </p>
              <p className="m-0 text-sm text-text-muted">
                {t('search.errorBody', 'حدث خطأ أثناء البحث في الدليل. يرجى مسح البحث والمحاولة مرة أخرى.')}
              </p>
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-2 px-4 py-2 rounded-xl bg-primary text-primary-ink text-sm font-bold"
                >
                  {t('search.errorClear', 'مسح البحث والمحاولة مجدداً')}
                </button>
              )}
            </div>
          ) : !query.trim() ? (
            <div className="px-4 py-4 space-y-3">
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
                    onClick={() => setQuery(t(term.key, term.ar))}
                    className="px-3 py-1 rounded-full bg-surface border border-border text-primary hover:bg-accent-soft text-[13px] font-bold transition"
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
            <div className="px-5 py-8 text-center">
              <p className="m-0 text-base font-bold text-text">{t('search.noResults', 'لا توجد نتائج')}</p>
              <p className="m-0 mt-1 text-sm text-text-muted">
                {t('search.tryAnotherBefore', 'جرّب كلمة أخرى أو المصطلح الإنجليزي (مثل')}{' '}
                <bdi dir="ltr">HIV</bdi>{' '}
                {t('search.tryAnotherMid', 'أو')} <bdi dir="ltr">Mpox</bdi>
                {t('search.tryAnotherAfter', ').')}
              </p>
            </div>
          ) : (
            <>
              <div className="px-4 py-2 bg-surface-muted text-xs font-bold text-text-muted">
                {t('search.count', 'عدد النتائج:')} {results.length}
              </div>
              {groups.map((group) => (
                <div key={group.label}>
                  <div className="px-4 py-1.5 bg-band text-[11.5px] font-bold text-text-subtle">
                    {group.label}
                  </div>
                  {group.items.map(({ result: r, index: idx }) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => handleGo(r.route)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      aria-current={idx === activeIdx ? 'true' : undefined}
                      className={`w-full text-start px-4 py-3.5 flex items-center justify-between gap-3 transition border-b border-border/60 ${
                        idx === activeIdx ? 'bg-accent-soft/70' : 'hover:bg-surface-muted/60'
                      }`}
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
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
                        </div>
                        <p className="m-0 text-[13px] text-text-muted line-clamp-2 leading-relaxed">
                          <Highlight text={r.snippet} query={query} />
                        </p>
                      </div>
                      <ForwardArrow
                        className="w-4 h-4 text-primary shrink-0"
                        strokeWidth={2}
                      />
                    </button>
                  ))}
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
