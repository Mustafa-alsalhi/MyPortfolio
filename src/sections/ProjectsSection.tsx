import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ProjectCard } from '../components/ui/ProjectCard';
import { ProjectModal } from '../components/ui/ProjectModal';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../contexts/LanguageContext';
import { projectsData } from '../data/projects.data';
import { uiData } from '../data/ui.data';
import type { ProjectCategoryId, ProjectItem } from '../types/portfolio.types';

const FILTER_ORDER: ProjectCategoryId[] = [
  'all',
  'erp',
  'platforms',
  'hospitality',
];

export function ProjectsSection() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryId>('all');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => {
    if (typeof window === 'undefined') {
      return null;
    }
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('project');
    return slug && projectsData.some((p) => p.slug === slug) ? slug : null;
  });

  const triggerButtonRef = useRef<HTMLButtonElement | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategoryId, number> = {
      all: projectsData.length,
      erp: 0,
      platforms: 0,
      hospitality: 0,
    };
    for (const project of projectsData) {
      counts[project.category] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') {
      return projectsData;
    }
    return projectsData.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedProject = useMemo(
    () => projectsData.find((p) => p.slug === selectedSlug) ?? null,
    [selectedSlug],
  );

  const syncUrlProjectParam = useCallback((slug: string | null) => {
    if (typeof window === 'undefined') {
      return;
    }
    const url = new URL(window.location.href);
    if (slug) {
      url.searchParams.set('project', slug);
    } else {
      url.searchParams.delete('project');
    }
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
  }, []);

  const handleOpenModal = useCallback(
    (project: ProjectItem, trigger: HTMLButtonElement) => {
      triggerButtonRef.current = trigger;
      setSelectedSlug(project.slug);
      syncUrlProjectParam(project.slug);
    },
    [syncUrlProjectParam],
  );

  const handleCloseModal = useCallback(() => {
    setSelectedSlug(null);
    syncUrlProjectParam(null);
    window.requestAnimationFrame(() => {
      triggerButtonRef.current?.focus();
    });
  }, [syncUrlProjectParam]);

  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      const slug = params.get('project');
      setSelectedSlug(
        slug && projectsData.some((p) => p.slug === slug) ? slug : null,
      );
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return (
    <section
      id="projects"
      className="border-t border-slate-200/70 py-16 dark:border-slate-800/70 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t(uiData.projects.eyebrow)}
          title={t(uiData.projects.title)}
          subtitle={t(uiData.projects.subtitle)}
        />

        {/* Category Filter Bar */}
        <div
          role="group"
          aria-label={t(uiData.projects.eyebrow)}
          className="mb-8 inline-flex flex-wrap gap-2 rounded-2xl border border-slate-200/90 bg-white/75 p-1.5 dark:border-slate-800 dark:bg-slate-900/75"
        >
          {FILTER_ORDER.map((categoryId) => {
            const isActive = activeCategory === categoryId;
            return (
              <button
                key={categoryId}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(categoryId)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 sm:text-sm ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                <span>{t(uiData.projects.filters[categoryId])}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[11px] ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {categoryCounts[categoryId]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.slug} delayMs={index * 80}>
              <ProjectCard project={project} onOpenModal={handleOpenModal} />
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </section>
  );
}
