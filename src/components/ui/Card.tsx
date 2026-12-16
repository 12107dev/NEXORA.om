import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

/**
 * Base surface used across the site: hairline border, faint top highlight,
 * and a soft blue spotlight that follows the cursor on hover.
 */
export function Card({
  className,
  children,
  interactive = false,
  ...rest
}: HTMLAttributes<HTMLDivElement> & { interactive?: boolean; children: ReactNode }) {
  const onMove = interactive
    ? (e: React.MouseEvent<HTMLDivElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
    : undefined;

  return (
    <div
      onMouseMove={onMove}
      className={cn(
        'relative overflow-hidden rounded-xl border border-line/[0.08] bg-surface/50 shadow-card',
        'before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-line/20 before:to-transparent',
        interactive &&
          'transition-[border-color,transform] duration-500 hover:border-accent/30 after:pointer-events-none after:absolute after:inset-0 after:opacity-0 after:transition-opacity after:duration-500 hover:after:opacity-100 after:[background:radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),rgb(var(--accent)/0.09),transparent_45%)]',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
