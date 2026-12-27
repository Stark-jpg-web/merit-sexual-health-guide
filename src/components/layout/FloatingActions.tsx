import { buildWhatsappUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from '../ui/BrandIcons';
import { useI18n } from '../../i18n/I18nProvider';

export function FloatingActions() {
  const { t } = useI18n();

  return (
    <div className="print:hidden fixed bottom-5 end-5 z-30 flex flex-col items-center gap-3 pointer-events-none">
      <a
        href={buildWhatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('common.waLabel', 'للتواصل السري عبر واتساب')}
        title={t('common.waTitle', 'تواصل عبر واتساب')}
        className="pointer-events-auto w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-full bg-[var(--safe-text)] text-white shadow-[0_4px_12px_rgba(14,58,66,0.14)] flex items-center justify-center transition hover:scale-105"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
