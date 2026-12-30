import { useRef } from 'react';
import { Settings, X } from 'lucide-react';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { FontSizeControl } from '../ui/FontSizeControl';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { ThemeToggle } from '../ui/ThemeToggle';
import { useI18n } from '../../i18n/I18nProvider';

interface DesktopSettingsDrawerProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Larger-screen settings live in their own sidebar on the physical left,
 * opened from the gear button in the navbar. Mobile keeps its settings
 * section inside the navigation drawer instead.
 */
export function DesktopSettingsDrawer({ open, onClose }: DesktopSettingsDrawerProps) {
  const { t } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);
  useBodyScrollLock(open);
  useFocusTrap({ active: open, containerRef: panelRef, onEscape: onClose });

  if (!open) return null;

  const closeLabel = t('nav.closeSettings', 'إغلاق الإعدادات');

  return (
    <div
      className="fixed inset-0 z-50 hidden lg:block print:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="desktop-settings-heading"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label={closeLabel}
        className="absolute inset-0 bg-black/45 cursor-default"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        className="absolute left-0 top-0 w-[320px] max-w-[94vw] h-full bg-surface border-r border-border shadow-modal overflow-y-auto overscroll-contain [overflow-wrap:anywhere] outline-none"
      >
        <div className="sticky top-0 z-10 bg-surface h-[68px] px-4 border-b border-border flex items-center justify-between gap-3">
          <h2
            id="desktop-settings-heading"
            className="m-0 inline-flex items-center gap-2 text-base font-bold text-text"
          >
            <Settings className="w-5 h-5 shrink-0" strokeWidth={2} aria-hidden="true" />
            {t('nav.settings', 'الإعدادات')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            title={closeLabel}
            className="w-10 h-10 rounded-xl inline-flex items-center justify-center text-text-muted hover:text-text hover:bg-surface-muted transition shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 space-y-5">
          <div>
            <span className="block text-xs font-bold text-text-muted mb-2">
              {t('switcher.label', 'اللغة')}
            </span>
            <LanguageSwitcher
              variant="full"
              className="w-full [&>button]:w-full [&>button]:justify-between"
            />
          </div>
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
        </div>
      </div>
    </div>
  );
}
