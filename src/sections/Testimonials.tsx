import { Quote } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { testimonials } from '../data/content';
import { useLanguage } from '../i18n/language';

/**
 * Renders genuine client testimonials from `src/data/content.ts`.
 * While the list is empty it shows a placeholder — never fabricated reviews.
 */
export function Testimonials() {
  const { t } = useLanguage();

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="relative py-24 md:py-28">
      <div className="container">
        <SectionHeading id="testimonials-title" eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} align="center" />

        {testimonials.length > 0 ? (
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item, i) => (
              <Reveal key={item.name + i} delay={i * 0.08}>
                <Card className="h-full p-8">
                  <figure className="flex h-full flex-col">
                    <Quote className="h-6 w-6 text-accent" />
                    <blockquote className="mt-5 flex-1 leading-relaxed text-fg/90">“{item.quote}”</blockquote>
                    <figcaption className="mt-6 border-t border-line/[0.08] pt-5 text-sm">
                      <span className="block font-medium text-fg">{item.name}</span>
                      <span className="text-muted">
                        {item.role}
                        {item.company ? `, ${item.company}` : ''}
                      </span>
                    </figcaption>
                  </figure>
                </Card>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="mx-auto mt-14 max-w-3xl">
            <div className="relative overflow-hidden rounded-xl border border-line/[0.08] bg-surface/40 px-8 py-14 text-center">
              {/* faint ghost cards behind the message */}
              <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center gap-4 opacity-40 [mask-image:radial-gradient(closest-side,transparent_35%,black)]">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-40 w-56 shrink-0 rounded-lg border border-line/10 p-4">
                    <span className="block h-1.5 w-3/4 rounded bg-line/10" />
                    <span className="mt-2 block h-1.5 w-full rounded bg-line/10" />
                    <span className="mt-2 block h-1.5 w-2/3 rounded bg-line/10" />
                  </div>
                ))}
              </div>
              <div className="relative">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-accent/25 bg-accent/10">
                  <Quote className="h-5 w-5 text-accent" />
                </span>
                <p className="mt-6 font-display text-xl text-fg">{t.testimonials.emptyTitle}</p>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">{t.testimonials.emptyText}</p>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
