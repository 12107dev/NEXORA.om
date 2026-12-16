import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { cn } from '../../lib/cn';

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  className,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  id?: string;
}) {
  return (
    <Reveal className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      <p className="eyebrow">
        <span className="h-px w-6 bg-accent/70" aria-hidden />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-5 text-display-lg font-semibold text-fg">
        {title}
      </h2>
      {intro && <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">{intro}</p>}
    </Reveal>
  );
}
