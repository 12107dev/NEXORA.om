import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { motionEase } from '../components/ui/Reveal';
import { HeroVisual } from '../components/visuals/HeroVisual';
import { useLanguage } from '../i18n/language';
import { Link } from '../lib/router';

const line = {
  hidden: { y: '110%' },
  show: (i: number) => ({ y: '0%', transition: { duration: 1, ease: motionEase, delay: 0.15 + i * 0.12 } }),
};

export function Hero() {
  const { t, lang } = useLanguage();

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-[4.25rem]">
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,black,transparent)]" />
        <div className="absolute -left-40 top-10 h-[34rem] w-[34rem] animate-drift rounded-full bg-accent/[0.16] blur-[120px]" />
        <div className="absolute -right-20 top-40 h-[28rem] w-[28rem] animate-drift-alt rounded-full bg-cyan/[0.10] blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="container relative grid min-h-[calc(100svh-4.25rem)] items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        {/* key={lang} replays the entrance animation when the language changes */}
        <div key={lang}>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: motionEase }}
            className="inline-flex items-center gap-3 rounded-full border border-line/10 bg-surface/40 py-1.5 pe-4 ps-1.5 text-xs text-muted backdrop-blur"
          >
            <span className="rounded-full bg-accent/15 px-2.5 py-1 font-medium text-accent">{t.hero.badge}</span>
            {t.brand.tagline}
          </motion.p>

          <h1 id="hero-title" className="mt-7 text-display-xl font-semibold">
            {[t.hero.line1, t.hero.line2].map((text, i) => (
              <span key={text} className="block overflow-hidden pb-[0.06em]">
                <motion.span custom={i} variants={line} initial="hidden" animate="show" className={i === 1 ? 'block text-gradient' : 'block'}>
                  {text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: motionEase, delay: 0.55 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted"
          >
            {t.brand.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: motionEase, delay: 0.7 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Button href="#projects" size="lg">
              {t.hero.explore}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button href="#contact" size="lg" variant="secondary">
              {t.hero.start}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-line/[0.08] pt-6"
          >
            {t.hero.pillars.map(([k, v]) => (
              <div key={k}>
                <dt className="font-display text-sm font-medium text-fg">{k}</dt>
                <dd className="mt-1 text-xs text-muted">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative">
          <HeroVisual />
        </div>
      </div>

      <Link
        href="#services"
        aria-label={t.hero.scroll}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-muted transition hover:text-fg md:flex"
      >
        <span className="grid h-8 w-5 place-items-start justify-center rounded-full border border-line/20 pt-1.5">
          <ArrowDown className="h-3 w-3 animate-bounce" />
        </span>
      </Link>
    </section>
  );
}
