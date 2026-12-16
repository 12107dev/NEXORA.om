import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navItems } from '../../config/site';
import { useLanguage } from '../../i18n/language';
import { cn } from '../../lib/cn';
import { Link } from '../../lib/router';
import { useActiveSection } from '../../lib/useActiveSection';
import { Button } from '../ui/Button';
import { LanguageToggle } from '../ui/LanguageToggle';
import { Logo } from '../ui/Logo';
import { ThemeToggle } from '../ui/ThemeToggle';

export function Navbar({ isHome }: { isHome: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t, dir } = useLanguage();
  const active = useActiveSection(navItems, isHome);
  const href = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener('change', close);
    return () => mq.removeEventListener('change', close);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled || open
          ? 'border-b border-line/[0.07] bg-bg/75 backdrop-blur-xl backdrop-saturate-150'
          : 'border-b border-transparent',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:text-white"
      >
        {t.nav.skip}
      </a>
      <nav aria-label={t.nav.primary} className="container flex h-[4.25rem] items-center justify-between gap-6">
        <Link href={isHome ? '#home' : '/'} aria-label={t.nav.homeLink} className="shrink-0 rounded-md">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((id) => {
            const isActive = isHome && active === id;
            return (
              <li key={id}>
                <Link
                  href={href(id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative whitespace-nowrap rounded-md px-3 py-2 text-[0.88rem] transition-colors duration-300',
                    dir === 'rtl' && 'px-2.5 text-[0.9rem]',
                    isActive ? 'text-fg' : 'text-muted hover:text-fg',
                  )}
                >
                  {t.nav[id]}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-3 -bottom-[1px] h-px bg-gradient-to-r from-accent to-cyan"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          {/* Arabic labels are longer: between lg and xl the "Contact" link stands in for the CTA */}
          <Button href={href('contact')} size="sm" className={cn('hidden sm:inline-flex', dir === 'rtl' && 'lg:hidden xl:inline-flex')}>
            {t.nav.cta}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line/10 text-fg lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 4.25rem)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto border-t border-line/[0.06] lg:hidden"
          >
            <ul className="container flex flex-col py-6">
              {navItems.map((id, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: dir === 'rtl' ? 12 : -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.035 }}
                >
                  <Link
                    href={href(id)}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex items-center justify-between border-b border-line/[0.06] py-4 font-display text-2xl',
                      isHome && active === id ? 'text-fg' : 'text-muted',
                    )}
                  >
                    {t.nav[id]}
                    <span className="font-sans text-xs text-muted/60">0{i + 1}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="container space-y-3 pb-10">
              <Button href={href('contact')} onClick={() => setOpen(false)} size="lg" className="w-full">
                {t.nav.cta} <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
