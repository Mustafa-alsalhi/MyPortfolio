import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../contexts/LanguageContext';
import { aboutPillars } from '../data/profile.data';
import { uiData } from '../data/ui.data';

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="border-t border-slate-200/70 py-16 dark:border-slate-800/70 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(uiData.about.eyebrow)}
          title={t(uiData.about.title)}
          subtitle={t(uiData.about.subtitle)}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative Bio */}
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/75 sm:p-8">
              <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
                {t(uiData.about.bio)}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  'React',
                  'TypeScript',
                  'ASP.NET Core',
                  'Clean Architecture',
                  'SQL Server',
                  'Flutter',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-ltr rounded-lg border border-sky-500/25 bg-sky-500/10 px-3 py-1 font-mono text-xs font-medium text-sky-700 dark:text-sky-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Quick Info Card */}
          <Reveal delayMs={100} className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/75 sm:p-8">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {t(uiData.about.quickInfoTitle)}
              </h3>
              <dl className="mt-5 space-y-4">
                <div className="border-b border-slate-200/70 pb-3.5 dark:border-slate-800">
                  <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t(uiData.about.locationLabel)}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                    {t(uiData.about.locationValue)}
                  </dd>
                </div>
                <div className="border-b border-slate-200/70 pb-3.5 dark:border-slate-800">
                  <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t(uiData.about.languagesLabel)}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                    {t(uiData.about.languagesValue)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t(uiData.about.focusLabel)}
                  </dt>
                  <dd className="font-mono-ltr mt-1 font-mono text-xs font-semibold text-sky-600 dark:text-sky-400 sm:text-sm">
                    {t(uiData.about.focusValue)}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>

        {/* 3 Value Pillars */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {aboutPillars.map((pillar, index) => (
            <Reveal key={pillar.id} delayMs={index * 90}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white/80 p-6 transition hover:border-sky-500/40 dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-sky-400/40">
                <div>
                  <span className="font-mono text-xs font-bold text-sky-600 dark:text-sky-400">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-slate-100">
                    {t(pillar.title)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {t(pillar.description)}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {pillar.tags.map((tag) => (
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
