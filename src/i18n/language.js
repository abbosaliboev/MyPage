export const SUPPORTED_LANGUAGES = ['en', 'ko', 'ru', 'uz'];

export const LANGUAGE_NAMES = {
  en: 'English',
  ko: '한국어',
  ru: 'Русский',
  uz: 'O‘zbekcha',
};

export const isSupportedLanguage = (language) => SUPPORTED_LANGUAGES.includes(language);

export function resolveLanguage(savedLanguage, preferredLanguages = []) {
  if (isSupportedLanguage(savedLanguage)) return savedLanguage;

  for (const locale of preferredLanguages) {
    if (typeof locale !== 'string') continue;
    const language = locale.trim().toLowerCase().split(/[-_]/)[0];
    if (isSupportedLanguage(language)) return language;
  }

  return 'en';
}

export function getInitialLanguage() {
  let savedLanguage;
  try {
    savedLanguage = window.localStorage.getItem('lang');
  } catch {
    // Browser privacy settings can make storage unavailable.
  }

  const preferredLanguages = typeof navigator === 'undefined'
    ? []
    : [...(navigator.languages || []), navigator.language];

  return resolveLanguage(savedLanguage, preferredLanguages);
}
