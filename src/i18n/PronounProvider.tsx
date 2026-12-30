import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  PRONOUN_STORAGE_KEY,
  formOf,
  isPronounOption,
  pickVariant,
  variantKey,
  type PronounForm,
  type PronounOption,
} from './pronouns';

interface PronounValue {
  choice: PronounOption | null;
  form: PronounForm;
  setChoice: (option: PronounOption) => void;
  /** i18n key for the gendered variant of a string, per chosen pronouns. */
  key: (base: string) => string;
  /** Arabic fallback matching the chosen form. */
  ar: (variants: { feminine: string; masculine: string; neutral: string }) => string;
}

const PronounContext = createContext<PronounValue | null>(null);

function readStored(): PronounOption | null {
  try {
    const saved = window.localStorage.getItem(PRONOUN_STORAGE_KEY);
    return isPronounOption(saved) ? saved : null;
  } catch {
    return null;
  }
}

/**
 * Site-wide pronoun choice (she/her, he/him, they/them, she/they,
 * he/they, any, name-only). Stored only in this browser; every page
 * adapts its form of address (لها/له/لهن/لهم) to the chosen identity,
 * in every language.
 */
export function PronounProvider({ children }: { children: ReactNode }) {
  const [choice, setChoiceState] = useState<PronounOption | null>(() => readStored());
  const form = formOf(choice);

  useEffect(() => {
    document.documentElement.dataset.pronounForm = form;
    if (choice) document.documentElement.dataset.pronouns = choice;
    else delete document.documentElement.dataset.pronouns;
  }, [choice, form]);

  const setChoice = useCallback((option: PronounOption) => {
    setChoiceState(option);
    try {
      window.localStorage.setItem(PRONOUN_STORAGE_KEY, option);
    } catch {
      // storage unavailable — choice still applies for this visit
    }
  }, []);

  const value = useMemo<PronounValue>(
    () => ({
      choice,
      form,
      setChoice,
      key: (base) => variantKey(base, form),
      ar: (variants) => pickVariant(form, variants),
    }),
    [choice, form, setChoice],
  );

  return <PronounContext.Provider value={value}>{children}</PronounContext.Provider>;
}

export function usePronouns(): PronounValue {
  const context = useContext(PronounContext);
  if (!context) throw new Error('usePronouns must be used inside PronounProvider');
  return context;
}
