import type { ServiceVisualKind } from '../../data/services';

/**
 * Small abstract line illustrations — one per service — drawn with the
 * theme tokens so they adapt to light and dark mode.
 */
const L = 'stroke-line/25'; // hairline
const A = 'stroke-accent'; // accent stroke
const F = 'fill-accent/15'; // accent fill
const S = 'fill-line/[0.06]'; // soft fill

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 200 120" className="h-full w-full" fill="none" strokeWidth={1} aria-hidden>
      {children}
    </svg>
  );
}

export function ServiceVisual({ kind }: { kind: ServiceVisualKind }) {
  switch (kind) {
    case 'design':
      return (
        <Frame>
          <rect x="20" y="14" width="160" height="92" rx="5" className={`${L} ${S}`} />
          <line x1="20" y1="28" x2="180" y2="28" className={L} />
          <circle cx="29" cy="21" r="2" className="fill-line/30" />
          <rect x="32" y="40" width="70" height="8" rx="2" className="fill-fg/70" />
          <rect x="32" y="53" width="50" height="4" rx="2" className="fill-line/25" />
          <rect x="32" y="66" width="28" height="9" rx="2" className="fill-accent" />
          <circle cx="142" cy="62" r="26" className={`${A} ${F}`} />
          <circle cx="142" cy="62" r="14" className={L} strokeDasharray="2 3" />
          <rect x="32" y="86" width="40" height="12" rx="2" className={L} />
          <rect x="78" y="86" width="40" height="12" rx="2" className={L} />
        </Frame>
      );
    case 'development':
      return (
        <Frame>
          <rect x="20" y="14" width="160" height="92" rx="5" className={`${L} ${S}`} />
          {[30, 42, 54, 66, 78, 90].map((y, i) => (
            <g key={y}>
              <text x="30" y={y + 3} className="fill-muted/50 font-mono" fontSize="7">
                {i + 1}
              </text>
              <rect
                x={44 + (i % 3) * 10}
                y={y - 1}
                width={[60, 44, 76, 38, 58, 30][i]}
                height="4"
                rx="2"
                className={i === 2 ? 'fill-accent' : i === 4 ? 'fill-cyan/70' : 'fill-line/25'}
              />
            </g>
          ))}
          <text x="140" y="70" className="fill-accent font-mono" fontSize="22" fontWeight="600">
            {'</>'}
          </text>
        </Frame>
      );
    case 'uiux':
      return (
        <Frame>
          <rect x="30" y="12" width="48" height="96" rx="8" className={`${L} ${S}`} />
          <rect x="122" y="12" width="48" height="96" rx="8" className={`${A} ${F}`} />
          <rect x="38" y="26" width="32" height="20" rx="2" className={L} strokeDasharray="2 2" />
          <rect x="38" y="52" width="24" height="4" rx="2" className="fill-line/25" />
          <rect x="38" y="60" width="32" height="4" rx="2" className="fill-line/15" />
          <rect x="38" y="88" width="32" height="8" rx="2" className={L} />
          <rect x="130" y="26" width="32" height="20" rx="2" className="fill-accent/40" />
          <rect x="130" y="52" width="24" height="4" rx="2" className="fill-fg/60" />
          <rect x="130" y="88" width="32" height="8" rx="2" className="fill-accent" />
          <path d="M82 60 C 98 60, 102 60, 118 60" className={A} strokeDasharray="3 3" />
          <path d="M113 56 L118 60 L113 64" className={A} />
        </Frame>
      );
    case 'landing':
      return (
        <Frame>
          <rect x="20" y="14" width="160" height="92" rx="5" className={`${L} ${S}`} />
          <rect x="60" y="34" width="80" height="8" rx="2" className="fill-fg/70" />
          <rect x="72" y="47" width="56" height="4" rx="2" className="fill-line/25" />
          <rect x="80" y="60" width="40" height="12" rx="3" className="fill-accent" />
          <path d="M40 96 L70 86 L95 90 L125 76 L160 62" className={A} strokeWidth={1.4} />
          <path d="M152 60 L160 62 L156 70" className={A} strokeWidth={1.4} />
          <circle cx="125" cy="76" r="2.5" className="fill-cyan" />
        </Frame>
      );
    case 'business':
      return (
        <Frame>
          <rect x="52" y="24" width="96" height="76" rx="4" className={`${L} ${S}`} />
          <rect x="44" y="18" width="96" height="76" rx="4" className={`${L} ${S}`} />
          <rect x="36" y="12" width="96" height="76" rx="4" className={`${A} fill-bg`} />
          <rect x="44" y="22" width="40" height="6" rx="2" className="fill-fg/70" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={44 + i * 28} y="38" width="22" height="22" rx="2" className={i === 1 ? F : L} />
              <rect x={44 + i * 28} y="64" width="18" height="3" rx="1.5" className="fill-line/25" />
            </g>
          ))}
          <rect x="44" y="74" width="30" height="7" rx="2" className="fill-accent" />
        </Frame>
      );
    case 'ecommerce':
      return (
        <Frame>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={24 + i * 52} y="20" width="44" height="80" rx="4" className={`${i === 1 ? A : L} ${S}`} />
              <rect x={30 + i * 52} y="26" width="32" height="38" rx="2" className={i === 1 ? 'fill-accent/30' : 'fill-line/10'} />
              <rect x={30 + i * 52} y="70" width="24" height="4" rx="2" className="fill-fg/60" />
              <rect x={30 + i * 52} y="78" width="14" height="4" rx="2" className={i === 1 ? 'fill-accent' : 'fill-line/25'} />
              <rect x={30 + i * 52} y="88" width="32" height="6" rx="2" className={L} />
            </g>
          ))}
        </Frame>
      );
    case 'branding':
      return (
        <Frame>
          <rect x="34" y="62" width="14" height="30" rx="2" className="fill-accent/50" />
          <rect x="54" y="46" width="14" height="46" rx="2" className="fill-accent/75" />
          <rect x="74" y="28" width="14" height="64" rx="2" className="fill-accent" />
          {['fill-[#05070c]', 'fill-[#0b1630]', 'fill-accent', 'fill-cyan'].map((c, i) => (
            <circle key={c} cx={120 + (i % 2) * 28} cy={44 + Math.floor(i / 2) * 30} r="11" className={`${c} ${L}`} />
          ))}
          <line x1="104" y1="96" x2="170" y2="96" className={L} />
          <text x="104" y="110" className="fill-muted font-sans" fontSize="7" letterSpacing="2">
            AA · Aa · 12
          </text>
        </Frame>
      );
    case 'maintenance':
      return (
        <Frame>
          <rect x="20" y="14" width="160" height="92" rx="5" className={`${L} ${S}`} />
          {[40, 60, 80].map((y) => (
            <line key={y} x1="30" y1={y} x2="170" y2={y} className="stroke-line/10" />
          ))}
          <path d="M30 76 L52 70 L70 74 L86 52 L98 66 L112 44 L130 50 L148 36 L170 40" className={A} strokeWidth={1.4} />
          <path d="M30 76 L52 70 L70 74 L86 52 L98 66 L112 44 L130 50 L148 36 L170 40 L170 96 L30 96 Z" className="fill-accent/10" />
          <circle cx="148" cy="36" r="3" className="fill-cyan" />
          <circle cx="160" cy="24" r="0" />
          <rect x="30" y="20" width="36" height="9" rx="4.5" className="fill-accent/20" />
          <circle cx="36" cy="24.5" r="2" className="fill-cyan" />
        </Frame>
      );
  }
}
