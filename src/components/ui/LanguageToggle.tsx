import { AnimatePresence, motion } from 'framer-motion';
import { Languages } from 'lucide-react';
import { useLanguage } from '../../i18n/language';
import { track } from '../../lib/analytics';
import { cn } from '../../lib/cn';

/**
 * English ⇄ Arabic switch. Shows the language you will switch TO, written in
 * that language ("ع" / "EN"), with the full name as tooltip and accessible label.
 */
export function LanguageToggle({ full = false, className }: { full?: boolean; className?: string }) {
  const { t, toggle } = useLanguage();
  const target = t.toggles.langTarget;

  return (
    <button
      type="button"
      onClick={() => {
        track('language_switch', { to: target });
        toggle();
      }}
      aria-label={t.toggles.langAria}
      title={t.toggles.langLabel}
      className={cn(
        'relative inline-flex h-9 items-center justify-center gap-1.5 overflow-hidden rounded-lg border border-line/10 px-2.5 text-muted transition hover:border-accent/40 hover:text-fg',
        full ? 'w-full justify-between px-4 text-sm' : 'min-w-9',
        className,
      )}
    >
      <Languages className="h-4 w-4 shrink-0" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={target}
          lang={target}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className={cn('font-medium leading-none', target === 'ar' ? 'font-display text-[0.95rem]' : 'text-xs')}
        >
          {full ? t.toggles.langLabel : t.toggles.langShort}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
