import { useId } from 'react';
import { cn } from '../../lib/cn';

/** The NEXORA three-bar ascending emblem. */
export function Emblem({ className, title }: { className?: string; title?: string }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#1d4ed8" />
          <stop offset="0.55" stopColor="#2f80ff" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="4" y="22" width="8" height="14" rx="1.6" fill={`url(#${id})`} opacity="0.65" />
      <rect x="16" y="13" width="8" height="23" rx="1.6" fill={`url(#${id})`} opacity="0.82" />
      <rect x="28" y="4" width="8" height="32" rx="1.6" fill={`url(#${id})`} />
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <Emblem className="h-7 w-7 shrink-0" />
      {!compact && (
        <span lang="en" dir="ltr" className="latin-tracking font-display text-[1.05rem] font-semibold tracking-[0.28em] text-fg">
          NEXORA
        </span>
      )}
    </span>
  );
}
