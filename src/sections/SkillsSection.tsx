import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../contexts/LanguageContext';
import { skillCategories } from '../data/profile.data';
import { uiData } from '../data/ui.data';

export function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="skills"
      className="border-t border-slate-200/70 py-16 dark:border-slate-800/70 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(uiData.skills.eyebrow)}
          title={t(uiData.skills.title)}
          subtitle={t(uiData.skills.subtitle)}
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <Reveal key={category.id} delayMs={index * 70}>
              <article className="flex h-full flex-col rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-sm transition hover:border-sky-500/40 dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-sky-400/40">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-start">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {t(category.title)}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {t(category.subtitle)}
                    </p>
                  </div>
                  {(category.id === 'dotnet-backend' ||
                    category.id === 'frontend-mobile') && (
                    <span className="shrink-0 rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                      {t(uiData.skills.coreBadge)}
                    </span>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill.name}
                      className={`font-mono-ltr rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition ${
                        skill.featured
                          ? 'border-sky-500/45 bg-sky-500/12 text-sky-700 shadow-xs dark:border-sky-400/45 dark:bg-sky-400/15 dark:text-sky-300'
                          : 'border-slate-200 bg-slate-100/80 text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300'
                      }`}
                    >
                      {skill.name}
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
