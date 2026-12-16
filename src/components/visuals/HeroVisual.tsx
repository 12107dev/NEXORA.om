import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import { useLanguage } from '../../i18n/language';
import { motionEase } from '../ui/Reveal';

/**
 * Abstract hero composition: the ascending three-bar emblem rendered as
 * luminous glass columns inside orbit rings, with floating interface fragments.
 * Subtle pointer parallax on desktop; static under reduced motion.
 */
export function HeroVisual() {
  const { t } = useLanguage();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const rx = useTransform(sy, [-1, 1], [6, -6]);
  const ry = useTransform(sx, [-1, 1], [-8, 8]);
  const fx = useTransform(sx, [-1, 1], [-14, 14]);
  const fy = useTransform(sy, [-1, 1], [-10, 10]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [mx, my]);

  const bars = [
    { h: '38%', delay: 0.5, o: 0.6 },
    { h: '62%', delay: 0.65, o: 0.8 },
    { h: '88%', delay: 0.8, o: 1 },
  ];

  return (
    // dir="ltr": the emblem is a brand mark and always ascends left → right, in every language.
    <div dir="ltr" className="relative mx-auto aspect-square w-full max-w-[560px] [perspective:1200px]" aria-hidden>
      {/* orbit rings */}
      <div className="absolute inset-0 animate-spin-slow rounded-full border border-line/[0.07]">
        <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_12px_rgb(var(--cyan))]" />
      </div>
      <div className="absolute inset-[12%] rounded-full border border-dashed border-line/[0.08]" />
      <div className="absolute inset-[26%] rounded-full border border-accent/20" />
      <div className="absolute inset-[22%] rounded-full bg-accent/20 blur-[80px]" />

      {/* emblem columns */}
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="absolute inset-[24%] flex items-end justify-center gap-[7%] [transform-style:preserve-3d]">
        {bars.map((b, i) => (
          <motion.div
            key={i}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: b.h, opacity: b.o }}
            transition={{ duration: 1.3, delay: b.delay, ease: motionEase }}
            className="relative w-[22%] overflow-hidden rounded-md border border-white/20"
            style={{
              background: 'linear-gradient(180deg, rgb(var(--cyan) / 0.9) 0%, rgb(var(--accent) / 0.85) 45%, rgb(29 78 216 / 0.35) 100%)',
              boxShadow: '0 0 60px -10px rgb(var(--accent) / 0.8), inset 0 1px 0 rgba(255,255,255,.5)',
            }}
          >
            <span className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white/30 to-transparent" />
          </motion.div>
        ))}
      </motion.div>

      {/* floating UI fragments */}
      <motion.div
        style={{ x: fx, y: fy }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.9, ease: motionEase }}
        className="panel absolute left-[2%] top-[18%] w-[38%] p-3 shadow-card"
      >
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-cyan" />
          <span className="h-1.5 w-16 rounded bg-line/20" />
        </div>
        <div className="mt-3 flex h-10 items-end gap-1">
          {[30, 55, 40, 70, 60, 90, 75].map((h, i) => (
            <span key={i} className="flex-1 rounded-sm bg-gradient-to-t from-accent/30 to-accent" style={{ height: `${h}%` }} />
          ))}
        </div>
      </motion.div>

      <motion.div
        style={{ x: useTransform(fx, (v) => -v), y: useTransform(fy, (v) => -v) }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.9, ease: motionEase }}
        className="panel absolute bottom-[14%] right-[0%] w-[42%] p-3 shadow-card"
      >
        <span className="block h-1.5 w-12 rounded bg-accent" />
        <span className="mt-2 block h-2 w-3/4 rounded bg-fg/70" />
        <span className="mt-1.5 block h-1.5 w-1/2 rounded bg-line/20" />
        <div className="mt-3 flex gap-1.5">
          <span className="h-4 w-12 rounded bg-accent/80" />
          <span className="h-4 w-10 rounded border border-line/20" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.6, duration: 0.8, ease: motionEase }}
        className="panel absolute right-[8%] top-[10%] flex items-center gap-2 px-3 py-2 text-[0.68rem] text-muted shadow-card"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan/60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
        </span>
        {t.hero.visualTag}
      </motion.div>
    </div>
  );
}
