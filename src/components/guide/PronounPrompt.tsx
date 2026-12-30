import { useEffect, useState } from 'react';
import { HeartHandshake } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

const OPTIONS = ['she/her', 'he/him', 'they/them'] as const;
const STORAGE_KEY = 'merit-pronouns';

/**
 * Respectful pronoun prompt at the top of the hormones/transgender page.
 * The choice is stored only in this browser (localStorage) and reflected
 * in the greeting below; nothing is sent anywhere.
 */
export function PronounPrompt() {
  const { t } = useI18n();
  const [choice, setChoice] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && (OPTIONS as readonly string[]).includes(saved)) {
        setChoice(saved);
      }
    } catch {
      // storage unavailable — prompt still works for this visit
    }
  }, []);

  const pick = (option: string) => {
    setChoice(option);
    try {
      window.localStorage.setItem(STORAGE_KEY, option);
    } catch {
      // ignore
    }
  };

  return (
    <section
      aria-label={t('pronoun.prompt', 'تحب أكلمك بصيغة إيه؟')}
      className="merit-card bg-band p-5 space-y-3"
    >
      <p className="m-0 flex items-start gap-2 text-base font-bold text-text">
        <HeartHandshake
          className="mt-0.5 h-5 w-5 shrink-0 text-primary"
          aria-hidden="true"
        />
        <span>
          {t(
            'pronoun.prompt',
            'تحب أكلمك بصيغة إيه؟ she/her، he/him، they/them — أياً كان اللي إنت/إنتي حابه، إحنا هنحترمه.',
          )}
        </span>
      </p>
      <div className="flex flex-wrap gap-2" role="group">
        {OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={choice === option}
            onClick={() => pick(option)}
            dir="ltr"
            className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-bold transition ${
              choice === option
                ? 'border-primary bg-primary text-primary-ink'
                : 'border-border bg-surface text-text hover:border-primary'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      {choice && (
        <p className="m-0 text-sm text-text-muted" aria-live="polite">
          {t(
            'pronoun.chosen',
            'تمام، هنكلمك بصيغة {choice} — أهلاً بيك في ميريت، إنت في مكان آمن ومحترم.',
          ).replace('{choice}', choice)}
        </p>
      )}
    </section>
  );
}
