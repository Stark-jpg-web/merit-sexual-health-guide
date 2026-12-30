import { useI18n } from '../../i18n/I18nProvider';
import { usePronouns } from '../../i18n/PronounProvider';
import { PRONOUN_OPTIONS, isPronounOption } from '../../i18n/pronouns';

/**
 * Compact site-wide pronoun selector (footer, every page, every
 * language). The choice adapts the form of address across the whole
 * site and is stored only in this browser.
 */
export function PronounSelector() {
  const { t } = useI18n();
  const { choice, setChoice } = usePronouns();
  const label = t('pronoun.selectorLabel', 'تحب/تحبي نكلمك بصيغة إيه؟');
  return (
    <label className="block space-y-1.5">
      <span className="block text-[12.5px] font-bold text-white">{label}</span>
      <select
        aria-label={label}
        value={choice ?? ''}
        onChange={(event) => {
          if (isPronounOption(event.target.value)) setChoice(event.target.value);
        }}
        className="w-full min-h-[44px] rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-sm font-semibold text-white [&>option]:text-text"
      >
        <option value="">{t('pronoun.selectorPlaceholder', 'اختار/اختاري البروناونس')}</option>
        {PRONOUN_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option === 'any'
              ? t('pronoun.any', 'أي ضمائر')
              : option === 'name-only'
                ? t('pronoun.nameOnly', 'الاسم بس، بدون ضمائر')
                : option}
          </option>
        ))}
      </select>
    </label>
  );
}
