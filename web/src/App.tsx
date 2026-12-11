import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './components/LanguageSwitcher';

export function App() {
  const { t } = useTranslation();

  return (
    <main className="mx-auto max-w-3xl p-6">
      <div className="flex justify-end">
        <LanguageSwitcher />
      </div>
      <h1 className="text-2xl font-semibold text-slate-900">{t('app.title')}</h1>
      <p className="mt-2 text-slate-700">{t('app.tagline')}</p>
    </main>
  );
}
