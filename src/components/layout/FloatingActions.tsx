import { buildWhatsappUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from '../ui/BrandIcons';
import { useI18n } from '../../i18n/I18nProvider';

export function FloatingActions() {
  const { t } = useI18n();

  return (
    <div className="print:hidden fixed bottom-[calc(env(safe-area-inset-bottom)+1.25rem)] end-3 z-30 flex flex-col items-center gap-3 pointer-events-none">
      <a
        href={buildWhatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('common.waLabel', 'للتواصل السري عبر واتساب')}
        title={t('common.waTitle', 'تواصل عبر واتساب')}
        className="pointer-events-auto w-[52px] h-[52px] rounded-full bg-[var(--safe-text)] text-[var(--safe-soft)] shadow-[0_4px_12px_rgba(14,58,66,0.14)] flex items-center justify-center transition hover:scale-105"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
