import { ArrowRight, CalendarClock, Check, Layers3, Sparkles, Users } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { getPlans } from '../data/pricing';
import { useLanguage } from '../i18n/language';
import { track } from '../lib/analytics';
import { cn } from '../lib/cn';
import { startInquiry } from '../lib/inquiry';

export function Pricing() {
  const { t, lang } = useLanguage();
  const p = t.pricing;

  const request = (id: string, name: string) => {
    track('pricing_request_quote', { plan: id });
    startInquiry({ message: p.interestMsg(name) });
  };

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-40 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-[140px]" />
      <div className="container relative">
        <SectionHeading
          id="pricing-title"
          align="center"
          eyebrow={p.eyebrow}
          title={<>{p.title} <span className="text-gradient">{p.titleAccent}</span></>}
          intro={p.intro}
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {getPlans(lang).map((plan, i) => (
            <Reveal key={plan.id} delay={i * 0.08} className="h-full">
              <article
                aria-labelledby={`plan-${plan.id}`}
                className={cn(
                  'relative flex h-full flex-col rounded-xl border p-8 transition-colors duration-500',
                  plan.featured
                    ? 'border-accent/40 bg-gradient-to-b from-accent/[0.12] to-surface/40 shadow-glow'
                    : 'border-line/[0.08] bg-surface/40 hover:border-line/20',
                )}
              >
                {plan.featured && (
                  <span className="absolute -top-3 start-8 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[0.7rem] font-medium text-white">
                    <Sparkles className="h-3 w-3" /> {p.recommended}
                  </span>
                )}
                <h3 id={`plan-${plan.id}`} className="font-display text-2xl font-semibold text-fg">
                  {plan.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{plan.tagline}</p>

                <div className="mt-6 border-y border-line/[0.08] py-5">
                  {plan.price ? (
                    <p className="font-display text-3xl text-fg">
                      {plan.price.amount} <span className="text-base text-muted">{plan.price.currency}</span>
                    </p>
                  ) : (
                    <p className="font-display text-2xl text-fg">
                      {p.customQuote}
                      <span className="mt-1 block font-sans text-xs font-normal text-muted">{p.customQuoteNote}</span>
                    </p>
                  )}
                </div>

                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex gap-3">
                    <dt><Users className="h-4 w-4 text-accent" aria-label={p.idealFor} /></dt>
                    <dd className="text-muted">{plan.idealFor}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt><Layers3 className="h-4 w-4 text-accent" aria-label={p.scope} /></dt>
                    <dd className="text-muted">{plan.scope}</dd>
                  </div>
                  <div className="flex gap-3">
                    <dt><CalendarClock className="h-4 w-4 text-accent" aria-label={p.delivery} /></dt>
                    <dd className="text-muted">{plan.timeframe}</dd>
                  </div>
                </dl>

                <h4 className="mt-7 text-xs font-medium uppercase tracking-[0.2em] text-fg">{p.deliverables}</h4>
                <ul className="mt-3 space-y-2 text-sm text-fg/90">
                  {plan.deliverables.map((d) => (
                    <li key={d} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {d}</li>
                  ))}
                </ul>
                <h4 className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-fg">{p.included}</h4>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  {plan.features.map((d) => (
                    <li key={d} className="flex gap-2.5"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" /> {d}</li>
                  ))}
                </ul>

                <Button onClick={() => request(plan.id, plan.name)} variant={plan.featured ? 'primary' : 'secondary'} className="mt-8 w-full">
                  {p.requestQuote} <ArrowRight className="h-4 w-4" />
                </Button>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-5">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-dashed border-line/15 p-8 md:flex-row md:items-center">
            <div>
              <h3 className="font-display text-xl font-semibold text-fg">{p.customTitle}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{p.customText}</p>
            </div>
            <Button
              variant="secondary"
              onClick={() => {
                track('pricing_request_quote', { plan: 'custom' });
                startInquiry({ service: 'custom', message: p.customMsg });
              }}
            >
              {p.customCta} <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Reveal>
        <p className="mt-6 text-center text-xs text-muted">{p.footnote}</p>
      </div>
    </section>
  );
}
