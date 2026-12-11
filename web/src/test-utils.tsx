import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { I18nextProvider } from 'react-i18next';
import { vi } from 'vitest';
import { STORAGE_KEY, createI18n } from './i18n';

/** Pretends the browser is configured with these languages, most preferred first. */
export function setBrowserLanguages(languages: string[]) {
  vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue(languages);
  vi.spyOn(window.navigator, 'language', 'get').mockReturnValue(languages[0] ?? 'en');
}

export function saveLanguageChoice(language: string) {
  window.localStorage.setItem(STORAGE_KEY, language);
}

export async function renderWithI18n(ui: ReactElement) {
  const i18n = await createI18n();
  const result = render(<I18nextProvider i18n={i18n}>{ui}</I18nextProvider>);
  return { i18n, ...result };
}
