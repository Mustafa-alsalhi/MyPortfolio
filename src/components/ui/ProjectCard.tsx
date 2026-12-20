import type { MouseEvent } from 'react';
import { isConfiguredValue } from '../../config/site.config';
import { useLanguage } from '../../contexts/LanguageContext';
import { uiData } from '../../data/ui.data';
import type { ProjectItem } from '../../types/portfolio.types';
import { ProjectPreview } from './ProjectPreview';

interface ProjectCardProps {
  project: ProjectItem;
  onOpenModal: (project: ProjectItem, trigger: HTMLButtonElement) => void;
}

export function ProjectCard({ project, onOpenModal }: ProjectCardProps) {
  const { isRtl, t } = useLanguage();
  const hasLiveDemo = isConfiguredValue(project.liveDemoUrl);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty('--mx', `${x}px`);
    event.currentTarget.style.setProperty('--my', `${y}px`);
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      className="spotlight-card group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/85 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-sky-400/40"
    >
      <div>
        <ProjectPreview project={project} />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 font-semibold text-sky-700 dark:text-sky-300">
            {t(project.categoryLabel)}
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            {t(project.period)}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900 dark:text-slate-100">
          {t(project.title)}
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {t(project.summary)}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="font-mono-ltr rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 6 && (
            <span className="font-mono-ltr rounded-md border border-slate-200 bg-slate-100/60 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
              +{project.techStack.length - 6}
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-4 dark:border-slate-800">
        <button
          type="button"
          onClick={(e) => onOpenModal(project, e.currentTarget)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <span>{t(uiData.projects.viewDetails)}</span>
          <svg
            aria-hidden="true"
            className={`h-3.5 w-3.5 ${isRtl ? 'rotate-180' : ''}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-sky-500/50 hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
        >
          <span>{t(uiData.projects.sourceCode)}</span>
        </a>

        {hasLiveDemo && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:text-emerald-300"
          >
            <span>{t(uiData.projects.liveDemo)}</span>
          </a>
        )}
      </div>
    </article>
  );
}
