import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { motionEase } from '../components/ui/Reveal';
import { useLanguage } from '../i18n/language';

export function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="nf-title" className="relative flex min-h-[88vh] items-center overflow-hidden pt-[4.25rem]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_45%,black,transparent)]" />
        <div className="absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 animate-drift rounded-full bg-accent/[0.15] blur-[120px]" />
      </div>
      <div className="container relative text-center">
        {/* the emblem, with the tallest bar "missing" */}
        <div aria-hidden dir="ltr" className="mx-auto flex h-28 w-32 items-end justify-center gap-3">
          {[40, 70].map((h, i) => (
            <motion.span
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 1, delay: 0.2 + i * 0.15, ease: motionEase }}
              className="w-7 rounded-md bg-gradient-to-t from-[#1d4ed8] to-accent"
            />
          ))}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="h-full w-7 rounded-md border-2 border-dashed border-accent/50"
          />
        </div>
        <p className="eyebrow mt-10 justify-center">{t.notFound.eyebrow}</p>
        <h1 id="nf-title" className="mx-auto mt-4 max-w-2xl text-display-lg font-semibold">
          {t.notFound.title} <span className="text-gradient">{t.notFound.titleAccent}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-muted">{t.notFound.text}</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/">
            <ArrowLeft className="h-4 w-4" /> {t.common.backHome}
          </Button>
          <Button href="/#contact" variant="secondary">
            {t.nav.cta} <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
