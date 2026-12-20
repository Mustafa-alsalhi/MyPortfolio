import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../contexts/LanguageContext';
import { experiencesData } from '../data/profile.data';
import { uiData } from '../data/ui.data';

export function ExperienceSection() {
  const { language, t } = useLanguage();

  return (
    <section
      id="experience"
      className="border-t border-slate-200/70 py-16 dark:border-slate-800/70 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(uiData.experience.eyebrow)}
          title={t(uiData.experience.title)}
          subtitle={t(uiData.experience.subtitle)}
        />

        <div className="relative space-y-6 border-s-2 border-slate-200 ps-6 dark:border-slate-800 sm:ps-8">
          {experiencesData.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 90}>
              <article className="relative rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-sm transition hover:border-sky-500/40 dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-sky-400/40">
                <span
                  aria-hidden="true"
                  className="absolute -start-[33px] top-7 h-3.5 w-3.5 rounded-full border-2 border-sky-500 bg-white dark:bg-[#0B1120] sm:-start-[41px]"
                />

                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="text-start">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {t(item.role)}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-sky-600 dark:text-sky-400">
                      {t(item.organization)}
                    </p>
                  </div>

                  <div className="flex flex-col items-start text-xs text-slate-500 dark:text-slate-400 sm:items-end">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {t(item.period)}
                    </span>
                    <span className="mt-0.5">{t(item.location)}</span>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {t(item.description)}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {item.achievements[language].map((ach) => (
                    <li
                      key={ach}
                      className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"
                      />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
