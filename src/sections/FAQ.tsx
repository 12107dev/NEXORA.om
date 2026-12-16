import { AnimatePresence, motion } from 'framer-motion';
import { Mail, Plus } from 'lucide-react';
import { useState } from 'react';
import { site } from '../config/site';
import { Button } from '../components/ui/Button';
import { Reveal, motionEase } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { getFaqs } from '../data/content';
import { useLanguage } from '../i18n/language';
import { cn } from '../lib/cn';

export function FAQ() {
  const { t, lang } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative border-t border-line/[0.06] py-24 md:py-32">
      <div className="container grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="faq-title" eyebrow={t.faq.eyebrow} title={t.faq.title} intro={t.faq.intro} />
          <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
            <Button href="#contact" variant="secondary" size="sm">{t.faq.ask}</Button>
            <Button href={`mailto:${site.email}`} variant="ghost" size="sm">
              <Mail className="h-4 w-4" /> <span dir="ltr">{site.email}</span>
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <ul className="border-t border-line/[0.08]">
            {getFaqs(lang).map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={i} className="border-b border-line/[0.08]">
                  <h3>
                    <button
                      type="button"
                      id={`faq-btn-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-start"
                    >
                      <span className={cn('font-display text-[1.05rem] transition-colors md:text-lg', isOpen ? 'text-fg' : 'text-fg/80 group-hover:text-fg')}>
                        {f.q}
                      </span>
                      <span
                        className={cn(
                          'grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-500',
                          isOpen ? 'rotate-45 border-accent bg-accent text-white' : 'border-line/15 text-muted group-hover:border-line/40',
                        )}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-btn-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: motionEase }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 pe-12 leading-relaxed text-muted">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
