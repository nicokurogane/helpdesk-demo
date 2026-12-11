import type { TFunction } from 'i18next';

const KNOWN_ERROR_CODES = ['not_found', 'invalid_json', 'internal_error'] as const;

/** Turns an error code sent by the API into a message in the active language. */
export function errorMessage(t: TFunction, code: unknown): string {
  if (typeof code === 'string' && (KNOWN_ERROR_CODES as readonly string[]).includes(code)) {
    return t(`errors.${code}`);
  }
  return t('errors.unknown');
}
