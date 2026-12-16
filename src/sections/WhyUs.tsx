import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { getReasons } from '../data/content';
import { useLanguage } from '../i18n/language';

export function WhyUs() {
  const { t, lang } = useLanguage();

  return (
    <section id="why" aria-labelledby="why-title" className="relative py-24 md:py-32">
      <div className="container">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="why-title"
              eyebrow={t.why.eyebrow}
              title={<>{t.why.title} <span className="text-gradient">{t.why.titleAccent}</span></>}
              intro={t.why.intro}
            />
          </div>

          <ul className="grid overflow-hidden rounded-xl border border-line/[0.08] sm:grid-cols-2">
            {getReasons(lang).map((r, i) => (
              <li key={r.title} className="group relative border-line/[0.08] [&:not(:last-child)]:border-b sm:[&:nth-child(odd)]:border-e sm:[&:nth-last-child(2)]:border-b-0">
                <Reveal delay={(i % 2) * 0.08} className="relative h-full p-7 transition-colors duration-500 hover:bg-surface/60">
                  <span aria-hidden className="absolute start-0 top-0 h-px w-0 bg-gradient-to-r from-accent to-cyan transition-all duration-700 group-hover:w-full rtl:bg-gradient-to-l" />
                  <r.icon className="h-5 w-5 text-accent transition-transform duration-500 group-hover:-translate-y-0.5" strokeWidth={1.6} />
                  <h3 className="mt-5 font-display text-lg text-fg">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{r.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
