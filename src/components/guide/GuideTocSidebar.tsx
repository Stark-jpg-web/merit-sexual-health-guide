import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, PanelRightClose, Search } from 'lucide-react';
import { ForwardChevron } from '../ui/DirIcon';
import { useContent } from '../../i18n/useContent';
import { useI18n } from '../../i18n/I18nProvider';
import { SITE_CONFIG } from '../../config/siteConfig';
import { normalizeArabic } from '../../utils/normalizeArabic';
import { buildTocSearchIndex, matchesTocSearch } from '../../utils/tocSearch';
import { ReadingProgress } from './ReadingProgress';
import { diseaseThumb } from '../../data/diseaseImages';

interface GuideTocSidebarProps {
  activeId?: string;
  onCollapse?: () => void;
}

export function GuideTocSidebar({ activeId, onCollapse }: GuideTocSidebarProps) {
  const { t } = useI18n();
  const { tocGroups: TOC_GROUPS, guideSections } = useContent();
  const searchIndex=useMemo(()=>buildTocSearchIndex(TOC_GROUPS,guideSections),[TOC_GROUPS,guideSections]);
  const [filter, setFilter] = useState('');
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const { pathname } = useLocation();

  const toggleGroup = (id: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const q = normalizeArabic(filter);

  return (
    <aside
      aria-label={t('toc.label', 'فهرس الدليل')}
      className="hidden lg:flex flex-col sticky top-[84px] self-start max-h-[calc(100vh-104px)] rounded-md border border-border bg-surface overflow-hidden"
    >
      <div className="p-4 border-b border-border space-y-3">
        <div className="flex items-center justify-between gap-2">
          <strong className="text-[15px] font-bold text-text">
            {t('toc.label', 'فهرس الدليل')}
          </strong>
          {onCollapse && (
            <button
              type="button"
              onClick={onCollapse}
              aria-label={t('toc.hideAria', 'إخفاء الفهرس الجانبي')}
              title={t('toc.hideTitle', 'إخفاء الفهرس')}
              className="inline-flex items-center gap-1 text-xs font-bold text-text-muted hover:text-primary transition"
            >
              <PanelRightClose className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>{t('toc.hide', 'إخفاء')}</span>
            </button>
          )}
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11.5px] text-text-subtle">
            <span>{t('toc.readingProgress', 'تقدم القراءة')}</span>
          </div>
          <ReadingProgress />
        </div>

        <div className="relative">
          <Search
            className="w-4 h-4 text-text-subtle absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={2}
            aria-hidden="true"
          />
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder={t('toc.filterPlaceholder', 'ابحث في نصوص الدليل...')}
            aria-label={t('toc.filterAria', 'البحث في عناوين ونصوص الدليل')}
            className="w-full ps-9 pe-3 py-2 rounded-xl border border-border bg-surface-muted text-[13px] text-text placeholder:text-text-subtle outline-none focus:border-primary transition"
          />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto thin-scroll p-2.5 space-y-2" aria-label={t('toc.sectionsAria', 'أقسام الدليل')}>
        {TOC_GROUPS.map((group) => {
          const items = group.items.filter(
            (it) =>
              matchesTocSearch(searchIndex,it,q),
          );
          if (!items.length) return null;
          const isCollapsed = !q && collapsedGroups[group.id];

          return (
            <div key={group.id} className="space-y-0.5">
              <button
                type="button"
                onClick={() => toggleGroup(group.id)}
                aria-expanded={!isCollapsed}
                className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 text-[12px] font-bold text-text-subtle hover:text-text transition"
              >
                <span>{group.title}</span>
                {isCollapsed ? (
                  <ForwardChevron className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              {!isCollapsed && (
                <div className="space-y-0.5">
                  {items.map((item) => {
                    const isActive =
                      activeId === item.id || pathname === item.route;

                    return (
                      <Link
                        key={item.id}
                        to={item.route}
                        aria-current={isActive ? 'page' : undefined}
                        className={`w-full text-start px-3 py-1.5 rounded-xl border-s-[3px] text-[13px] flex items-center justify-between gap-2 transition ${
                          isActive
                            ? 'border-s-primary bg-accent-soft text-primary font-bold'
                            : 'border-s-transparent text-text hover:bg-surface-muted font-semibold'
                        }`}
                      >
                        {diseaseThumb(item.id) && (
                          <span className="shrink-0 w-7 h-7 rounded-md border border-border overflow-hidden" aria-hidden="true">
                            <img
                              src={diseaseThumb(item.id)}
                              alt=""
                              width={160}
                              height={160}
                              loading="lazy"
                              className="w-full h-full object-cover scale-110 blur-[4px] select-none"
                            />
                          </span>
                        )}
                        <span className="truncate flex-1">{item.label}</span>
                        {item.tag && (
                          <span
                            dir="ltr"
                            className="text-[11px] text-text-subtle shrink-0 font-latin"
                          >
                            {item.tag}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {q &&
          TOC_GROUPS.every((g) =>
            g.items.every(
              (it) =>
                !normalizeArabic(`${it.label} ${it.tag || ''} ${it.keywords}`).includes(q),
            ),
          ) && (
            <p className="text-center text-xs text-text-muted py-4 m-0">
              {t('toc.noMatches', 'لا توجد أقسام مطابقة.')}
            </p>
          )}
      </nav>

      <div className="p-3.5 border-t border-border bg-band text-[12px] space-y-2">
        <p className="m-0 text-text-muted leading-relaxed">
          {t('site.statusBadge', SITE_CONFIG.statusBadge)} · {t('site.lastPrepared', SITE_CONFIG.lastPrepared)}
        </p>
        <Link
          to="/contact"
          className="text-primary font-bold hover:underline underline-offset-4 block"
        >
          {t('toc.needHelp', 'تحتاج استشارة أو تحليلاً مجانياً؟')}
        </Link>
      </div>
    </aside>
  );
}
