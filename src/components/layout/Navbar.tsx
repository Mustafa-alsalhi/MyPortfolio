import { useEffect, useMemo, useState } from 'react';
import { isConfiguredValue, siteConfig } from '../../config/site.config';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useToast } from '../../contexts/ToastContext';
import { navLinks, uiData } from '../../data/ui.data';
import { useScrollSpy } from '../../hooks/useScrollSpy';

export function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const sectionIds = useMemo(() => navLinks.map((item) => item.id), []);
  const { activeId, scrollProgress } = useScrollSpy(sectionIds, 130);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const hasCv = isConfiguredValue(siteConfig.cvUrl);

  const handleCvClick = () => {
    if (hasCv) {
      window.open(siteConfig.cvUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    showToast(t(uiData.nav.cvComingSoon), 'info');
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-sky-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none"
      >
        {t(uiData.accessibility.skipToMain)}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-slate-200/80 bg-white/85 shadow-sm backdrop-blur-lg dark:border-slate-800/80 dark:bg-[#0B1120]/85'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#hero"
            className="group inline-flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 font-mono text-xs font-bold text-sky-600 transition-transform duration-200 group-hover:scale-105 dark:text-sky-400">
              &lt;/&gt;
            </span>
            <div className="flex flex-col text-start leading-tight">
              <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {siteConfig.displayName}
              </span>
              <span className="font-mono text-[11px] font-medium text-sky-600 dark:text-sky-400">
                {siteConfig.brandName}
              </span>
            </div>
          </a>

          <nav
            aria-label={language === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    isActive
                      ? 'bg-sky-500/12 text-sky-600 dark:bg-sky-400/15 dark:text-sky-300'
                      : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                  }`}
                >
                  {t(item.label)}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-sky-500 transition-all duration-300 dark:bg-sky-400 ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t(uiData.accessibility.toggleLanguage)}
              className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 bg-white/80 px-2.5 font-mono text-xs font-semibold text-slate-700 transition hover:border-sky-500/50 hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-700/80 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
            >
              {language === 'ar' ? 'EN' : 'AR'}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark
                  ? t(uiData.accessibility.toggleThemeLight)
                  : t(uiData.accessibility.toggleThemeDark)
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 transition hover:border-sky-500/50 hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-700/80 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
            >
              {isDark ? (
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 rotate-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 rotate-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={handleCvClick}
              className="hidden h-9 items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/10 px-3 text-xs font-semibold text-sky-700 transition hover:bg-sky-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:text-sky-300 sm:inline-flex"
            >
              <span>{t(uiData.nav.downloadCv)}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={
                mobileOpen
                  ? t(uiData.accessibility.closeMenu)
                  : t(uiData.accessibility.openMenu)
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 transition hover:border-sky-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-700/80 dark:bg-slate-900/75 dark:text-slate-200 lg:hidden"
            >
              {mobileOpen ? (
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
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
              ) : (
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* 2px Reading Progress Bar */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-transparent"
        >
          <div
            className="h-full bg-gradient-to-r from-sky-500 to-cyan-400 transition-[width] duration-75"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div
            id="mobile-navigation-drawer"
            className="border-t border-slate-200/80 bg-white/95 px-4 py-4 shadow-xl backdrop-blur-lg dark:border-slate-800/80 dark:bg-[#0B1120]/95 lg:hidden"
          >
            <nav
              aria-label={language === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}
              className="flex flex-col gap-1"
            >
              {navLinks.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-sky-500/12 text-sky-600 dark:bg-sky-400/15 dark:text-sky-300'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/80'
                    }`}
                  >
                    {t(item.label)}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleCvClick();
                }}
                className="mt-2 inline-flex items-center justify-center rounded-lg border border-sky-500/40 bg-sky-500/10 px-4 py-2.5 text-sm font-semibold text-sky-700 transition hover:bg-sky-500/20 dark:text-sky-300"
              >
                {t(uiData.nav.downloadCv)}
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
