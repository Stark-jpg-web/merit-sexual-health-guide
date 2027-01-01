import { deferredEnglishFallback } from './translationFallback';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_LANG,
  LANGUAGES,
  dirOf,
  getLanguage,
  type Direction,
  type LangCode,
} from './languages';
import { loadStrings, STRINGS, type StringDict } from './strings';
import { CONTENT_AR, loadContent, type ContentBundle } from './content';

const STORAGE_KEY = 'merit-lang';
const LOADING_LABELS: Partial<Record<LangCode, string>> = {
  de: 'Leitfaden wird geladen…',
  tr: 'Rehber yükleniyor…',
  fr: 'Chargement du guide…',
  ur: 'گائیڈ لوڈ ہو رہی ہے…',
  es: 'Cargando la guía…',
  zh: '正在加载指南…',
  hi: 'गाइड लोड हो रही है…',
  sw: 'Inapakia mwongozo…',
};

interface I18nValue {
  lang: LangCode;
  dir: Direction;
  setLang: (code: LangCode) => void;
  t: (key: string, ar: string) => string;
  hasContent: boolean;
  contentReady: boolean;
  content: ContentBundle;
  loadError: boolean;
  clearLoadError: () => void;
}

const I18nContext = createContext<I18nValue | null>(null);

function readStoredLang(): LangCode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const language = LANGUAGES.find((item) => item.code === saved);
    if (language?.translated) return language.code;
  } catch {
    /* ignore restricted localStorage */
  }
  return DEFAULT_LANG;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(() => readStoredLang());
  const [content, setContent] = useState<ContentBundle>(CONTENT_AR);
  const [dictionary, setDictionary] = useState<StringDict>(() => STRINGS[readStoredLang()] ?? {});
  const [contentReady, setContentReady] = useState(() => readStoredLang() === 'ar');
  const [loadError, setLoadError] = useState(false);
  const requestId = useRef(0);
  const dir = dirOf(lang);

  const clearLoadError = useCallback(() => setLoadError(false), []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
  }, [lang, dir]);

  useEffect(() => {
    if (lang === 'ar') {
      setContent(CONTENT_AR);
      setLoadError(false);
      setContentReady(true);
      return;
    }

    const currentRequest = ++requestId.current;
    Promise.all([loadContent(lang), loadStrings(lang)])
      .then(([bundle, strings]) => {
        if (currentRequest !== requestId.current) return;
        setContent(bundle);
        setDictionary(strings);
        setLoadError(false);
        setContentReady(true);
      })
      .catch(() => {
        if (currentRequest !== requestId.current) return;
        setLangState(DEFAULT_LANG);
        setContent(CONTENT_AR);
        setLoadError(true);
        setContentReady(true);
      });
  }, []);

  const setLang = useCallback(
    (code: LangCode) => {
      if (!getLanguage(code).translated || (code === lang && contentReady)) return;
      const currentRequest = ++requestId.current;
      setLoadError(false);
      setContentReady(false);

      Promise.all([loadContent(code), loadStrings(code)])
        .then(([bundle, strings]) => {
          if (currentRequest !== requestId.current) return;
          setContent(bundle);
          setDictionary(strings);
          setLangState(code);
          setLoadError(false);
          setContentReady(true);
          try {
            localStorage.setItem(STORAGE_KEY, code);
          } catch {
            /* ignore restricted localStorage */
          }
        })
        .catch(() => {
          if (currentRequest !== requestId.current) return;
          setLangState(DEFAULT_LANG);
          setContent(CONTENT_AR);
          setLoadError(true);
          setContentReady(true);
        });
    },
    [lang, contentReady],
  );

  const t = useCallback(
    (key: string, ar: string) => {
      if (lang === DEFAULT_LANG) return ar;
      return dictionary[key] ?? deferredEnglishFallback(lang,key) ?? (key === 'root.loading' ? LOADING_LABELS[lang] : undefined) ?? ar;
    },
    [lang, dictionary],
  );

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      dir,
      setLang,
      t,
      hasContent: contentReady && getLanguage(lang).translated,
      contentReady,
      content,
      loadError,
      clearLoadError,
    }),
    [lang, dir, setLang, t, contentReady, content, loadError, clearLoadError],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used inside I18nProvider');
  return context;
}

export function useLangMeta() {
  return getLanguage(useI18n().lang);
}
