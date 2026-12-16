import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Info, Monitor, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Reveal, motionEase } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { DesktopMockup, MobileMockup } from '../components/visuals/DeviceMockup';
import { categoryLabels, categoryOrder, categoryService, getProjects, type CategoryId } from '../data/projects';
import { useLanguage } from '../i18n/language';
import { track } from '../lib/analytics';
import { cn } from '../lib/cn';
import { startInquiry } from '../lib/inquiry';

function ConceptBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-0.5 text-[0.68rem] font-medium uppercase tracking-wider text-cyan">
      {label}
    </span>
  );
}

export function Projects() {
  const { t, lang } = useLanguage();
  const projects = getProjects(lang);
  const labels = categoryLabels[lang];
  const [filter, setFilter] = useState<'all' | CategoryId>('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const active = projects.find((p) => p.id === activeId) ?? null;
  const list = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
  const hasConcepts = projects.some((p) => p.concept);
  const filters: Array<'all' | CategoryId> = ['all', ...categoryOrder];

  const openProject = (id: string) => {
    setDevice('desktop');
    setActiveId(id);
    track('project_open', { project: id });
  };

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line/10 to-transparent" />
      <div className="container">
        <SectionHeading
          id="projects-title"
          eyebrow={t.projects.eyebrow}
          title={<>{t.projects.title} <span className="text-gradient">{t.projects.titleAccent}</span></>}
          intro={t.projects.intro}
        />

        {hasConcepts && (
          <Reveal className="mt-8">
            <p className="inline-flex items-start gap-2.5 rounded-lg border border-line/[0.08] bg-surface/40 px-4 py-3 text-sm text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
              {t.projects.notice}
            </p>
          </Reveal>
        )}

        <Reveal className="mt-10">
          <div role="group" aria-label={t.projects.filterLabel} className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {filters.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={cn(
                  'relative shrink-0 rounded-full border px-4 py-2 text-sm transition-colors duration-300',
                  filter === c ? 'border-accent/60 text-fg' : 'border-line/10 text-muted hover:border-line/25 hover:text-fg',
                )}
              >
                {filter === c && (
                  <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-accent/15" transition={{ type: 'spring', stiffness: 400, damping: 35 }} />
                )}
                {c === 'all' ? t.projects.all : labels[c]}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.ul layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: motionEase }}
              >
                <button
                  type="button"
                  onClick={() => openProject(p.id)}
                  aria-haspopup="dialog"
                  className="group block w-full overflow-hidden rounded-xl border border-line/[0.08] bg-surface/40 text-start transition-colors duration-500 hover:border-accent/30"
                >
                  <div className="relative overflow-hidden border-b border-line/[0.06] p-6 pb-0" style={{ background: `radial-gradient(120% 90% at 50% 0%, ${p.palette[0]}26, transparent 70%)` }}>
                    <div dir="ltr" className="relative transition-transform duration-700 ease-out group-hover:-translate-y-1.5">
                      <DesktopMockup project={p} className="w-[88%]" />
                      <MobileMockup project={p} className="absolute -bottom-6 right-0 w-[24%]" />
                    </div>
                  </div>
                  <div className="p-6 pt-8">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                      {p.concept && <ConceptBadge label={t.common.concept} />}
                      <span>{labels[p.category]}</span>
                      <span aria-hidden>·</span>
                      <span>{p.industry}</span>
                    </div>
                    <h3 className="mt-3 flex items-center justify-between gap-3 text-xl font-medium text-fg">
                      {p.name}
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t.projects.technologies}>
                      {p.tech.slice(0, 3).map((tech) => (
                        <li key={tech} dir="ltr" className="rounded border border-line/10 px-2 py-0.5 text-[0.7rem] text-muted">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {list.length === 0 && <p className="mt-10 text-muted">{t.projects.empty}</p>}
      </div>

      <Modal open={!!active} onClose={() => setActiveId(null)} labelledBy="project-modal-title">
        {active && (
          <article>
            <header className="px-6 pt-12 sm:px-10">
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                {active.concept && <ConceptBadge label={t.common.concept} />}
                <span>{labels[active.category]}</span>
                <span aria-hidden>·</span>
                <span>{active.industry}</span>
              </div>
              <h3 id="project-modal-title" className="mt-3 text-display-md font-semibold">
                {active.name}
              </h3>
              <p className="mt-3 max-w-2xl text-muted">{active.summary}</p>
              {active.concept && <p className="mt-4 text-xs text-muted/80">{t.projects.disclaimer}</p>}
            </header>

            <div className="mx-6 mt-8 rounded-xl border border-line/[0.08] p-4 sm:mx-10 sm:p-8" style={{ background: `radial-gradient(100% 80% at 50% 0%, ${active.palette[0]}30, transparent 75%)` }}>
              <div className="mb-6 flex justify-center">
                <div role="group" aria-label={t.projects.previewDevice} className="inline-flex rounded-lg border border-line/10 bg-bg/60 p-1">
                  {(['desktop', 'mobile'] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      aria-pressed={device === d}
                      onClick={() => setDevice(d)}
                      className={cn('inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition', device === d ? 'bg-accent text-white' : 'text-muted hover:text-fg')}
                    >
                      {d === 'desktop' ? <Monitor className="h-4 w-4" /> : <Smartphone className="h-4 w-4" />}
                      {d === 'desktop' ? t.projects.desktop : t.projects.mobile}
                    </button>
                  ))}
                </div>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={device}
                  dir="ltr"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="flex justify-center"
                >
                  {device === 'desktop' ? (
                    <DesktopMockup project={active} className="w-full max-w-3xl" />
                  ) : (
                    <MobileMockup project={active} className="w-[220px]" />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="grid gap-10 px-6 py-10 sm:px-10 md:grid-cols-[1.4fr_1fr]">
              <div className="space-y-8">
                <div>
                  <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{t.projects.brief}</h4>
                  <p className="mt-3 leading-relaxed text-fg/90">{active.brief}</p>
                </div>
                <div>
                  <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{t.projects.approach}</h4>
                  <ol className="mt-4 space-y-4">
                    {active.approach.map((a, i) => (
                      <li key={a} className="flex gap-4">
                        <span className="font-display text-sm text-muted">0{i + 1}</span>
                        <span className="leading-relaxed text-fg/90">{a}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <aside className="space-y-8">
                <div>
                  <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{t.projects.goals}</h4>
                  <ul className="mt-4 space-y-2.5 text-sm text-fg/90">
                    {active.designGoals.map((g) => (
                      <li key={g} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" /> {g}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{t.projects.technologies}</h4>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {active.tech.map((tech) => (
                      <li key={tech} dir="ltr" className="rounded-md border border-line/10 bg-surface/60 px-2.5 py-1 text-xs text-fg/90">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{t.projects.palette}</h4>
                  <div className="mt-4 flex gap-4">
                    {active.palette.map((c) => (
                      <span key={c} className="flex items-center gap-2 text-xs text-muted">
                        <span className="h-6 w-6 rounded border border-line/10" style={{ background: c }} /> <span dir="ltr">{c}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </aside>
            </div>

            <footer className="flex flex-col items-start justify-between gap-4 border-t border-line/[0.08] px-6 py-6 sm:flex-row sm:items-center sm:px-10">
              <p className="text-sm text-muted">{t.projects.similarPrompt}</p>
              <Button
                onClick={() => {
                  const svc = categoryService[active.category];
                  setActiveId(null);
                  setTimeout(() => startInquiry({ service: svc }), 250);
                }}
              >
                {t.projects.similarCta} <ArrowRight className="h-4 w-4" />
              </Button>
            </footer>
          </article>
        )}
      </Modal>
    </section>
  );
}
