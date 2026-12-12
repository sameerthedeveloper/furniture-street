// Flat, signboard-style drawings of the shop's main categories.
// Placeholders until real showroom photos are available.

type Props = { className?: string };

export function Cot({ className }: Props) {
  return (
    <svg viewBox="0 0 240 180" className={className} aria-hidden="true">
      {/* headboard with carved arch */}
      <path className="fill-teak" d="M30 40 Q30 18 52 18 H188 Q210 18 210 40 V120 H30 Z" />
      <path className="fill-teak-light" d="M58 104 V62 Q58 38 120 36 Q182 38 182 62 V104 Z" />
      <path className="fill-teak" d="M84 104 V72 Q84 56 120 54 Q156 56 156 72 V104 Z" />
      <circle className="fill-marigold" cx="120" cy="48" r="5" />
      {/* posts */}
      <rect className="fill-ink" x="22" y="30" width="12" height="134" rx="3" />
      <rect className="fill-ink" x="206" y="30" width="12" height="134" rx="3" />
      <circle className="fill-marigold" cx="28" cy="26" r="7" />
      <circle className="fill-marigold" cx="212" cy="26" r="7" />
      {/* pillows and mattress */}
      <rect className="fill-limewash" x="46" y="100" width="62" height="22" rx="10" />
      <rect className="fill-limewash" x="132" y="100" width="62" height="22" rx="10" />
      <rect className="fill-board" x="30" y="118" width="180" height="26" rx="6" />
      <rect className="fill-marigold" x="30" y="128" width="180" height="4" />
      <rect className="fill-teak" x="30" y="144" width="180" height="12" />
    </svg>
  );
}

export function Sofa({ className }: Props) {
  return (
    <svg viewBox="0 0 240 180" className={className} aria-hidden="true">
      <rect className="fill-board" x="40" y="44" width="160" height="70" rx="18" />
      <rect className="fill-board-deep" x="58" y="58" width="58" height="52" rx="12" />
      <rect className="fill-board-deep" x="124" y="58" width="58" height="52" rx="12" />
      <rect className="fill-board" x="20" y="84" width="40" height="62" rx="16" />
      <rect className="fill-board" x="180" y="84" width="40" height="62" rx="16" />
      <rect className="fill-marigold" x="50" y="104" width="68" height="26" rx="8" />
      <rect className="fill-marigold" x="122" y="104" width="68" height="26" rx="8" />
      <rect className="fill-teak" x="20" y="130" width="200" height="16" rx="4" />
      <rect className="fill-ink" x="34" y="146" width="10" height="18" rx="2" />
      <rect className="fill-ink" x="196" y="146" width="10" height="18" rx="2" />
      <circle className="fill-teak-light" cx="88" cy="80" r="12" />
    </svg>
  );
}

export function SofaBed({ className }: Props) {
  return (
    <svg viewBox="0 0 240 180" className={className} aria-hidden="true">
      <rect className="fill-teak" x="24" y="40" width="192" height="58" rx="14" />
      <rect className="fill-teak" x="14" y="76" width="32" height="54" rx="12" />
      <rect className="fill-teak" x="194" y="76" width="32" height="54" rx="12" />
      {/* opened mattress */}
      <path className="fill-limewash" d="M46 96 H194 L226 146 H14 Z" />
      <path className="stroke-teak-light" d="M30 121 H210" strokeWidth="3" strokeDasharray="8 7" fill="none" />
      <rect className="fill-marigold" x="58" y="82" width="48" height="18" rx="8" />
      <rect className="fill-marigold" x="134" y="82" width="48" height="18" rx="8" />
      <rect className="fill-ink" x="14" y="146" width="212" height="10" rx="3" />
      <rect className="fill-ink" x="22" y="156" width="10" height="10" />
      <rect className="fill-ink" x="208" y="156" width="10" height="10" />
    </svg>
  );
}

export function Bero({ className }: Props) {
  return (
    <svg viewBox="0 0 240 180" className={className} aria-hidden="true">
      <rect className="fill-teak" x="64" y="8" width="112" height="16" rx="3" />
      <rect className="fill-board" x="70" y="22" width="100" height="140" rx="4" />
      {/* mirror door */}
      <rect className="fill-limewash" x="78" y="30" width="38" height="124" rx="3" />
      <path className="stroke-teak-light" d="M84 46 L104 34 M84 64 L112 46" strokeWidth="3" fill="none" />
      {/* plain door with locker */}
      <rect className="fill-board-deep" x="124" y="30" width="38" height="124" rx="3" />
      <rect className="fill-marigold" x="117" y="80" width="3" height="20" rx="1" />
      <rect className="fill-marigold" x="128" y="84" width="3" height="16" rx="1" />
      <circle className="fill-marigold" cx="150" cy="92" r="4" />
      <rect className="fill-teak" x="64" y="160" width="112" height="8" rx="2" />
      <rect className="fill-ink" x="72" y="168" width="10" height="8" />
      <rect className="fill-ink" x="158" y="168" width="10" height="8" />
    </svg>
  );
}

export function Dressing({ className }: Props) {
  return (
    <svg viewBox="0 0 240 180" className={className} aria-hidden="true">
      <ellipse className="fill-teak" cx="120" cy="54" rx="40" ry="48" />
      <ellipse className="fill-limewash" cx="120" cy="54" rx="31" ry="39" />
      <path className="stroke-teak-light" d="M104 38 L124 24 M104 58 L134 36" strokeWidth="3" fill="none" />
      <rect className="fill-teak" x="56" y="96" width="128" height="14" rx="3" />
      <rect className="fill-board" x="62" y="110" width="116" height="40" rx="3" />
      <rect className="fill-board-deep" x="68" y="116" width="50" height="28" rx="2" />
      <rect className="fill-board-deep" x="122" y="116" width="50" height="28" rx="2" />
      <circle className="fill-marigold" cx="93" cy="130" r="3.5" />
      <circle className="fill-marigold" cx="147" cy="130" r="3.5" />
      <rect className="fill-ink" x="66" y="150" width="8" height="22" />
      <rect className="fill-ink" x="166" y="150" width="8" height="22" />
      {/* stool */}
      <rect className="fill-marigold" x="186" y="132" width="40" height="12" rx="6" />
      <rect className="fill-ink" x="192" y="144" width="6" height="28" />
      <rect className="fill-ink" x="214" y="144" width="6" height="28" />
    </svg>
  );
}

export const illustrationFor = {
  cots: Cot,
  sofas: Sofa,
  "sofa-beds": SofaBed,
  beros: Bero,
  dressing: Dressing,
} as const;
