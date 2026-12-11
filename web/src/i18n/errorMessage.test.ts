import { describe, expect, it } from 'vitest';
import { errorMessage } from './errorMessage';
import { createI18n, setLanguage } from './index';
import en from './en.json';
import es from './es.json';
import { setBrowserLanguages } from '../test-utils';

// Codes the API can send (see api/src/errors.ts).
const API_ERROR_CODES = ['not_found', 'invalid_json', 'internal_error'] as const;

describe('error codes from the API (criterion 7)', () => {
  it.each(API_ERROR_CODES)('has a translation for %s in both languages', (code) => {
    expect(en.errors[code]).toBeTruthy();
    expect(es.errors[code]).toBeTruthy();
  });

  it('shows the message for a known code in the active language', async () => {
    setBrowserLanguages(['en-US']);
    const i18n = await createI18n();

    expect(errorMessage(i18n.t, 'not_found')).toBe(en.errors.not_found);

    await setLanguage(i18n, 'es');

    expect(errorMessage(i18n.t, 'not_found')).toBe(es.errors.not_found);
  });

  it.each([['made_up_code'], [undefined], [42], [null]])(
    'falls back to a generic message for the unknown code %s',
    async (code) => {
      setBrowserLanguages(['es-ES']);
      const i18n = await createI18n();

      expect(errorMessage(i18n.t, code)).toBe(es.errors.unknown);
    },
  );
});
