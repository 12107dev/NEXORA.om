import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useRef, useState, type KeyboardEvent } from 'react';
import { Reveal, motionEase } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { getProcessSteps } from '../data/content';
import { useLanguage } from '../i18n/language';
import { cn } from '../lib/cn';

export function Process() {
  const { t, lang, dir } = useLanguage();
  const processSteps = getProcessSteps(lang);
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const step = processSteps[active];
  const last = processSteps.length - 1;
  const rtl = dir === 'rtl';

  const go = (i: number, focus = false) => {
    const next = Math.max(0, Math.min(last, i));
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  };

  // WAI-ARIA tabs keyboard pattern — arrow keys follow the reading direction.
  const onKey = (e: KeyboardEvent) => {
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const back = rtl ? 'ArrowRight' : 'ArrowLeft';
    if (e.key === forward || e.key === 'ArrowDown') { e.preventDefault(); go(active === last ? 0 : active + 1, true); }
    if (e.key === back || e.key === 'ArrowUp') { e.preventDefault(); go(active === 0 ? last : active - 1, true); }
    if (e.key === 'Home') { e.preventDefault(); go(0, true); }
    if (e.key === 'End') { e.preventDefault(); go(last, true); }
  };

  return (
    <section id="process" aria-labelledby="process-title" className="relative border-y border-line/[0.06] bg-elev/40 py-24 md:py-32">
      <div className="container">
        <SectionHeading
          id="process-title"
          eyebrow={t.process.eyebrow}
          title={<>{t.process.title} <span className="text-gradient">{t.process.titleAccent}</span></>}
          intro={t.process.intro}
        />

        <Reveal className="mt-16">
          {/* Timeline */}
          <div className="relative">
            <div aria-hidden className="absolute inset-x-0 top-[1.375rem] hidden h-px bg-line/10 md:block" />
            <motion.div
              aria-hidden
              className="absolute start-0 top-[1.375rem] hidden h-px bg-gradient-to-r from-accent to-cyan md:block rtl:bg-gradient-to-l"
              animate={{ width: `${(active / last) * 100}%` }}
              transition={{ duration: 0.7, ease: motionEase }}
            />
            <div role="tablist" aria-label={t.process.tablist} onKeyDown={onKey} className="relative grid gap-3 md:grid-cols-5 md:gap-4">
              {processSteps.map((s, i) => {
                const selected = i === active;
                const done = i < active;
                return (
                  <button
                    key={s.n}
                    ref={(el) => (tabs.current[i] = el)}
                    role="tab"
                    id={`step-tab-${i}`}
                    aria-selected={selected}
                    aria-controls="step-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => go(i)}
                    className={cn(
                      'group flex items-center gap-4 rounded-lg p-2 text-start transition md:flex-col md:items-start md:gap-5 md:p-0',
                      selected ? 'bg-surface/60 md:bg-transparent' : '',
                    )}
                  >
                    <span
                      className={cn(
                        'relative grid h-11 w-11 shrink-0 place-items-center rounded-full border font-display text-sm transition-all duration-500',
                        selected
                          ? 'border-accent bg-accent text-white shadow-glow'
                          : done
                            ? 'border-accent/50 bg-bg text-accent'
                            : 'border-line/15 bg-bg text-muted group-hover:border-line/40 group-hover:text-fg',
                      )}
                    >
                      {done ? <Check className="h-4 w-4" /> : s.n}
                    </span>
                    <span>
                      <span className={cn('block font-display text-lg transition-colors', selected ? 'text-fg' : 'text-muted group-hover:text-fg')}>
                        {s.title}
                      </span>
                      <span className="mt-1 block text-sm text-muted">{s.text}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail panel */}
          <div id="step-panel" role="tabpanel" aria-labelledby={`step-tab-${active}`} className="mt-12 overflow-hidden rounded-xl border border-line/[0.08] bg-surface/50">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${lang}-${active}`}
                initial={{ opacity: 0, x: rtl ? -16 : 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: rtl ? 16 : -16 }}
                transition={{ duration: 0.4, ease: motionEase }}
                className="grid gap-8 p-8 md:grid-cols-[auto_1fr_1fr] md:items-center md:p-10"
              >
                <span className="font-display text-6xl font-semibold text-accent/25 md:text-7xl">{step.n}</span>
                <div>
                  <h3 className="text-2xl font-semibold text-fg">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{step.detail}</p>
                </div>
                <ul className="space-y-2.5 border-t border-line/[0.08] pt-6 md:border-s md:border-t-0 md:ps-10 md:pt-0">
                  {step.outputs.map((o) => (
                    <li key={o} className="flex items-center gap-2.5 text-sm text-fg/90">
                      <Check className="h-4 w-4 shrink-0 text-accent" /> {o}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
            <div className="flex items-center justify-between border-t border-line/[0.08] px-8 py-4 text-sm md:px-10">
              <button type="button" onClick={() => go(active - 1)} disabled={active === 0} className="inline-flex items-center gap-2 text-muted transition hover:text-fg disabled:opacity-30">
                <ArrowLeft className="h-4 w-4" /> {t.process.prev}
              </button>
              <span className="text-xs text-muted" aria-live="polite">
                {t.process.stepOf(active + 1, processSteps.length)}
              </span>
              <button type="button" onClick={() => go(active + 1)} disabled={active === last} className="inline-flex items-center gap-2 text-muted transition hover:text-fg disabled:opacity-30">
                {t.process.next} <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
