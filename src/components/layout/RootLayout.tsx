import { lazy, Suspense, ReactNode, useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PepUrgentBar } from './PepUrgentBar';
import { Navbar } from './Navbar';
import { MobileSectionStrip } from './MobileSectionStrip';
import { MobileNavDrawer } from './MobileNavDrawer';
import { DesktopSettingsDrawer } from './DesktopSettingsDrawer';
import { Footer } from './Footer';
import { FloatingActions } from './FloatingActions';
import MeritAvatar from '../assistant/MeritAvatar';
import { WifiOff } from 'lucide-react';
import { SectionErrorBoundary } from '../ui/SectionErrorBoundary';
import { GuideTocSheet } from '../guide/GuideTocSheet';
import { useI18n } from '../../i18n/I18nProvider';
import { usePronouns } from '../../i18n/PronounProvider';
import { useOfflineStatus } from '../../hooks/useOfflineStatus';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const SiteAssistant = lazy(() => import('../assistant/SiteAssistant'));

function AssistantLauncher() {
  const { t } = useI18n();
  const [opened, setOpened] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => { setOpened(true); setOpen(true); }}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={t('assistant.button', 'اسأل ميريت')}
        title={t('assistant.button', 'اسأل ميريت')}
        className="assistant-action inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-ink w-[52px] h-[52px] text-[15px] font-bold shadow-md"
      >
        <MeritAvatar />
        <span className="action-name">{t('assistant.button', 'اسأل ميريت')}</span>
      </button>
      {opened && (
        <SectionErrorBoundary>
          <Suspense fallback={<span role="status">{t('common.loadingPage', 'بنحمّل الصفحة…')}</span>}>
            <SiteAssistant open={open} setOpen={setOpen} />
          </Suspense>
        </SectionErrorBoundary>
      )}
    </>
  );
}

interface RootLayoutProps {
  children: ReactNode;
  onOpenSearchRef?: (fn: (q?: string) => void) => void;
}

export function RootLayout({ children, onOpenSearchRef }: RootLayoutProps) {
  const { t, lang, dir, contentReady, loadError, clearLoadError } = useI18n();
  const { choice: pronounChoice, form: pronounForm } = usePronouns();
  const { isOnline, offlineReady } = useOfflineStatus();
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [tocSheetOpen, setTocSheetOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const isHome = pathname === '/';
  useScrollReveal(pathname);

  const navigate = useNavigate();
  const openSearch = useCallback(
    (initial = '') => {
      navigate(
        initial.trim()
          ? `/search?q=${encodeURIComponent(initial.trim())}`
          : '/search',
      );
    },
    [navigate],
  );

  useEffect(() => {
    onOpenSearchRef?.(openSearch);
  }, [onOpenSearchRef, openSearch]);

  // Global keyboard shortcuts: Ctrl+K / Cmd+K / '/'
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch('');
      } else if (e.key === '/' && !isInput) {
        e.preventDefault();
        openSearch('');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openSearch]);

  // Scroll to top on route change unless hash is present
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  if (!contentReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg px-5 text-text" lang={lang} dir={dir}>
        <div className="merit-card px-6 py-4 text-center" role="status" aria-live="polite">
          {t('root.loading', 'بنحمّل الصفحة')}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col nut-sky text-text">
      <a href="#main-content" className="skip-link print:hidden"
        onClick={(event) => {
          // Let keyboard users skip navigation without changing the hash route.
          event.preventDefault();
          const main = document.getElementById('main-content');
          main?.focus({ preventScroll: true });
          main?.scrollIntoView({ block: 'start' });
        }}>
        {t('root.skip', 'عدّي للمحتوى الأساسي')}
      </a>

      <PepUrgentBar />

      <Navbar
        onOpenSearch={() => openSearch('')}
        onOpenMenu={() => setMenuOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        settingsOpen={settingsOpen}
      />

      {!isHome && (
        <MobileSectionStrip
          showToc={pathname.startsWith('/guide')}
          onOpenToc={() => setTocSheetOpen(true)}
        />
      )}

      {loadError && (
        <div
          role="alert"
          className="border-b border-border bg-urgent-soft text-urgent-text"
        >
          <div className="max-w-[1120px] mx-auto px-4 py-2.5 flex items-center justify-between gap-3 text-sm">
            <span>
              {t(
                'error.langLoadFailed',
                'تعذّر تحميل اللغة المختارة، لذلك عُرض المحتوى باللغة العربية.',
              )}
            </span>
            <button
              type="button"
              onClick={clearLoadError}
              className="shrink-0 px-2.5 py-1 rounded-lg border border-urgent-text/30 text-xs font-bold hover:bg-surface/40 transition"
            >
              {t('error.dismiss', 'إغلاق')}
            </button>
          </div>
        </div>
      )}

      {!isOnline && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-border bg-accent-soft text-primary"
        >
          <div className="max-w-[1120px] mx-auto px-4 py-2 flex items-center gap-2 text-xs sm:text-sm font-medium">
            <WifiOff className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>
              {offlineReady
                ? t('offline.readingSaved', 'وضع عدم الاتصال — تقرأ النسخة المحفوظة')
                : t('offline.uncachedTitle', 'هذه الصفحة غير محفوظة للاستخدام دون إنترنت')}
            </span>
          </div>
        </div>
      )}

      {pronounChoice && (
        <div className="border-b border-border bg-band" role="status">
          <p className="max-w-[1120px] mx-auto px-4 py-2 m-0 text-[13px] font-semibold text-text">
            {t(
              pronounForm === 'feminine'
                ? 'pronoun.greetingFeminine'
                : pronounForm === 'masculine'
                  ? 'pronoun.greetingMasculine'
                  : pronounForm === 'any'
                    ? 'pronoun.greetingAny'
                    : pronounForm === 'name-only'
                      ? 'pronoun.greetingNameOnly'
                      : 'pronoun.greetingNeutral',
              pronounForm === 'feminine'
                ? 'أهلاً بيكي في ميريت — هنكلمك بصيغة المؤنث في الموقع كله، وإنتي في مكان آمن ومحترمة.'
                : pronounForm === 'masculine'
                  ? 'أهلاً بيك في ميريت — هنكلمك بصيغة المذكر في الموقع كله، وإنت في مكان آمن ومحترم.'
                  : 'أهلاً وسهلاً في ميريت — هنكلمك بالصيغة اللي اخترتها في الموقع كله، مكان آمن ومحترم للجميع.',
            ).replace('{choice}', pronounChoice)}
          </p>
        </div>
      )}

      <main id="main-content" tabIndex={-1} className="flex-1 min-w-0">
        <div key={pathname} className="page-transition">
          {children}
        </div>
      </main>

      <Footer />

      <div className="support-actions print:hidden">
        <AssistantLauncher />
        <FloatingActions />
      </div>

      <MobileNavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

      <DesktopSettingsDrawer open={settingsOpen} onClose={() => setSettingsOpen(false)} />

      <GuideTocSheet open={tocSheetOpen} onClose={() => setTocSheetOpen(false)} />
    </div>
  );
}
