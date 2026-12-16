import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ServiceVisual } from '../components/visuals/ServiceVisual';
import { getServices, type ServiceId } from '../data/services';
import { useLanguage } from '../i18n/language';
import { track } from '../lib/analytics';
import { startInquiry } from '../lib/inquiry';

export function Services() {
  const { t, lang } = useLanguage();
  const services = getServices(lang);
  // Store the id so the open dialog re-renders in the new language if switched.
  const [activeId, setActiveId] = useState<ServiceId | null>(null);
  const active = services.find((s) => s.id === activeId) ?? null;

  const open = (id: ServiceId) => {
    setActiveId(id);
    track('service_learn_more', { service: id });
  };

  return (
    <section id="services" aria-labelledby="services-title" className="relative py-24 md:py-32">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="services-title"
            eyebrow={t.services.eyebrow}
            title={<>{t.services.title} <span className="text-gradient">{t.services.titleAccent}</span></>}
            intro={t.services.intro}
          />
          <Reveal delay={0.1}>
            <Button href="#contact" variant="secondary">
              {t.services.discuss} <ArrowRight className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 4) * 0.07} className="h-full">
              <Card interactive className="group flex h-full flex-col p-6">
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-lg border border-accent/25 bg-accent/10 text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                    <s.icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <span className="font-display text-xs text-muted/60">0{i + 1}</span>
                </div>
                <div className="mt-5 h-24 opacity-80 transition-opacity duration-500 group-hover:opacity-100">
                  <ServiceVisual kind={s.id} />
                </div>
                <h3 className="mt-5 text-lg font-medium text-fg">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.short}</p>
                <ul className="mt-4 space-y-1.5 text-[0.8rem] text-muted">
                  {s.features.slice(0, 3).map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="h-1 w-1 shrink-0 rounded-full bg-accent" /> {f}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => open(s.id)}
                  className="mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-medium text-fg transition-colors hover:text-accent"
                  aria-haspopup="dialog"
                >
                  {t.services.learnMore}
                  <span className="sr-only">{t.services.learnMoreAbout(s.title)}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={!!active} onClose={() => setActiveId(null)} labelledBy="service-modal-title" size="md">
        {active && (
          <div>
            <div className="relative border-b border-line/[0.08] bg-gradient-to-br from-accent/10 to-transparent px-6 pb-6 pt-14 sm:px-10">
              <div className="mx-auto h-40 max-w-sm">
                <ServiceVisual kind={active.id} />
              </div>
            </div>
            <div className="px-6 py-8 sm:px-10">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent">
                  <active.icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <h3 id="service-modal-title" className="text-2xl font-semibold">
                  {active.title}
                </h3>
              </div>
              <p className="mt-5 leading-relaxed text-muted">{active.description}</p>
              <h4 className="mt-8 text-xs font-medium uppercase tracking-[0.2em] text-fg">{t.services.included}</h4>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {active.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-fg/90">
                    <Check className="h-4 w-4 shrink-0 text-accent" /> {f}
                  </li>
                ))}
              </ul>
              <p className="mt-8 rounded-lg border border-line/[0.08] bg-surface/50 p-4 text-sm text-muted">
                <span className="font-medium text-fg">{t.services.idealFor}</span>
                {active.idealFor}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  onClick={() => {
                    const id = active.id;
                    setActiveId(null);
                    setTimeout(() => startInquiry({ service: id }), 250);
                  }}
                >
                  {t.services.discussService(active.title)} <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="secondary" onClick={() => setActiveId(null)}>
                  {t.services.back}
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
