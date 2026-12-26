import { useCallback, useEffect, useState } from 'react';
import { en, type Translations } from '../locales/en';
import { ta } from '../locales/ta';

export type Language = 'en' | 'ta';

const STORAGE_KEY = 'md_wedding_lang';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ta') return saved;
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
  return 'en';
}

export function useLanguage(): {
  lang: Language;
  t: Translations;
  setLang: (next: Language) => void;
  toggleLang: () => void;
} {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'ta' : 'en');
  }, [lang, setLang]);

  useEffect(() => {
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';
    document.documentElement.dataset.lang = lang;
  }, [lang]);

  return {
    lang,
    t: lang === 'ta' ? ta : en,
    setLang,
    toggleLang,
  };
}
