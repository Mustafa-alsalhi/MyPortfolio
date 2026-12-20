import { useLanguage } from '../contexts/LanguageContext';
import { uiData } from '../data/ui.data';

interface NotFoundPageProps {
  onGoHome: () => void;
}

export function NotFoundPage({ onGoHome }: NotFoundPageProps) {
  const { isRtl, t } = useLanguage();

  return (
    <main
      id="main-content"
      className="flex min-h-[75vh] items-center justify-center px-4 py-24 sm:px-6"
    >
      <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white/80 p-8 text-center shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80 sm:p-10">
        <p className="font-mono text-5xl font-bold text-sky-600 dark:text-sky-400">
          {uiData.notFound.code}
        </p>
        <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-slate-100">
          {t(uiData.notFound.title)}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          {t(uiData.notFound.description)}
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <svg
            aria-hidden="true"
            className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          <span>{t(uiData.notFound.backHome)}</span>
        </button>
      </div>
    </main>
  );
}
