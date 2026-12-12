import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Language, I18nDictionary, LocalizedText } from '../types/i18n';
import { pt } from './pt';
import { en } from './en';

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  /** Strings de interface no idioma atual. */
  t: I18nDictionary;
  /** Resolve um texto localizado da camada de dados. */
  l: (text: LocalizedText) => string;
}

const dictionaries: Record<Language, I18nDictionary> = { pt, en };

const I18nContext = createContext<I18nContextType | undefined>(undefined);

const I18N_STORAGE_KEY = 'portfolio_language';

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Português é o padrão; só muda se a pessoa já tiver escolhido antes.
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem(I18N_STORAGE_KEY);
    return saved === 'en' || saved === 'pt' ? saved : 'pt';
  });

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(I18N_STORAGE_KEY, lang);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
  }, [language]);

  const l = useCallback((text: LocalizedText) => text[language], [language]);

  const value: I18nContextType = {
    language,
    setLanguage,
    t: dictionaries[language],
    l,
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = (): I18nContextType => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};
