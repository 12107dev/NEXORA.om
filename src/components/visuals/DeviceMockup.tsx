import type { Project } from '../../data/projects';
import { cn } from '../../lib/cn';

/**
 * Generates an abstract, on-brand preview of a concept project inside
 * desktop and mobile frames. No stock imagery or fake screenshots needed.
 */
type P = { project: Project; className?: string };

function Screen({ project, mobile = false }: { project: Project; mobile?: boolean }) {
  const [c1, c2] = project.palette;
  const bar = 'rounded-[2px] bg-white/80';
  const dim = 'rounded-[2px] bg-white/25';
  const style = { background: `linear-gradient(150deg, ${c2} 0%, ${c2} 55%, ${c1}55 140%)` };

  const nav = (
    <div className="flex items-center justify-between px-[6%] py-[4%]">
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full" style={{ background: c1 }} />
        <span className={cn(dim, 'h-1.5 w-8')} />
      </div>
      {!mobile ? (
        <div className="flex gap-2">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={cn(dim, 'h-1 w-5')} />
          ))}
        </div>
      ) : (
        <span className="flex flex-col gap-[2px]">
          <span className={cn(dim, 'h-[2px] w-3')} />
          <span className={cn(dim, 'h-[2px] w-3')} />
        </span>
      )}
    </div>
  );

  const body = (() => {
    switch (project.layout) {
      case 'shop':
        return (
          <div className="px-[6%]">
            <span className={cn(bar, 'block h-2.5 w-1/2')} />
            <span className={cn(dim, 'mt-2 block h-1 w-1/3')} />
            <div className={cn('mt-4 grid gap-2', mobile ? 'grid-cols-2' : 'grid-cols-4')}>
              {Array.from({ length: mobile ? 4 : 8 }).map((_, i) => (
                <div key={i}>
                  <div className="aspect-[3/4] rounded-[3px]" style={{ background: i % 3 === 0 ? c1 : `${c1}40` }} />
                  <span className={cn(dim, 'mt-1 block h-1 w-3/4')} />
                </div>
              ))}
            </div>
          </div>
        );
      case 'dashboard':
        return (
          <div className={cn('grid gap-2 px-[6%]', mobile ? 'grid-cols-2' : 'grid-cols-4')}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="rounded-[3px] border border-white/10 bg-white/[0.04] p-2">
                <span className={cn(dim, 'block h-1 w-1/2')} />
                <span className="mt-1.5 block h-2.5 w-2/3 rounded-[2px]" style={{ background: i === 0 ? c1 : 'rgba(255,255,255,.7)' }} />
              </div>
            ))}
            <div className={cn('rounded-[3px] border border-white/10 bg-white/[0.04] p-2', mobile ? 'col-span-2' : 'col-span-3')}>
              <svg viewBox="0 0 100 40" className="h-16 w-full" preserveAspectRatio="none">
                <path d="M0 32 L12 28 L24 30 L36 18 L48 22 L60 12 L72 16 L84 6 L100 10" fill="none" stroke={c1} strokeWidth="1.2" />
                <path d="M0 32 L12 28 L24 30 L36 18 L48 22 L60 12 L72 16 L84 6 L100 10 L100 40 L0 40Z" fill={`${c1}22`} />
              </svg>
            </div>
            {!mobile && (
              <div className="rounded-[3px] border border-white/10 bg-white/[0.04] p-2">
                {[0, 1, 2].map((i) => (
                  <span key={i} className={cn(dim, 'mb-1.5 block h-1 w-full')} />
                ))}
              </div>
            )}
          </div>
        );
      case 'split':
        return (
          <div className={cn('grid items-center gap-3 px-[6%]', mobile ? 'grid-cols-1' : 'grid-cols-2')}>
            <div>
              <span className={cn(bar, 'block h-3 w-5/6')} />
              <span className={cn(bar, 'mt-1.5 block h-3 w-2/3')} />
              <span className={cn(dim, 'mt-3 block h-1 w-3/4')} />
              <span className="mt-3 block h-3 w-14 rounded-full" style={{ background: c1 }} />
            </div>
            <div className="relative mx-auto aspect-[9/16] w-1/2 rounded-lg border border-white/20 bg-black/30 p-1.5">
              <div className="h-full rounded-md" style={{ background: `linear-gradient(180deg, ${c1}aa, transparent)` }} />
            </div>
          </div>
        );
      case 'brand':
        return (
          <div className="px-[6%]">
            <div className="grid place-items-center rounded-[3px] py-5" style={{ background: `${c1}18` }}>
              <div className="h-8 w-8 rounded-full border-2" style={{ borderColor: c1 }}>
                <div className="m-[5px] h-[18px] w-[18px] rounded-full" style={{ background: c1 }} />
              </div>
            </div>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {[c1, `${c1}88`, '#f4eee6', c2].map((c) => (
                <span key={c} className="h-5 rounded-[2px] border border-white/10" style={{ background: c }} />
              ))}
            </div>
            <span className={cn(dim, 'mt-2 block h-1 w-2/3')} />
          </div>
        );
      default:
        return (
          <div className="px-[6%]">
            <div className="relative overflow-hidden rounded-[3px]" style={{ background: `linear-gradient(120deg, ${c1}, ${c1}33)` }}>
              <div className={cn('p-[6%]', mobile ? 'pb-14' : 'pb-10')}>
                <span className="block h-2.5 w-1/2 rounded-[2px] bg-white/90" />
                <span className="mt-1.5 block h-2.5 w-1/3 rounded-[2px] bg-white/90" />
                <span className="mt-3 block h-1 w-1/3 rounded-[2px] bg-white/50" />
              </div>
            </div>
            <div className={cn('mt-3 grid gap-2', mobile ? 'grid-cols-1' : 'grid-cols-3')}>
              {Array.from({ length: mobile ? 2 : 3 }).map((_, i) => (
                <div key={i} className="flex gap-1.5">
                  <span className="h-6 w-6 shrink-0 rounded-[2px]" style={{ background: `${c1}50` }} />
                  <div className="flex-1">
                    <span className={cn(bar, 'block h-1 w-3/4 opacity-70')} />
                    <span className={cn(dim, 'mt-1 block h-1 w-full')} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
    }
  })();

  return (
    <div className="absolute inset-0 overflow-hidden" style={style}>
      {nav}
      {body}
    </div>
  );
}

export function DesktopMockup({ project, className }: P) {
  return (
    <div className={cn('overflow-hidden rounded-lg border border-white/10 bg-[#0a0e18] shadow-2xl', className)}>
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
          <span key={c} className="h-2 w-2 rounded-full opacity-70" style={{ background: c }} />
        ))}
        <span className="ml-3 h-3 flex-1 rounded bg-white/[0.06]" />
      </div>
      <div className="relative aspect-[16/10]">
        <Screen project={project} />
      </div>
    </div>
  );
}

export function MobileMockup({ project, className }: P) {
  return (
    <div className={cn('rounded-[1.6rem] border border-white/15 bg-[#0a0e18] p-1.5 shadow-2xl', className)}>
      <div className="relative aspect-[9/19] overflow-hidden rounded-[1.25rem]">
        <Screen project={project} mobile />
        <span className="absolute left-1/2 top-1.5 h-1.5 w-10 -translate-x-1/2 rounded-full bg-black/70" />
      </div>
    </div>
  );
}
