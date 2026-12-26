import { useFontScale } from '../../hooks/useFontScale';
import { useI18n } from '../../i18n/I18nProvider';

interface FontSizeControlProps {
  /** 'compact' is one cycling button for the header; 'segmented' shows the three steps. */
  variant?: 'compact' | 'segmented';
  className?: string;
}

export function FontSizeControl({ variant = 'compact', className = '' }: FontSizeControlProps) {
  const { t } = useI18n();
  const { scale, setScale, increase, reset } = useFontScale();

  const label = t('font.label', 'حجم الخط');

  if (variant === 'compact') {
    const nextLabel =
      scale === 'xl' ? t('font.smaller', 'تصغير الخط') : t('font.larger', 'تكبير الخط');
    return (
      <button
        type="button"
        onClick={() => (scale === 'xl' ? reset() : increase())}
        aria-label={`${label}: ${nextLabel}`}
        title={`${label}: ${nextLabel}`}
        className={`inline-flex items-center justify-center h-10 px-2.5 rounded-xl border border-border bg-surface text-text-muted hover:text-text hover:border-border-strong text-[13px] font-bold font-latin transition ${className}`}
      >
        A<span className="text-[15px] leading-none">±</span>
      </button>
    );
  }

  const steps = [
    { key: 'sm' as const, glyph: 'A-', label: t('font.smaller', 'تصغير الخط') },
    { key: 'md' as const, glyph: 'A', label: t('font.default', 'الحجم الافتراضي') },
    { key: 'lg' as const, glyph: 'A+', label: t('font.larger', 'تكبير الخط') },
  ];

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-xl border border-border bg-surface p-1 ${className}`}
      role="group"
      aria-label={label}
    >
      {steps.map(({ key, glyph, label: stepLabel }) => {
        const active = scale === key || (key === 'lg' && scale === 'xl');
        return (
          <button
            key={key}
            type="button"
            onClick={() => setScale(key)}
            aria-label={stepLabel}
            aria-pressed={active}
            title={stepLabel}
            className={`inline-flex items-center justify-center min-w-[34px] h-8 px-2 rounded-lg font-latin text-[13px] font-bold transition ${
              active
                ? 'bg-accent-soft text-primary'
                : 'text-text-muted hover:text-text hover:bg-surface-muted'
            }`}
          >
            {glyph}
          </button>
        );
      })}
    </div>
  );
}
