import { isConfiguredValue, siteConfig } from '../../config/site.config';
import { useLanguage } from '../../contexts/LanguageContext';
import { navLinks, uiData } from '../../data/ui.data';

export function Footer() {
  const { t } = useLanguage();
  const hasLinkedin = isConfiguredValue(siteConfig.linkedinUrl);

  return (
    <footer className="border-t border-slate-200/80 bg-white/60 py-10 dark:border-slate-800/80 dark:bg-[#0B1120]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="space-y-1.5 text-start">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold text-sky-600 dark:text-sky-400">
              {siteConfig.brandName}
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t(siteConfig.ownerName)}
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {t(uiData.footer.copyright)}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500">
            {t(uiData.footer.tagline)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          {navLinks.slice(0, 5).map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-slate-600 transition hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:text-slate-400 dark:hover:text-sky-400"
            >
              {t(item.label)}
            </a>
          ))}
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-sky-600 transition hover:text-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
          >
            GitHub
          </a>
          {hasLinkedin && (
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-sky-600 transition hover:text-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:text-sky-400 dark:hover:text-sky-300"
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
