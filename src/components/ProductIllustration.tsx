import type { Visual } from '@/data/products';

const WOOD = { top: '#E2B375', side: '#C08A4B', dark: '#8F5F2C' };
const PLASTIC = { top: '#3B5BAA', side: '#1E3A8A', dark: '#172554' };
const STEEL = { up: '#1E3A8A', beam: '#EA580C', light: '#94A3B8' };

function Grid() {
  return (
    <>
      <defs>
        <pattern id="bp-grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" fill="none" stroke="#E2E8F0" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="320" height="200" fill="#F8FAFC" />
      <rect width="320" height="200" fill="url(#bp-grid)" />
    </>
  );
}

function DimLine({ text, y = 182 }: { text: string; y?: number }) {
  return (
    <g>
      <line x1="48" y1={y} x2="272" y2={y} stroke="#EA580C" strokeWidth="1.5" />
      <path d={`M48 ${y}l7 -4v8z M272 ${y}l-7 -4v8z`} fill="#EA580C" />
      <rect x="112" y={y - 11} width="96" height="22" rx="4" fill="#FFFFFF" stroke="#FED7AA" />
      <text
        x="160"
        y={y + 4}
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill="#C2410C"
        fontFamily="system-ui, sans-serif"
      >
        {text}
      </text>
    </g>
  );
}

function Pallet({ c, x = 48, y = 70, w = 224, slats = 7 }: { c: typeof WOOD; x?: number; y?: number; w?: number; slats?: number }) {
  const depth = 46;
  const gap = (w - 4) / slats;
  return (
    <g>
      {/* topo em perspectiva */}
      <path d={`M${x} ${y + depth} L${x + 40} ${y} L${x + w + 40} ${y} L${x + w} ${y + depth} Z`} fill={c.side} opacity="0.35" />
      {Array.from({ length: slats }).map((_, i) => {
        const sx = x + i * gap;
        return (
          <path
            key={i}
            d={`M${sx} ${y + depth} L${sx + 40} ${y} L${sx + 40 + gap * 0.72} ${y} L${sx + gap * 0.72} ${y + depth} Z`}
            fill={c.top}
            stroke={c.dark}
            strokeWidth="0.8"
          />
        );
      })}
      {/* frente */}
      <rect x={x} y={y + depth} width={w} height="10" fill={c.side} stroke={c.dark} strokeWidth="0.8" />
      {[0, 0.5, 1].map((f) => (
        <rect key={f} x={x + f * (w - 30)} y={y + depth + 10} width="30" height="22" fill={c.side} stroke={c.dark} strokeWidth="0.8" />
      ))}
      <rect x={x} y={y + depth + 32} width={w} height="10" fill={c.side} stroke={c.dark} strokeWidth="0.8" />
      {/* lateral */}
      <path d={`M${x + w} ${y + depth} L${x + w + 40} ${y} L${x + w + 40} ${y + 42} L${x + w} ${y + depth + 42} Z`} fill={c.dark} opacity="0.55" />
    </g>
  );
}

function Rack({ levels = 3, deep = false }: { levels?: number; deep?: boolean }) {
  const top = 24;
  const bottom = 170;
  const step = (bottom - top) / levels;
  const cols = [60, 160, 260];
  return (
    <g>
      {deep &&
        cols.map((cx) => <rect key={`d${cx}`} x={cx + 14} y={top - 8} width="6" height={bottom - top + 8} fill={STEEL.light} />)}
      {cols.map((cx) => (
        <g key={cx}>
          <rect x={cx - 4} y={top} width="8" height={bottom - top} fill={STEEL.up} />
          {Array.from({ length: Math.floor((bottom - top) / 10) }).map((_, i) => (
            <rect key={i} x={cx - 1} y={top + 4 + i * 10} width="2" height="4" fill="#93C5FD" />
          ))}
        </g>
      ))}
      {Array.from({ length: levels }).map((_, l) => {
        const by = top + step * (l + 1) - 6;
        return (
          <g key={l}>
            <rect x="56" y={by} width="208" height="6" fill={STEEL.beam} />
            {[0, 1].map((b) => (
              <g key={b}>
                <rect x={72 + b * 100} y={by - 30} width="76" height="26" rx="2" fill={l % 2 ? '#CBD5E1' : '#E2E8F0'} stroke="#94A3B8" />
                <rect x={72 + b * 100} y={by - 6} width="76" height="5" fill={WOOD.side} />
              </g>
            ))}
          </g>
        );
      })}
      <rect x="40" y={bottom} width="240" height="4" fill="#475569" />
    </g>
  );
}

