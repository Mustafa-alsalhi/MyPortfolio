import { useLanguage } from '../../contexts/LanguageContext';
import { useToast } from '../../contexts/ToastContext';
import { uiData } from '../../data/ui.data';

export function ToastContainer() {
  const { toasts, dismissToast } = useToast();
  const { t } = useLanguage();

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-4 end-4 z-50 flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0"
    >
      {toasts.map((toast) => {
        const toneClass =
          toast.variant === 'success'
            ? 'border-emerald-500/35 bg-white/95 text-emerald-900 dark:bg-slate-900/95 dark:text-emerald-200'
            : toast.variant === 'error'
              ? 'border-rose-500/35 bg-white/95 text-rose-900 dark:bg-slate-900/95 dark:text-rose-200'
              : 'border-sky-500/35 bg-white/95 text-slate-900 dark:bg-slate-900/95 dark:text-slate-100';

        return (
          <div
            key={toast.id}
            role="status"
            className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg backdrop-blur-md transition-all ${toneClass}`}
          >
            <p className="leading-relaxed">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label={t(uiData.accessibility.dismissNotification)}
              className="mt-0.5 shrink-0 rounded-md p-1 text-slate-500 transition hover:bg-slate-200/60 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        );
      })}
    </div>
  );
}
