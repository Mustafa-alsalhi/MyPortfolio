import { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { uiData } from '../../data/ui.data';
import type { ProjectItem } from '../../types/portfolio.types';

interface ProjectPreviewProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectPreview({
  project,
  className = 'h-48',
}: ProjectPreviewProps) {
  const { t } = useLanguage();
  const [imageFailed, setImageFailed] = useState(false);

  const primaryImage = project.screenshots[0];
  const showImage = Boolean(primaryImage) && !imageFailed;

  if (showImage) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-slate-950 ${className}`}
      >
        <img
          src={primaryImage}
          alt={t(project.title)}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      aria-label={t(uiData.projects.previewLabel)}
      className={`relative overflow-hidden rounded-xl border border-slate-200/90 bg-gradient-to-br from-slate-100 via-white to-sky-50/70 p-4 dark:border-slate-800 dark:from-[#0B1120] dark:via-slate-900 dark:to-sky-950/30 ${className}`}
    >
      {/* Decorative UI Mockup Chrome */}
      <div className="flex h-full flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-sky-500/70" />
          </div>
          <span className="font-mono-ltr rounded-md bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-700 dark:text-sky-300">
            {t(project.categoryLabel)}
          </span>
        </div>

        <div className="my-auto py-2 text-start">
          <p className="line-clamp-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            {t(project.title)}
          </p>
          <p className="mt-1 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
            {t(project.subtitle)}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="font-mono-ltr rounded border border-slate-200/90 bg-white/80 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
