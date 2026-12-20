import type { MouseEvent } from 'react';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../contexts/LanguageContext';
import { servicesData } from '../data/profile.data';
import { uiData } from '../data/ui.data';
import type { ServiceItem } from '../types/portfolio.types';

function ServiceIcon({ iconName }: { iconName: ServiceItem['iconName'] }) {
  if (iconName === 'layers') {
    return (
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
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    );
  }
  if (iconName === 'database') {
    return (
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
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 18 0V5" />
        <path d="M3 12a9 3 0 0 0 18 0" />
      </svg>
    );
  }
  return (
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
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </svg>
  );
}

export function ServicesSection() {
  const { language, t } = useLanguage();

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      '--mx',
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      '--my',
      `${event.clientY - rect.top}px`,
    );
  };

  return (
    <section
      id="services"
      className="border-t border-slate-200/70 py-16 dark:border-slate-800/70 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(uiData.services.eyebrow)}
          title={t(uiData.services.title)}
          subtitle={t(uiData.services.subtitle)}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {servicesData.map((service, index) => (
            <Reveal key={service.id} delayMs={index * 90}>
              <article
                onMouseMove={handleMouseMove}
                className="spotlight-card flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/40 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-sky-400/40"
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                    <ServiceIcon iconName={service.iconName} />
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-slate-100">
                    {t(service.title)}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {t(service.description)}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-200/70 pt-4 dark:border-slate-800">
                    {service.deliverables[language].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-ltr rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
