import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import translations from '../locales/translations.json';

export type Language = 'en' | 'fi';

const LANGUAGE_STORAGE_KEY = 'voltsource-language';

type TranslationDictionary = typeof translations;
type LocalizedLeaf = Record<Language, string>;

type LocalizeValue<T> = T extends LocalizedLeaf
  ? string
  : T extends Array<infer U>
    ? Array<LocalizeValue<U>>
    : T extends object
      ? { [K in keyof T]: LocalizeValue<T[K]> }
      : T;

type TranslationContent = LocalizeValue<TranslationDictionary>;

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  content: TranslationContent;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function isLocalizedLeaf(value: unknown): value is LocalizedLeaf {
  return (
    typeof value === 'object' &&
    value !== null &&
    'en' in value &&
    'fi' in value &&
    typeof (value as LocalizedLeaf).en === 'string' &&
    typeof (value as LocalizedLeaf).fi === 'string'
  );
}

function localizeNode<T>(node: T, language: Language): LocalizeValue<T> {
  if (Array.isArray(node)) {
    return node.map((item) => localizeNode(item, language)) as LocalizeValue<T>;
  }

  if (isLocalizedLeaf(node)) {
    return node[language] as LocalizeValue<T>;
  }

  if (node && typeof node === 'object') {
    return Object.fromEntries(
      Object.entries(node).map(([key, value]) => [key, localizeNode(value, language)]),
    ) as LocalizeValue<T>;
  }

  return node as LocalizeValue<T>;
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'en';
  }

  const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);

  if (storedLanguage === 'en' || storedLanguage === 'fi') {
    return storedLanguage;
  }

  const browserLanguage = window.navigator.language.toLowerCase();
  return browserLanguage.startsWith('fi') ? 'fi' : 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () => setLanguage((current) => (current === 'en' ? 'fi' : 'en')),
      content: localizeNode(translations, language),
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }

  return context;
}
