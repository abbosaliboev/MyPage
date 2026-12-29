import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../i18n';
import { getInitialLanguage, isSupportedLanguage } from '../i18n/language';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (lang) => {
    if (!isSupportedLanguage(lang)) return;
    setLanguage(lang);
    try {
      window.localStorage.setItem('lang', lang);
    } catch {
      // The language still changes for this visit when storage is blocked.
    }
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage: changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
