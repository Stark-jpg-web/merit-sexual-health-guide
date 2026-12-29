import { useEffect, useRef, useState } from 'react';
import { Check, Globe } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';
import { LANGUAGES } from '../../i18n/languages';
import { isReady } from '../../i18n/availability';

interface LanguageSwitcherProps {
  /** 'compact' shows only the globe + short code; 'full' shows the native name too. */
  variant?: 'compact' | 'full';
  className?: string;
}

export function LanguageSwitcher({ variant = 'compact', className = '' }: LanguageSwitcherProps) {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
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

  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];
  const label = t('switcher.label', 'اللغة');

  return (
    <div onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }} ref={wrapRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        ref={trigger}
        aria-expanded={open}
        title={label}
        className="inline-flex items-center justify-center gap-1.5 h-10 px-2.5 rounded-xl border border-border bg-surface text-text-muted hover:text-text hover:border-border-strong text-[13px] font-semibold transition"
      >
        <Globe className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        <span className="sr-only">{label} {variant === "compact" ? current.label : ""} </span>
        {variant === 'full' ? (
          <span className="whitespace-nowrap">{current.label}</span>
        ) : (
          <span className="font-latin text-[12px] tracking-wide">{current.short}</span>
        )}
      </button>

      {open && (
        <ul
          role="group"
          aria-label={label}
          className={`rounded-xl border border-border bg-surface shadow-modal p-1.5 space-y-0.5 ${
            variant === 'full'
              ? 'mt-2 w-full'
              : 'absolute end-0 top-[calc(100%+6px)] z-50 max-h-[55dvh] overflow-y-auto w-[200px]'
          }`}
        >
          {LANGUAGES.map((l) => {
            const ready = isReady(l.code);
            const active = l.code === lang;
            return (
              <li role="none" key={l.code}>
                <button
                  type="button"
                  aria-pressed={active}
                  disabled={!ready}
                  lang={l.code}
                  dir={l.dir}
                  onClick={() => {
                    if (!ready) return;
                    trigger.current?.focus();
                    setLang(l.code);
                    setOpen(false);
                  }}
                  className={`w-full flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg text-[14px] transition text-start ${
                    active
                      ? 'bg-accent-soft text-primary font-bold'
                      : ready
                        ? 'text-text hover:bg-surface-muted'
                        : 'text-text-subtle cursor-not-allowed opacity-60'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="font-latin text-[11px] text-text-subtle w-[18px] shrink-0">
                      {l.short}
                    </span>
                    <span>{l.label}</span>
                  </span>
                  {active ? (
                    <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                  ) : !ready ? (
                    <span lang={lang} dir={current.dir} className="text-xs">
                      {t('switcher.soon', 'قريباً')}
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
