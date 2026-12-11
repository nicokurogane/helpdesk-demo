import userEvent from '@testing-library/user-event';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LanguageSwitcher } from './LanguageSwitcher';
import { STORAGE_KEY } from '../i18n';
import { renderWithI18n, setBrowserLanguages } from '../test-utils';

describe('LanguageSwitcher (criterion 3)', () => {
  it('has a visible label tied to the control', async () => {
    setBrowserLanguages(['en-US']);
    await renderWithI18n(<LanguageSwitcher />);

    expect(screen.getByLabelText('Language')).toBeInstanceOf(HTMLSelectElement);
  });

  it('offers each language in its own language', async () => {
    setBrowserLanguages(['en-US']);
    await renderWithI18n(<LanguageSwitcher />);

    const options = screen.getAllByRole('option').map((option) => option.textContent);

    expect(options).toEqual(['English', 'Español']);
  });

  it('shows the active language as selected', async () => {
    setBrowserLanguages(['es-ES']);
    await renderWithI18n(<LanguageSwitcher />);

    expect(screen.getByLabelText('Idioma')).toHaveValue('es');
  });

  it('can be reached with the keyboard', async () => {
    setBrowserLanguages(['en-US']);
    const user = userEvent.setup();
    await renderWithI18n(<LanguageSwitcher />);

    await user.tab();

    expect(screen.getByLabelText('Language')).toHaveFocus();
  });

  it('changes the language without reloading and keeps the same control', async () => {
    setBrowserLanguages(['en-US']);
    const user = userEvent.setup();
    const { i18n } = await renderWithI18n(<LanguageSwitcher />);
    const control = screen.getByLabelText('Language');

    await user.selectOptions(control, 'es');

    expect(i18n.resolvedLanguage).toBe('es');
    expect(screen.getByLabelText('Idioma')).toBe(control);
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('es');
  });
});
