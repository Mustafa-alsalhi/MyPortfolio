import { useEffect, useRef } from 'react';
import { isConfiguredValue } from '../../config/site.config';
import { useLanguage } from '../../contexts/LanguageContext';
import { uiData } from '../../data/ui.data';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';
import type { ProjectItem, ProjectMetric } from '../../types/portfolio.types';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function ModalMetricCard({ metric }: { metric: ProjectMetric }) {
  const { t } = useLanguage();
  const hasPlus = metric.value.startsWith('+');
  const numeric = Number.parseInt(metric.value.replace(/[^\d]/g, ''), 10);
  const animated = useAnimatedCounter(
    Number.isNaN(numeric) ? 0 : numeric,
    true,
    800,
  );

  return (
    <div className="rounded-xl border border-sky-500/25 bg-sky-500/8 px-4 py-3 text-center">
      <div className="font-mono text-2xl font-bold text-sky-600 dark:text-sky-400">
        {Number.isNaN(numeric)
          ? metric.value
          : `${hasPlus ? '+' : ''}${animated}`}
      </div>
      <div className="mt-0.5 text-xs font-medium text-slate-700 dark:text-slate-300">
        {t(metric.label)}
      </div>
    </div>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { language, t } = useLanguage();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const hasLiveDemo = isConfiguredValue(project.liveDemoUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm transition-opacity"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0F172A] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="text-start">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-xs font-semibold text-sky-700 dark:text-sky-300">
                {t(project.categoryLabel)}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {t(project.period)}
              </span>
            </div>
            <h2
              id="project-modal-title"
              className="mt-2 text-xl font-bold text-slate-900 dark:text-slate-100 sm:text-2xl"
            >
              {t(project.title)}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t(project.subtitle)}
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t(uiData.accessibility.closeModal)}
            className="shrink-0 rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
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
          </button>
        </div>

        <div className="mt-5">
          <ProjectPreview project={project} className="h-44 sm:h-52" />
        </div>

        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <ModalMetricCard key={metric.value} metric={metric} />
            ))}
          </div>
        )}

        <div className="mt-6 space-y-5 text-start">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t(uiData.projects.modalProblem)}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t(project.problem)}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t(uiData.projects.modalSolution)}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t(project.solution)}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t(uiData.projects.modalArchitecture)}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t(project.architecture)}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t(uiData.projects.modalHighlights)}
            </h3>
            <ul className="mt-2 space-y-2">
              {project.highlights[language].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t(uiData.projects.modalTechStack)}
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-ltr rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <span>{t(uiData.projects.sourceCode)}</span>
            </a>

            {hasLiveDemo ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
              >
                <span>{t(uiData.projects.liveDemo)}</span>
              </a>
            ) : (
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {t(uiData.projects.liveDemoSoon)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
