import { Compass, Eye, MapPin, ShieldCheck } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Emblem } from '../components/ui/Logo';
import { Reveal } from '../components/ui/Reveal';
import { getValues } from '../data/content';
import { useLanguage } from '../i18n/language';

export function About() {
  const { t, lang } = useLanguage();
  const a = t.about;
  const label = 'text-sm font-medium uppercase tracking-[0.2em] text-muted';

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute right-[-10rem] top-20 h-[30rem] w-[30rem] rounded-full bg-accent/10 blur-[130px]" />
      <div className="container relative">
        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">
              <span className="h-px w-6 bg-accent/70" aria-hidden />
              {a.eyebrow}
            </p>
            <h2 id="about-title" className="mt-5 text-display-lg font-semibold">
              {a.title} <span className="text-gradient">{a.titleAccent}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6 text-[1.05rem] leading-relaxed text-muted lg:col-span-6 lg:col-start-7 lg:pt-12">
            <p>{a.p1}</p>
            <p>{a.p2}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          <Reveal>
            <Card className="h-full p-8">
              <Eye className="h-5 w-5 text-accent" strokeWidth={1.6} />
              <h3 className={`mt-6 ${label}`}>{a.vision}</h3>
              <p className="mt-3 font-display text-xl leading-snug text-fg md:text-2xl">{a.visionText}</p>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="h-full p-8">
              <Compass className="h-5 w-5 text-accent" strokeWidth={1.6} />
              <h3 className={`mt-6 ${label}`}>{a.mission}</h3>
              <p className="mt-3 font-display text-xl leading-snug text-fg md:text-2xl">{a.missionText}</p>
            </Card>
          </Reveal>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <Card className="h-full p-8">
              <h3 className={label}>{a.values}</h3>
              <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {getValues(lang).map((v, i) => (
                  <div key={v.title} className="border-t border-line/[0.08] pt-4">
                    <dt className="flex items-baseline gap-3 font-display text-lg text-fg">
                      <span className="text-xs text-accent">0{i + 1}</span>
                      {v.title}
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-muted">{v.text}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="relative h-full overflow-hidden p-8">
              <div aria-hidden className="grid-bg absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
              <div className="relative">
                <MapPin className="h-5 w-5 text-accent" strokeWidth={1.6} />
                <h3 className={`mt-6 ${label}`}>{a.omanTitle}</h3>
                <p className="mt-3 font-display text-xl text-fg">{a.omanLead}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{a.omanText}</p>
                <p dir="ltr" className="mt-6 text-start font-mono text-xs tracking-wider text-muted/70 rtl:text-right">
                  23.5880° N · 58.3829° E
                </p>
              </div>
            </Card>
          </Reveal>
        </div>

        <Reveal className="mt-4">
          <Card className="grid gap-10 p-8 md:grid-cols-[auto_1fr_1fr] md:items-center md:p-12">
            <Emblem className="h-16 w-16" />
            <div>
              <h3 className={label}>{a.philosophy}</h3>
              <p className="mt-3 font-display text-2xl leading-snug text-fg">
                {a.philosophyA} <span className="text-muted">{a.philosophyB}</span>
              </p>
            </div>
            <div className="flex gap-4 border-t border-line/[0.08] pt-8 md:border-s md:border-t-0 md:ps-10 md:pt-0">
              <ShieldCheck className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.6} />
              <div>
                <h3 className="font-medium text-fg">{a.qualityTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{a.qualityText}</p>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
