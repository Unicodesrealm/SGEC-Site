import type { PlateVariant } from '../types';

interface EngineeringPlateProps {
  variant: PlateVariant;
  code: string;
  subtitle: string;
  compact?: boolean;
}

export function EngineeringPlate({ variant, code, subtitle, compact = false }: EngineeringPlateProps) {
  const isIndexed =
    variant === 'irrigation' ||
    variant === 'water-network' ||
    variant === 'school-wash' ||
    variant === 'health-multiuse';

  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between overflow-hidden select-none ${
        isIndexed ? 'bg-[#F5F5F7] text-[#1D1D1F]' : 'bg-[#161617] text-white'
      } ${compact ? 'p-4' : 'p-6'}`}
    >
      {/* Precision architectural drafting grid */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${variant}-${code}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke={isIndexed ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.06)'}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${variant}-${code})`} />
      </svg>

      {/* Top reference row */}
      <div className="relative z-10 flex items-center justify-between text-xs font-medium tabular-nums">
        <span className={isIndexed ? 'text-[#424245]' : 'text-white/80'}>{code}</span>
        <span className={isIndexed ? 'text-[#0071E3]' : 'text-[#38BDF8]'}>
          {isIndexed ? 'Documented Contract' : 'Verified Contract'}
        </span>
      </div>

      {/* Central vector schematic */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-2 transition-transform duration-300 ease-fluid group-hover:scale-[1.03]">
        {variant === 'hydraulics' && (
          <svg viewBox="0 0 360 150" className="w-full max-w-[300px] h-auto" aria-hidden="true">
            <line x1="20" y1="126" x2="340" y2="126" stroke="#6E6E73" strokeWidth="1" />
            <rect x="44" y="102" width="18" height="24" rx="3" fill="none" stroke="#A1A1AA" strokeWidth="1.25" />
            <line x1="53" y1="126" x2="53" y2="144" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 2" />
            <circle cx="53" cy="114" r="4" fill="#38BDF8" />
            <path d="M 62 114 L 118 114 L 118 46 L 146 46" fill="none" stroke="#38BDF8" strokeWidth="1.75" />
            <rect x="146" y="24" width="68" height="36" rx="4" fill="rgba(56,189,248,0.14)" stroke="#FFFFFF" strokeWidth="1.4" />
            <line x1="146" y1="40" x2="214" y2="40" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 3" />
            <line x1="156" y1="60" x2="148" y2="126" stroke="#D2D2D7" strokeWidth="1.4" />
            <line x1="204" y1="60" x2="212" y2="126" stroke="#D2D2D7" strokeWidth="1.4" />
            <line x1="153" y1="86" x2="207" y2="86" stroke="#6E6E73" strokeWidth="1" />
            <line x1="150" y1="108" x2="210" y2="108" stroke="#6E6E73" strokeWidth="1" />
            <line x1="156" y1="60" x2="207" y2="86" stroke="#424245" strokeWidth="0.9" />
            <line x1="204" y1="60" x2="153" y2="86" stroke="#424245" strokeWidth="0.9" />
            <line x1="153" y1="86" x2="210" y2="108" stroke="#424245" strokeWidth="0.9" />
            <line x1="207" y1="86" x2="150" y2="108" stroke="#424245" strokeWidth="0.9" />
            <path d="M 180 60 L 180 120 L 310 120" fill="none" stroke="#38BDF8" strokeWidth="1.75" />
            {[252, 282, 310].map((x) => (
              <g key={x}>
                <line x1={x} y1="120" x2={x} y2="96" stroke="#FFFFFF" strokeWidth="1.3" />
                <circle cx={x} cy="94" r="3.2" fill="#38BDF8" />
              </g>
            ))}
            <line x1="146" y1="14" x2="214" y2="14" stroke="#6E6E73" strokeWidth="0.8" />
            <line x1="146" y1="10" x2="146" y2="18" stroke="#6E6E73" strokeWidth="0.8" />
            <line x1="214" y1="10" x2="214" y2="18" stroke="#6E6E73" strokeWidth="0.8" />
          </svg>
        )}

        {variant === 'electrical' && (
          <svg viewBox="0 0 360 150" className="w-full max-w-[300px] h-auto" aria-hidden="true">
            <line x1="20" y1="126" x2="340" y2="126" stroke="#6E6E73" strokeWidth="1" />
            <polygon points="88,20 70,126 106,126" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
            <line x1="56" y1="44" x2="120" y2="44" stroke="#FFFFFF" strokeWidth="1.4" />
            <line x1="62" y1="68" x2="114" y2="68" stroke="#D2D2D7" strokeWidth="1.2" />
            <line x1="78" y1="84" x2="98" y2="84" stroke="#6E6E73" strokeWidth="0.9" />
            <line x1="74" y1="106" x2="102" y2="106" stroke="#6E6E73" strokeWidth="0.9" />
            <path d="M 120 44 Q 178 66 236 52" fill="none" stroke="#38BDF8" strokeWidth="1.6" />
            <path d="M 114 68 Q 175 88 236 74" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.65" />
            <rect x="160" y="92" width="44" height="34" rx="4" fill="rgba(56,189,248,0.14)" stroke="#FFFFFF" strokeWidth="1.3" />
            <circle cx="176" cy="109" r="7" fill="none" stroke="#38BDF8" strokeWidth="1.3" />
            <circle cx="188" cy="109" r="7" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
            <line x1="236" y1="48" x2="236" y2="126" stroke="#FFFFFF" strokeWidth="1.4" />
            <line x1="224" y1="52" x2="248" y2="52" stroke="#D2D2D7" strokeWidth="1.3" />
            <line x1="298" y1="62" x2="298" y2="126" stroke="#D2D2D7" strokeWidth="1.3" />
            <line x1="288" y1="66" x2="308" y2="66" stroke="#D2D2D7" strokeWidth="1.2" />
            <path d="M 248 52 Q 272 68 298 66" fill="none" stroke="#38BDF8" strokeWidth="1.4" />
            <path d="M 204 114 L 236 114" fill="none" stroke="#A1A1AA" strokeWidth="1.2" strokeDasharray="3 2" />
          </svg>
        )}

        {variant === 'irrigation' && (
          <svg viewBox="0 0 360 130" className="w-full max-w-[270px] h-auto" aria-hidden="true">
            <rect x="34" y="24" width="292" height="82" rx="6" fill="#FFFFFF" stroke="#D2D2D7" strokeWidth="1.2" />
            <line x1="64" y1="24" x2="64" y2="106" stroke="#0071E3" strokeWidth="2.5" />
            {[40, 56, 72, 88].map((y) => (
              <g key={y}>
                <line x1="64" y1={y} x2="310" y2={y} stroke="#1D1D1F" strokeWidth="1.1" />
                {[104, 152, 200, 248, 296].map((x) => (
                  <circle key={x} cx={x} cy={y} r="2.75" fill="#0071E3" />
                ))}
              </g>
            ))}
          </svg>
        )}

        {variant === 'water-network' && (
          <svg viewBox="0 0 360 130" className="w-full max-w-[270px] h-auto" aria-hidden="true">
            <path d="M 48 65 L 130 65 L 180 34 L 288 34" fill="none" stroke="#0071E3" strokeWidth="2.2" />
            <path d="M 130 65 L 180 96 L 298 96" fill="none" stroke="#0071E3" strokeWidth="2.2" />
            <path d="M 180 34 L 180 96" fill="none" stroke="#6E6E73" strokeWidth="1.2" strokeDasharray="3 3" />
            <path d="M 244 34 L 244 96" fill="none" stroke="#6E6E73" strokeWidth="1.2" strokeDasharray="3 3" />
            {[
              [48, 65],
              [130, 65],
              [180, 34],
              [288, 34],
              [180, 96],
              [298, 96],
            ].map(([cx, cy], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={i === 0 ? 7 : 4.5}
                fill={i === 0 ? '#0071E3' : '#FFFFFF'}
                stroke="#1D1D1F"
                strokeWidth="1.5"
              />
            ))}
          </svg>
        )}

        {variant === 'school-wash' && (
          <svg viewBox="0 0 360 130" className="w-full max-w-[270px] h-auto" aria-hidden="true">
            <rect x="64" y="28" width="232" height="72" rx="6" fill="#FFFFFF" stroke="#1D1D1F" strokeWidth="1.4" />
            <line x1="122" y1="28" x2="122" y2="100" stroke="#6E6E73" strokeWidth="1.1" />
            <line x1="180" y1="28" x2="180" y2="100" stroke="#1D1D1F" strokeWidth="1.3" />
            <line x1="238" y1="28" x2="238" y2="100" stroke="#6E6E73" strokeWidth="1.1" />
            <polygon points="40,100 64,100 64,66" fill="rgba(0,113,227,0.14)" stroke="#0071E3" strokeWidth="1.4" />
            <circle cx="296" cy="48" r="10" fill="rgba(0,113,227,0.12)" stroke="#0071E3" strokeWidth="1.4" />
          </svg>
        )}

        {variant === 'health-multiuse' && (
          <svg viewBox="0 0 360 130" className="w-full max-w-[270px] h-auto" aria-hidden="true">
            <rect x="64" y="34" width="96" height="62" rx="6" fill="#FFFFFF" stroke="#1D1D1F" strokeWidth="1.4" />
            <path d="M 112 49 V 81 M 96 65 H 128" stroke="#0071E3" strokeWidth="2.5" />
            <rect x="196" y="38" width="44" height="54" rx="4" fill="#FFFFFF" stroke="#1D1D1F" strokeWidth="1.3" />
            <circle cx="278" cy="65" r="20" fill="rgba(0,113,227,0.12)" stroke="#0071E3" strokeWidth="1.4" />
            <line x1="160" y1="65" x2="196" y2="65" stroke="#6E6E73" strokeWidth="1.1" strokeDasharray="3 3" />
          </svg>
        )}
      </div>

      {/* Bottom caption */}
      <div
        className={`relative z-10 text-xs truncate ${
          isIndexed ? 'text-[#424245]' : 'text-white/80'
        }`}
      >
        {subtitle}
      </div>
    </div>
  );
}
