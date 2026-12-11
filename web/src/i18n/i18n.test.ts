import { describe, expect, it, vi } from 'vitest';
import indexHtml from '../../index.html?raw';
import { DEFAULT_LANGUAGE, STORAGE_KEY, createI18n, setLanguage } from './index';
import en from './en.json';
import es from './es.json';
import { saveLanguageChoice, setBrowserLanguages } from '../test-utils';

function keysOf(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    keysOf(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe('initial language (criterion 2)', () => {
  it('uses English when nothing is saved and the browser language is not supported', async () => {
    setBrowserLanguages(['fr-FR']);

    const i18n = await createI18n();

    expect(i18n.resolvedLanguage).toBe('en');
  });

  it('uses the browser language when nothing is saved', async () => {
    setBrowserLanguages(['es-MX', 'en-US']);

    const i18n = await createI18n();

    expect(i18n.resolvedLanguage).toBe('es');
  });

  it('prefers the saved choice over the browser language', async () => {
    setBrowserLanguages(['es-ES']);
    saveLanguageChoice('en');

    const i18n = await createI18n();

    expect(i18n.resolvedLanguage).toBe('en');
  });

  it('ignores a saved value that is not a supported language', async () => {
    setBrowserLanguages(['es-ES']);
    saveLanguageChoice('xx');

    const i18n = await createI18n();

    expect(i18n.resolvedLanguage).toBe('es');
  });
});

describe('persistence (criterion 4)', () => {
  it('saves the choice and restores it in a new session', async () => {
    setBrowserLanguages(['en-US']);
    const first = await createI18n();

    await setLanguage(first, 'es');
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('es');

    const second = await createI18n();
    expect(second.resolvedLanguage).toBe('es');
  });

  it('does not save the detected language, so the browser setting keeps being followed', async () => {
    setBrowserLanguages(['es-ES']);

    await createI18n();

    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('still changes the language when storage is unavailable', async () => {
    setBrowserLanguages(['en-US']);
    const i18n = await createI18n();
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage blocked');
    });

    await setLanguage(i18n, 'es');

    expect(i18n.resolvedLanguage).toBe('es');
  });
});

describe('document language and title (criterion 5)', () => {
  it('sets <html lang> and the page title on start', async () => {
    setBrowserLanguages(['es-ES']);

    await createI18n();

    expect(document.documentElement.lang).toBe('es');
    expect(document.title).toBe(es.app.title);
  });

  it('updates <html lang> and the page title when the language changes', async () => {
    setBrowserLanguages(['en-US']);
    const i18n = await createI18n();
    expect(document.documentElement.lang).toBe('en');

    await setLanguage(i18n, 'es');

    expect(document.documentElement.lang).toBe('es');
    expect(document.title).toBe(es.app.title);
  });
});

describe('translation files (criterion 6)', () => {
  it('have exactly the same keys in English and Spanish', () => {
    expect(keysOf(es).sort()).toEqual(keysOf(en).sort());
  });

  it('have no empty translations', () => {
    for (const [name, file] of [
      ['en', en],
      ['es', es],
    ] as const) {
      const leaves = keysOf(file).map((key) => [
        name,
        key,
        key
          .split('.')
          .reduce<unknown>((node, part) => (node as Record<string, unknown>)[part], file),
      ]);
      for (const [lang, key, text] of leaves) {
        expect(text, `${lang}:${key}`).toEqual(expect.stringMatching(/\S/));
      }
    }
  });
});

describe('static document language (criterion 5)', () => {
  it('declares the default language in index.html, before any script runs', () => {
    const declared = /<html[^>]*\blang="([^"]+)"/.exec(indexHtml)?.[1];

    expect(declared).toBe(DEFAULT_LANGUAGE);
  });
});