export default function ProductIllustration({
  visual,
  dims,
  label,
  className = '',
}: {
  visual: Visual;
  dims?: string;
  label: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 320 200" role={label ? 'img' : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true} className={className} preserveAspectRatio="xMidYMid slice">
      <Grid />
      {visual === 'pallet-wood' && (
        <>
          <Pallet c={WOOD} />
          {dims && <DimLine text={dims} />}
        </>
      )}
      {visual === 'pallet-plastic' && (
        <>
          <Pallet c={PLASTIC} slats={9} />
          <rect x="48" y="156" width="224" height="4" fill="#94A3B8" />
          {dims && <DimLine text={dims} />}
        </>
      )}
      {visual === 'estrado' && (
        <g>
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 6 }).map((__, c) => (
              <g key={`${r}-${c}`}>
                <rect x={46 + c * 38} y={36 + r * 32} width="34" height="28" rx="3" fill="#E0E7FF" stroke="#1E3A8A" strokeWidth="1.2" />
                <circle cx={63 + c * 38} cy={50 + r * 32} r="5" fill="#FFFFFF" stroke="#1E3A8A" />
              </g>
            )),
          )}
          <DimLine text="Até -20 °C" />
        </g>
      )}
      {visual === 'rack' && <Rack />}
      {visual === 'drive-in' && <Rack levels={4} deep />}
      {visual === 'dynamic' && (
        <g>
          <path d="M40 60 L280 110" stroke={STEEL.up} strokeWidth="8" />
          <path d="M40 120 L280 170" stroke={STEEL.up} strokeWidth="8" />
          {Array.from({ length: 10 }).map((_, i) => (
            <circle key={i} cx={52 + i * 24} cy={58 + i * 5} r="4" fill={STEEL.beam} />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <circle key={`b${i}`} cx={52 + i * 24} cy={118 + i * 5} r="4" fill={STEEL.beam} />
          ))}
          <rect x="120" y="44" width="60" height="30" rx="2" fill="#E2E8F0" stroke="#94A3B8" transform="rotate(11.8 150 59)" />
          <rect x="190" y="118" width="60" height="30" rx="2" fill="#CBD5E1" stroke="#94A3B8" transform="rotate(11.8 220 133)" />
          <path d="M250 30 l20 4 -4 -10" fill="none" stroke="#EA580C" strokeWidth="2" />
          <text x="196" y="30" fontSize="11" fontWeight="700" fill="#C2410C" fontFamily="system-ui, sans-serif">FIFO</text>
        </g>
      )}
      {visual === 'safety' && (
        <g>
          <rect x="100" y="24" width="10" height="146" fill={STEEL.up} />
          <path d="M88 120 h34 v50 h-34z" fill="#FACC15" stroke="#A16207" />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M88 ${126 + i * 12} l34 8`} stroke="#111827" strokeWidth="4" />
          ))}
          <rect x="150" y="120" width="140" height="12" rx="3" fill="#FACC15" stroke="#A16207" />
          <rect x="150" y="146" width="140" height="12" rx="3" fill="#FACC15" stroke="#A16207" />
          {[160, 220, 280].map((x) => (
            <rect key={x} x={x - 5} y="112" width="10" height="58" fill="#F59E0B" stroke="#A16207" />
          ))}
          <rect x="40" y="170" width="250" height="4" fill="#475569" />
          <circle cx="210" cy="60" r="18" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" />
          <path d="M202 60 l6 6 10 -12" fill="none" stroke="#EA580C" strokeWidth="3" />
        </g>
      )}
      {visual === 'cage' && (
        <g>
          <path d="M70 70 L110 40 L270 40 L230 70 Z" fill="none" stroke="#64748B" strokeWidth="2" />
          <rect x="70" y="70" width="160" height="100" fill="none" stroke="#475569" strokeWidth="3" />
          <path d="M230 70 L270 40 L270 140 L230 170" fill="none" stroke="#64748B" strokeWidth="2" />
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={70 + (i + 1) * 16} y1="70" x2={70 + (i + 1) * 16} y2="170" stroke="#94A3B8" />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`h${i}`} x1="70" y1={70 + (i + 1) * 16.6} x2="230" y2={70 + (i + 1) * 16.6} stroke="#94A3B8" />
          ))}
          {Array.from({ length: 4 }).map((_, i) => (
            <line key={`s${i}`} x1={230 + (i + 1) * 8} y1={70 - (i + 1) * 6} x2={230 + (i + 1) * 8} y2={170 - (i + 1) * 6} stroke="#CBD5E1" />
          ))}
          {[70, 230].map((x) => (
            <rect key={x} x={x - 4} y="170" width="8" height="12" fill={STEEL.up} />
          ))}
        </g>
      )}
      {visual === 'bigbag-rack' && (
        <g>
          <path d="M90 40 h140 M90 40 v130 M230 40 v130 M90 170 h140" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
          <path d="M100 52 Q160 46 220 52 L214 160 Q160 168 106 160 Z" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
          {[118, 202].map((x) => (
            <path key={x} d={`M${x} 52 q0 -14 -12 -12`} fill="none" stroke="#EA580C" strokeWidth="3" />
          ))}
          <path d="M84 176 h152" stroke={STEEL.up} strokeWidth="6" />
        </g>
      )}
      {visual === 'bigbag' && (
        <g>
          <path d="M96 62 Q160 54 224 62 L230 166 Q160 178 90 166 Z" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2" />
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={i} x1={104 + i * 16} y1="64" x2={100 + i * 17} y2="166" stroke="#E2E8F0" />
          ))}
          {[104, 216].map((x) => (
            <path key={x} d={`M${x} 64 q4 -30 22 -24`} fill="none" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
          ))}
          <rect x="132" y="96" width="56" height="34" rx="3" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="160" y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A" fontFamily="system-ui, sans-serif">RÁFIA</text>
        </g>
      )}
      {visual === 'supplies' && (
        <g>
          <rect x="40" y="72" width="120" height="90" rx="2" fill="#A16207" opacity="0.85" />
          <rect x="48" y="64" width="120" height="90" rx="2" fill="#CA8A04" opacity="0.9" />
          <text x="108" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF" fontFamily="system-ui, sans-serif">100 × 120</text>
          <ellipse cx="236" cy="70" rx="34" ry="12" fill="#E0F2FE" stroke="#7DD3FC" />
          <rect x="202" y="70" width="68" height="90" fill="#E0F2FE" opacity="0.9" />
          <ellipse cx="236" cy="160" rx="34" ry="12" fill="#BAE6FD" stroke="#7DD3FC" />
          <ellipse cx="236" cy="70" rx="8" ry="3" fill="#64748B" />
          <path d="M180 170 v-56 h12 v44 h44 v12 z" fill="#D6A25E" stroke="#8F5F2C" />
          <text x="236" y="120" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1" fontFamily="system-ui, sans-serif">500 mm</text>
        </g>
      )}
    </svg>
  );
}
