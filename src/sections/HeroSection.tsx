import { siteConfig } from '../config/site.config';
import { useLanguage } from '../contexts/LanguageContext';
import { architectureNodes, heroStats } from '../data/profile.data';
import { uiData } from '../data/ui.data';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import type { HeroStat } from '../types/portfolio.types';

function HeroStatCard({ stat, trigger }: { stat: HeroStat; trigger: boolean }) {
  const { t } = useLanguage();
  const animatedValue = useAnimatedCounter(stat.numericValue ?? 0, trigger, 800);

  return (
    <div className="rounded-2xl border border-slate-200/85 bg-white/80 p-4 backdrop-blur-sm transition hover:border-sky-500/40 dark:border-slate-800/90 dark:bg-slate-900/75 dark:hover:border-sky-400/40">
      <div className="font-mono text-2xl font-bold text-sky-600 dark:text-sky-400">
        {stat.numericValue !== undefined
          ? `${animatedValue}${stat.suffix ?? ''}`
          : stat.valueText
            ? t(stat.valueText)
            : ''}
      </div>
      <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
        {t(stat.label)}
      </div>
      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
        {t(stat.detail)}
      </p>
    </div>
  );
}

export function HeroSection() {
  const { language, isRtl, t } = useLanguage();
  const { ref: statsRef, isVisible: statsVisible } =
    useRevealOnScroll<HTMLDivElement>({ threshold: 0.15 });

  return (
    <section
      id="hero"
      className="relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      {/* Subtle geometric dot grid & ambient glow */}
      <div
        aria-hidden="true"
        className="bg-hero-grid pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="ambient-glow pointer-events-none absolute -top-24 start-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl dark:bg-sky-400/12"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Value & Identity Column */}
          <div className="lg:col-span-7 text-start">
            <div
              className="hero-stagger inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
              style={{ animationDelay: '40ms' }}
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-emerald-500"
              />
              <span className="leading-snug">
                {t(uiData.hero.availabilityBadge)}
              </span>
            </div>

            <p
              className="hero-stagger mt-6 text-sm font-medium text-slate-600 dark:text-slate-400 sm:text-base"
              style={{ animationDelay: '110ms' }}
            >
              {t(uiData.hero.greeting)}{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {t(uiData.hero.name)}
              </span>
            </p>

            <h1
              className="hero-stagger mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl lg:text-5xl"
              style={{ animationDelay: '180ms' }}
            >
              {language === 'ar' ? (
                <>
                  مطور برمجيات متكامل{' '}
                  <span className="block sm:inline text-shimmer font-mono-ltr">
                    Full Stack React &amp; .NET
                  </span>{' '}
                  Developer
                </>
              ) : (
                <>
                  Full Stack{' '}
                  <span className="text-shimmer">React &amp; .NET</span>{' '}
                  Developer
                </>
              )}
            </h1>

            <p
              className="hero-stagger font-mono-ltr mt-3 font-mono text-xs font-medium text-sky-700 dark:text-sky-300 sm:text-sm"
              style={{ animationDelay: '240ms' }}
            >
              {t(uiData.hero.techSupportLine)}
            </p>

            <p
              className="hero-stagger mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
              style={{ animationDelay: '300ms' }}
            >
              {t(uiData.hero.valueProposition)}
            </p>

            <div
              className="hero-stagger mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: '360ms' }}
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <span>{t(uiData.hero.primaryCta)}</span>
                <svg
                  aria-hidden="true"
                  className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`}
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
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-sky-500/50 hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-sky-400/50 dark:hover:text-sky-400"
              >
                {t(uiData.hero.secondaryCta)}
              </a>

              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/70 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:text-white"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
                </svg>
                <span>{t(uiData.hero.githubCta)}</span>
              </a>
            </div>
          </div>

          {/* Architectural Blueprint Card */}
          <div
            className="hero-stagger lg:col-span-5"
            style={{ animationDelay: '260ms' }}
          >
            <div className="rounded-2xl border border-slate-200/90 bg-white/85 p-5 shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/85 sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-3.5 dark:border-slate-800">
                <div className="text-start">
                  <p className="text-xs font-semibold text-sky-600 dark:text-sky-400">
                    {siteConfig.brandName}
                  </p>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {t(uiData.hero.archCardTitle)}
                  </h2>
                </div>
                <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  Clean Arch
                </span>
              </div>

              <div className="mt-5 space-y-2">
                {architectureNodes.map((node, index) => (
                  <div key={node.label}>
                    <div className="flex items-center justify-between rounded-xl border border-slate-200/90 bg-slate-50/90 px-4 py-3 dark:border-slate-800 dark:bg-[#0B1120]/90">
                      <div className="text-start">
                        <div className="font-mono-ltr font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                          {node.label}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                          {t(node.sub)}
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full bg-sky-500/80 ring-4 ring-sky-500/15"
                      />
                    </div>

                    {index < architectureNodes.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="flex justify-center py-1"
                      >
                        <svg
                          className="h-6 w-4 text-sky-500"
                          viewBox="0 0 16 24"
                          fill="none"
                        >
                          <line
                            x1="8"
                            y1="0"
                            x2="8"
                            y2="24"
                            stroke="currentColor"
                            strokeOpacity="0.25"
                            strokeWidth="2"
                          />
                          <line
                            x1="8"
                            y1="0"
                            x2="8"
                            y2="24"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="svg-beam"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <p className="mt-4 text-center font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {t(uiData.hero.archCardSubtitle)}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Hero Metrics */}
        <div
          ref={statsRef}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {heroStats.map((stat) => (
            <HeroStatCard key={stat.id} stat={stat} trigger={statsVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
