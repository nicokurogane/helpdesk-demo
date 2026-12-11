import i18next, { type i18n } from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import es from './es.json';

export const SUPPORTED_LANGUAGES = ['en', 'es'] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = 'en';
export const STORAGE_KEY = 'helpdesk.language';

export function isSupportedLanguage(value: string): value is Language {
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
}

/** Keeps the document language and title in step with the active language. */
function syncDocument(instance: i18n) {
  const apply = () => {
    document.documentElement.lang = instance.resolvedLanguage ?? DEFAULT_LANGUAGE;
    document.title = instance.t('app.title');
  };
  apply();
  instance.on('languageChanged', apply);
}

/**
 * Creates an i18n instance. The initial language is the saved choice, then the browser's
 * language, then English. A new instance per call keeps tests independent of each other.
 */
export async function createI18n(): Promise<i18n> {
  const instance = i18next.createInstance();

  await instance
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources: { en: { translation: en }, es: { translation: es } },
      supportedLngs: [...SUPPORTED_LANGUAGES],
      nonExplicitSupportedLngs: true,
      fallbackLng: DEFAULT_LANGUAGE,
      interpolation: { escapeValue: false },
      detection: {
        order: ['localStorage', 'navigator'],
        lookupLocalStorage: STORAGE_KEY,
        // Only an explicit choice is saved (see setLanguage), not the detected language.
        caches: [],
      },
    });

  syncDocument(instance);
  return instance;
}

/** Changes the language without reloading and remembers the choice. */
export async function setLanguage(instance: i18n, language: Language): Promise<void> {
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies): the change still applies.
  }
  await instance.changeLanguage(language);
}
