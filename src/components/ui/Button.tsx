import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from '../../lib/router';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

const base =
  'group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-white shadow-[0_0_0_1px_rgb(var(--accent)/0.6),0_10px_30px_-10px_rgb(var(--accent)/0.7)] hover:-translate-y-px hover:shadow-[0_0_0_1px_rgb(var(--cyan)/0.6),0_14px_40px_-10px_rgb(var(--accent)/0.9)] active:translate-y-0',
  secondary:
    'border border-line/[0.14] bg-surface/40 text-fg backdrop-blur hover:border-accent/50 hover:bg-surface/80',
  ghost: 'text-muted hover:text-fg',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-[0.94rem]',
  lg: 'h-12 px-6 text-[0.98rem]',
};

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = Common & { href: string; onClick?: () => void; target?: string; rel?: string; 'aria-label'?: string };

export function Button(props: AsButton | AsLink) {
  const { variant = 'primary', size = 'md', className, children } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if (props.href !== undefined) {
    const { href, onClick, target, rel } = props;
    return (
      <Link href={href} onClick={onClick} target={target} rel={rel} aria-label={props['aria-label']} className={classes}>
        {children}
      </Link>
    );
  }
  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } = props as AsButton;
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
