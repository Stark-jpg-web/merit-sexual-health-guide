export const PRONOUN_OPTIONS = [
  'she/her',
  'he/him',
  'they/them',
  'she/they',
  'he/they',
  'any',
  'name-only',
] as const;

export type PronounOption = (typeof PRONOUN_OPTIONS)[number];
export type PronounForm = 'feminine' | 'masculine' | 'neutral' | 'any' | 'name-only';

export const PRONOUN_STORAGE_KEY = 'merit-pronouns';

export function isPronounOption(value: string | null): value is PronounOption {
  return value !== null && (PRONOUN_OPTIONS as readonly string[]).includes(value);
}

/** Grammatical form the whole site uses to address this visitor. */
export function formOf(choice: PronounOption | null): PronounForm {
  switch (choice) {
    case 'she/her':
    case 'she/they':
      return 'feminine';
    case 'he/him':
    case 'he/they':
      return 'masculine';
    case 'any':
      return 'any';
    case 'name-only':
      return 'name-only';
    default:
      return 'neutral';
  }
}

/** Arabic object pronoun matching the form: لها / له / لهم / لهن. */
export function arabicObjectPronoun(choice: PronounOption | null): string {
  switch (choice) {
    case 'she/her':
      return 'لها';
    case 'he/him':
      return 'له';
    case 'she/they':
      return 'لها/لهم';
    case 'he/they':
      return 'له/لهم';
    case 'they/them':
      return 'لهم';
    default:
      return 'لهن/لهم';
  }
}

/**
 * i18n key for a gendered string variant, e.g.
 * variantKey('assistant.greeting', 'feminine') -> 'assistant.greetingFeminine'.
 * 'any' and 'name-only' use the neutral wording (no gendered address).
 */
export function variantKey(base: string, form: PronounForm): string {
  if (form === 'feminine') return `${base}Feminine`;
  if (form === 'masculine') return `${base}Masculine`;
  return `${base}Neutral`;
}

/** Pick the Arabic fallback matching the visitor's form. */
export function pickVariant(
  form: PronounForm,
  variants: { feminine: string; masculine: string; neutral: string },
): string {
  if (form === 'feminine') return variants.feminine;
  if (form === 'masculine') return variants.masculine;
  return variants.neutral;
}
