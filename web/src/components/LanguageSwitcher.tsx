import { useTranslation } from 'react-i18next';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES, isSupportedLanguage, setLanguage } from '../i18n';

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const current = i18n.resolvedLanguage ?? DEFAULT_LANGUAGE;

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="language-select" className="text-sm text-slate-700">
        {t('language.label')}
      </label>
      <select
        id="language-select"
        value={current}
        onChange={(event) => {
          const next = event.target.value;
          if (isSupportedLanguage(next)) void setLanguage(i18n, next);
        }}
        className="rounded border border-slate-400 bg-white px-2 py-1 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        {SUPPORTED_LANGUAGES.map((language) => (
          <option key={language} value={language} lang={language}>
            {t(`language.names.${language}`, { lng: language })}
          </option>
        ))}
      </select>
    </div>
  );
}
