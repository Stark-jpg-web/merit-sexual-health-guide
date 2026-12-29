import { NavLink } from 'react-router-dom';
import { List } from 'lucide-react';
import { MOBILE_FLOAT_NAV_ITEMS } from '../../config/navigation';
import { useI18n } from '../../i18n/I18nProvider';

const NAV_LABEL_KEYS: Record<string, string> = {
  '/': 'nav.home',
  '/guide': 'nav.guide',
  '/testing': 'nav.testing',
  '/prevention': 'nav.prevention',
  '/vaccines': 'nav.vaccines',
  '/urgent': 'nav.urgent',
  '/contact': 'nav.contact',
  '/about': 'nav.about',
};

export function MobileSectionStrip({
  showToc = false,
  onOpenToc,
}: {
  showToc?: boolean;
  onOpenToc?: () => void;
}) {
  const { t } = useI18n();

  if (showToc) {
    return (
      <nav
        aria-label={t('strip.label', 'التنقل السريع')}
        className="print:hidden lg:hidden sticky top-[60px] z-30 border-b border-border bg-bg"
      >
        <div className="grid grid-cols-3 min-h-[44px] [overflow-wrap:anywhere]">
          <button
            type="button"
            onClick={onOpenToc}
            className="relative mx-0.5 my-1 inline-flex items-center justify-center gap-1.5 px-1 rounded-lg text-[12.5px] font-bold border-b-2 border-transparent text-primary hover:bg-accent-soft transition"
          >
            <List className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>{t('root.tocShort', 'الفهرس')}</span>
          </button>
          <NavLink
            to="/urgent"
            className="relative mx-0.5 my-1 inline-flex items-center justify-center px-1 rounded-lg text-[12.5px] text-center border-b-2 border-transparent text-urgent-text font-semibold"
          >
            {t('nav.urgent', 'الطوارئ')}
          </NavLink>
          <NavLink
            to="/contact"
            className="relative mx-0.5 my-1 inline-flex items-center justify-center px-1 rounded-lg text-[12.5px] text-center border-b-2 border-transparent text-text-muted hover:text-text font-semibold"
          >
            {t('nav.contact', 'تواصل معنا')}
          </NavLink>
        </div>
      </nav>
    );
  }

  return (
    <nav
      aria-label={t('strip.label', 'التنقل السريع')}
      className="print:hidden lg:hidden sticky top-[60px] z-30 border-b border-border bg-bg"
    >
      <div className="grid grid-cols-4 min-h-[44px] [overflow-wrap:anywhere]">
        {MOBILE_FLOAT_NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `relative mx-0.5 my-1 inline-flex items-center justify-center px-1 rounded-lg text-[12.5px] text-center border-b-2 transition ${
                isActive
                  ? 'border-primary bg-accent-soft text-primary font-bold'
                  : item.to === '/urgent'
                    ? 'border-transparent text-urgent-text font-semibold'
                    : 'border-transparent text-text-muted hover:text-text font-semibold'
              }`
            }
          >
            {t(NAV_LABEL_KEYS[item.to] ?? item.to, item.shortLabel || item.label)}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
