import { useRef } from 'react';
import { NavLink } from 'react-router-dom';
import {
  BookCheck,
  BookOpen,
  Home,
  Info,
  Lock,
  MessageCircle,
  Microscope,
  Newspaper,
  ShieldPlus,
  Syringe,
  TriangleAlert,
  ArrowUp,
  Sparkles,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { ThemeToggle } from '../ui/ThemeToggle';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { FontSizeControl } from '../ui/FontSizeControl';
import { useI18n } from '../../i18n/I18nProvider';

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
}

const DRAWER_LINKS: { to: string; label: string; icon: typeof Home; end?: boolean; urgent?: boolean; key: string }[] = [
  { to: '/', label: 'الرئيسية', icon: Home, end: true, key: 'nav.home' },
  { to: '/guide', label: 'دليل العدوى', icon: BookOpen, key: 'nav.guideFull' },
  { to: '/testing', label: 'الفحوصات وفترة النافذة', icon: Microscope, key: 'nav.testingFull' },
  { to: '/prevention', label: 'الوقاية', icon: ShieldPlus, key: 'nav.preventionFull' },
  { to: '/vaccines', label: 'اللقاحات', icon: Syringe, key: 'nav.vaccines' },
  { to: '/urgent', label: 'متى أطلب المساعدة؟ (طوارئ)', icon: TriangleAlert, urgent: true, key: 'nav.urgentFull' },
  { to: '/services', label: 'خدماتنا', icon: Sparkles, key: 'nav.services' },
  { to: '/news', label: 'الأخبار', icon: Newspaper, key: 'nav.news' },
  { to: '/sources', label: 'المراجع الطبية', icon: BookCheck, key: 'nav.sources' },
  { to: '/about', label: 'من نحن', icon: Info, key: 'nav.about' },
  { to: '/contact', label: 'تواصل معنا', icon: MessageCircle, key: 'nav.contact' },
  { to: '/privacy', label: 'سياسة الخصوصية', icon: Lock, key: 'nav.privacy' },
];

export function MobileNavDrawer({ open, onClose }: MobileNavDrawerProps) {
  const { t } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);
  useBodyScrollLock(open);
  useFocusTrap({ active: open, containerRef: panelRef, onEscape: onClose });

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={t('nav.menuNavLabel', 'قائمة التنقل')}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="w-[300px] max-w-[94vw] h-full bg-surface border-e border-border shadow-modal overflow-y-auto scroll-pt-[68px] overscroll-contain [overflow-wrap:anywhere] outline-none"
      >
        <div className="sticky top-0 z-10 bg-surface h-[60px] px-4 border-b border-border flex items-center justify-between">
          <strong className="font-brand font-bold text-xl text-text">
            {t('site.brandName', SITE_CONFIG.brandName)}
          </strong>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('nav.closeMenu', 'إغلاق القائمة')}
            className="w-10 h-10 rounded-xl inline-flex items-center justify-center text-text-muted hover:text-text hover:bg-surface-muted transition"
          >
            <X className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label={t('nav.drawerLinks', 'روابط القائمة')}
          className="py-2 px-2 space-y-0.5"
        >
          {DRAWER_LINKS.map(({ to, label, icon: Icon, end, urgent, key }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-3 rounded-xl text-[15px] transition ${
                  isActive
                    ? urgent
                      ? 'bg-urgent-soft text-urgent-text font-bold'
                      : 'bg-accent-soft text-primary font-bold'
                    : urgent
                      ? 'text-urgent-text hover:bg-urgent-soft font-semibold'
                      : 'text-text hover:bg-surface-muted font-semibold'
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{t(key, label)}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-border bg-band space-y-3">
          <div>
            <span className="block text-xs font-bold text-text-muted mb-2">
              {t('nav.theme', 'مظهر الموقع')}
            </span>
            <ThemeToggle variant="segmented" />
          </div>
          <div>
            <span className="block text-xs font-bold text-text-muted mb-2">
              {t('font.label', 'حجم الخط')}
            </span>
            <FontSizeControl variant="segmented" />
          </div>
          <button
            type="button"
            onClick={() => {
              const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
              window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
              onClose();
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-surface text-text text-[13px] font-bold hover:border-primary transition"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
            <span>{t('nav.backToTop', 'العودة إلى أعلى الصفحة')}</span>
          </button>
          <div>
            <span className="block text-xs font-bold text-text-muted mb-2">
              {t('switcher.label', 'اللغة')}
            </span>
            <LanguageSwitcher variant="full" />
          </div>
          <p className="m-0 text-xs text-text-subtle leading-relaxed">
            {t('nav.allFree', 'كل خدمات مبادرة ميريت مجانية: PEP، PrEP، الواقي، المزلق، تحليل HIV، تحليل الزهري، الاستشارة، وطبيب الجلدية والباطنة والنفسي.')}
          </p>
        </div>
      </div>

      <button
        type="button"
        tabIndex={-1}
        aria-label={t('nav.closeMenu', 'إغلاق القائمة')}
        className="flex-1 bg-black/45 cursor-default"
        onClick={onClose}
      />
    </div>
  );
}
