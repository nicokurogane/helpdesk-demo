import userEvent from '@testing-library/user-event';
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import en from './i18n/en.json';
import es from './i18n/es.json';
import { renderWithI18n, setBrowserLanguages } from './test-utils';

describe('App', () => {
  it('shows the application title and tagline in English', async () => {
    setBrowserLanguages(['en-US']);
    await renderWithI18n(<App />);

    expect(screen.getByRole('heading', { level: 1, name: en.app.title })).toBeInTheDocument();
    expect(screen.getByText(en.app.tagline)).toBeInTheDocument();
  });

  it('shows all of its text in Spanish when that is the language (criterion 1)', async () => {
    setBrowserLanguages(['es-ES']);
    await renderWithI18n(<App />);

    expect(screen.getByRole('heading', { level: 1, name: es.app.title })).toBeInTheDocument();
    expect(screen.getByText(es.app.tagline)).toBeInTheDocument();
    expect(screen.queryByText(en.app.tagline)).not.toBeInTheDocument();
  });

  it('switches its text when the user picks another language (criterion 1)', async () => {
    setBrowserLanguages(['en-US']);
    const user = userEvent.setup();
    await renderWithI18n(<App />);

    await user.selectOptions(screen.getByLabelText(en.language.label), 'es');

    expect(screen.getByRole('heading', { level: 1, name: es.app.title })).toBeInTheDocument();
    expect(screen.queryByText(en.app.tagline)).not.toBeInTheDocument();
  });
});
