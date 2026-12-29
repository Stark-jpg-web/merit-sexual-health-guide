import { useEffect, useId, useRef, useState } from 'react';
import { AArrowDown, AArrowUp, ALargeSmall, Check, ChevronDown } from 'lucide-react';
import { useFontScale, type FontScale } from '../../hooks/useFontScale';
import { useI18n } from '../../i18n/I18nProvider';

interface FontSizeControlProps {
  /** 'compact' fits the header; 'segmented' is the full-width mobile drawer variant. */
  variant?: 'compact' | 'segmented';
  className?: string;
}

export function FontSizeControl({ variant = 'compact', className = '' }: FontSizeControlProps) {
  const { t } = useI18n();
  const { scale, setScale } = useFontScale();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  const label = t('font.label', 'حجم الخط');
  const options = [
    { key: 'sm' as const, Icon: AArrowDown, text: t('font.smaller', 'تصغير الخط') },
    { key: 'md' as const, Icon: ALargeSmall, text: t('font.default', 'الحجم الافتراضي') },
    { key: 'lg' as const, Icon: AArrowUp, text: t('font.larger', 'تكبير الخط') },
    { key: 'xl' as const, Icon: AArrowUp, text: t('font.extraLarge', 'خط أكبر بكثير') },
  ];
  const current = options.find((option) => option.key === scale) ?? options[1];

  useEffect(() => {
    if (!open) return;
    const onDoc = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        trigger.current?.focus();
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (key: FontScale) => {
    trigger.current?.focus();
    setScale(key);
    setOpen(false);
  };

  return (
    <div
      ref={wrapRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      className={`relative ${variant === 'segmented' ? 'w-full' : ''} ${className}`}
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={`${label}: ${current.text}`}
        ref={trigger}
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        title={`${label}: ${current.text}`}
        className={
          variant === 'segmented'
            ? 'inline-flex w-full items-center justify-between gap-2 min-h-11 px-3 rounded-xl border border-border bg-surface text-text-muted hover:text-text hover:border-border-strong transition'
            : 'inline-flex items-center justify-center gap-1 h-10 px-2.5 rounded-xl border border-border bg-surface text-text-muted hover:text-text hover:border-border-strong transition'
        }
      >
        <span className="inline-flex items-center gap-1.5 min-w-0">
          <current.Icon
            className={scale === 'xl' ? 'w-5 h-5 shrink-0' : 'w-[18px] h-[18px] shrink-0'}
            strokeWidth={2}
            aria-hidden="true"
          />
          {variant === 'segmented' && <span className="text-sm font-bold">{current.text}</span>}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          strokeWidth={2.25}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          id={menuId}
          role="group"
          aria-label={label}
          className={`rounded-xl border border-border bg-surface shadow-modal p-1.5 space-y-0.5 ${
            variant === 'segmented'
              ? 'mt-2 w-full'
              : 'absolute end-0 z-50 top-[calc(100%+6px)] w-[230px] max-h-[55dvh] overflow-y-auto'
          }`}
        >
          {options.map(({ key, Icon, text }) => {
            const active = scale === key;
            return (
              <li key={key} role="none">
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => choose(key)}
                  title={text}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-[13.5px] transition text-start ${
                    active
                      ? 'bg-accent-soft text-primary font-bold'
                      : 'text-text hover:bg-surface-muted'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={
                        key === 'xl'
                          ? 'w-5 h-5 shrink-0'
                          : key === 'lg'
                            ? 'w-[18px] h-[18px] shrink-0'
                            : 'w-4 h-4 shrink-0'
                      }
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="[overflow-wrap:anywhere]">{text}</span>
                  </span>
                  {active && <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
