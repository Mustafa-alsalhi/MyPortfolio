import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Language, LocalizedText } from '../types/portfolio.types';

const LANG_STORAGE_KEY = 'codemsa_lang';

const SEO_META: Record<Language, { title: string; description: string }> = {
  ar: {
    title: 'مصطفى الصالحي | CodeMSA — Full Stack React & .NET Developer',
    description:
      'مصطفى محمد ياسين صالح (Mustafa Alsalhi | CodeMSA) — مطور برمجيات متكامل Full Stack React & .NET Developer. بناء أنظمة ERP ومحاسبة قيد مزدوج، تطبيقات ويب حديثة، وواجهات ASP.NET Core وفق Clean Architecture.',
  },
  en: {
    title: 'Mustafa Alsalhi | CodeMSA — Full Stack React & .NET Developer',
    description:
      'Mustafa Mohammed Yaseen Saleh (CodeMSA) — Full Stack React & .NET Developer building end-to-end enterprise systems, double-entry ERP platforms, and modern React & ASP.NET Core applications.',
  },
};

interface LanguageContextValue {
  language: Language;
  dir: 'rtl' | 'ltr';
  isRtl: boolean;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
);

function readInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'ar';
  }
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'ar';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(readInitialLanguage);

  const dir: 'rtl' | 'ltr' = language === 'ar' ? 'rtl' : 'ltr';
  const isRtl = language === 'ar';

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', language);
    root.setAttribute('dir', dir);

    const meta = SEO_META[language];
    document.title = meta.title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', meta.description);
    }

    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }
  }, [language, dir]);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const t = useCallback(
    (text: LocalizedText) => text[language],
    [language],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      dir,
      isRtl,
      setLanguage,
      toggleLanguage,
      t,
    }),
    [language, dir, isRtl, setLanguage, toggleLanguage, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
