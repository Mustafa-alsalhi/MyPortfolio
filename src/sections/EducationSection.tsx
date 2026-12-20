import { useRef, useState, type KeyboardEvent } from 'react';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../contexts/LanguageContext';
import {
  certificationGroups,
  edraakCourses,
  educationsData,
} from '../data/profile.data';
import { uiData } from '../data/ui.data';

type EducationTabId = 'academic' | 'technical' | 'edraak';

const TAB_ORDER: EducationTabId[] = ['academic', 'technical', 'edraak'];

export function EducationSection() {
  const { language, isRtl, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<EducationTabId>('academic');
  const tabRefs = useRef<Record<EducationTabId, HTMLButtonElement | null>>({
    academic: null,
    technical: null,
    edraak: null,
  });

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const nextKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
    const prevKey = isRtl ? 'ArrowRight' : 'ArrowLeft';

    let nextIndex: number | null = null;
    if (event.key === nextKey) {
      nextIndex = (index + 1) % TAB_ORDER.length;
    } else if (event.key === prevKey) {
      nextIndex = (index - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = TAB_ORDER.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetTab = TAB_ORDER[nextIndex];
      setActiveTab(targetTab);
      tabRefs.current[targetTab]?.focus();
    }
  };

  return (
    <section
      id="education"
      className="border-t border-slate-200/70 py-16 dark:border-slate-800/70 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(uiData.education.eyebrow)}
          title={t(uiData.education.title)}
          subtitle={t(uiData.education.subtitle)}
        />

        {/* Accessible Tablist */}
        <div
          role="tablist"
          aria-label={t(uiData.education.title)}
          className="mb-8 inline-flex flex-wrap gap-2 rounded-2xl border border-slate-200/90 bg-white/80 p-1.5 dark:border-slate-800 dark:bg-slate-900/75"
        >
          {TAB_ORDER.map((tabId, index) => {
            const isSelected = activeTab === tabId;
            return (
              <button
                key={tabId}
                ref={(el) => {
                  tabRefs.current[tabId] = el;
                }}
                id={`edu-tab-${tabId}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`edu-panel-${tabId}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tabId)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 sm:text-sm ${
                  isSelected
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {t(uiData.education.tabs[tabId])}
              </button>
            );
          })}
        </div>

        {/* Academic Tab Panel */}
        {activeTab === 'academic' && (
          <div
            id="edu-panel-academic"
            role="tabpanel"
            aria-labelledby="edu-tab-academic"
            className="grid gap-6 md:grid-cols-3"
          >
            {educationsData.map((edu, index) => (
              <Reveal key={edu.id} delayMs={index * 70}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/75">
                  <div>
                    <span className="inline-block rounded-full border border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 text-xs font-semibold text-sky-700 dark:text-sky-300">
                      {t(edu.period)}
                    </span>
                    <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-slate-100">
                      {t(edu.degree)}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {t(edu.institution)}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-slate-200/70 pt-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
                    {t(edu.details)}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {/* Technical Certifications Tab Panel */}
        {activeTab === 'technical' && (
          <div
            id="edu-panel-technical"
            role="tabpanel"
            aria-labelledby="edu-tab-technical"
            className="grid gap-6 md:grid-cols-2"
          >
            {certificationGroups.map((group, index) => (
              <Reveal key={group.id} delayMs={index * 70}>
                <article className="h-full rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/75">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {t(group.issuer)}
                    </h3>
                    <span className="font-mono-ltr rounded-md border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                      {group.badge}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {group.items[language].map((cert) => (
                      <li
                        key={cert}
                        className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"
                        />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {/* Edraak & Professional Tab Panel */}
        {activeTab === 'edraak' && (
          <div
            id="edu-panel-edraak"
            role="tabpanel"
            aria-labelledby="edu-tab-edraak"
          >
            <Reveal>
              <div className="rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/75 sm:p-8">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {edraakCourses[language].map((course) => (
                    <div
                      key={course}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/90 px-4 py-3 text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-[#0B1120]/80 dark:text-slate-200"
                    >
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full bg-sky-500"
                      />
                      <span>{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
