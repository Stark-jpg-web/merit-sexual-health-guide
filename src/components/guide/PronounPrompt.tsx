import { useEffect, useState } from 'react';
import { HeartHandshake } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

const OPTIONS = [
  'she/her',
  'he/him',
  'they/them',
  'she/they',
  'he/they',
  'any',
  'name-only',
] as const;
type PronounOption = (typeof OPTIONS)[number];
const STORAGE_KEY = 'merit-pronouns';

/**
 * Respectful pronoun prompt at the top of the hormones/transgender page.
 * More options than she/he/they, and the greeting's grammatical form
 * adapts to the chosen identity (Arabic feminine/masculine/neutral).
 * Stored only in this browser (localStorage); nothing is sent anywhere.
 */
export function PronounPrompt() {
  const { t } = useI18n();
  const [choice, setChoice] = useState<PronounOption | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && (OPTIONS as readonly string[]).includes(saved)) {
        setChoice(saved as PronounOption);
      }
    } catch {
      // storage unavailable — prompt still works for this visit
    }
  }, []);

  const pick = (option: PronounOption) => {
    setChoice(option);
    try {
      window.localStorage.setItem(STORAGE_KEY, option);
    } catch {
      // ignore
    }
  };

  const label = (option: PronounOption) =>
    option === 'any'
      ? t('pronoun.any', 'أي ضمائر')
      : option === 'name-only'
        ? t('pronoun.nameOnly', 'الاسم بس، بدون ضمائر')
        : option;

  const greeting = (option: PronounOption) => {
    switch (option) {
      case 'she/her':
      case 'she/they':
        return t(
          'pronoun.greetingFeminine',
          'تمام، هنكلمك بصيغة المؤنث ({choice}) — أهلاً بيكي في ميريت، إنتي في مكان آمن ومحترمة.',
        ).replace('{choice}', option);
      case 'he/him':
      case 'he/they':
        return t(
          'pronoun.greetingMasculine',
          'تمام، هنكلمك بصيغة المذكر ({choice}) — أهلاً بيك في ميريت، إنت في مكان آمن ومحترم.',
        ).replace('{choice}', option);
      case 'any':
        return t(
          'pronoun.greetingAny',
          'تمام، أي ضمائر ماشية معاك/معاكي — أهلاً وسهلاً في ميريت، مكان آمن ومحترم للجميع.',
        );
      case 'name-only':
        return t(
          'pronoun.greetingNameOnly',
          'تمام، هنستخدم الاسم بس من غير ضمائر — أهلاً وسهلاً في ميريت، مكان آمن ومحترم للجميع.',
        );
      default:
        return t(
          'pronoun.greetingNeutral',
          'تمام، هنكلمك بصيغة محايدة ({choice}) — أهلاً وسهلاً في ميريت، مكان آمن ومحترم للجميع.',
        ).replace('{choice}', option);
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
            'تحب/تحبي أكلمك بصيغة إيه؟ she/her، he/him، they/them، she/they، he/they، أي ضمائر، أو الاسم بس بدون ضمائر — أياً كان اللي حابه/حباه، إحنا هنحترمه ونطابق كلامنا مع هويتك.',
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
            dir={option === 'any' || option === 'name-only' ? undefined : 'ltr'}
            className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-bold transition ${
              choice === option
                ? 'border-primary bg-primary text-primary-ink'
                : 'border-border bg-surface text-text hover:border-primary'
            }`}
          >
            {label(option)}
          </button>
        ))}
      </div>
      {choice && (
        <p className="m-0 text-sm text-text-muted" aria-live="polite">
          {greeting(choice)}
        </p>
      )}
    </section>
  );
}
