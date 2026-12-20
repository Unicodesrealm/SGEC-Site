import { useMemo, useState } from 'react';
import { ChevronRight, MapPin } from 'lucide-react';
import type { Language, Project } from '../types';
import { ASSET_LOGO, INDUSTRY_MAP, OPERATIONAL_PROVINCE_PINS } from '../data/sgecData';
import { UI, formatMzn, formatMznCompact, statusLabel, t } from '../i18n';
import { withBase } from '../utils/paths';

interface MozambiqueProjectMapProps {
  lang: Language;
  projects: Project[];
  onOpenProject: (projectId: string) => void;
}

// Equirectangular projection centered on Mozambique (cos 18.6° ≈ 0.948)
const LON_MIN = 29.8;
const LON_MAX = 41.3;
const LAT_MAX = -10.0;
const LAT_MIN = -27.4;
const COS_MID = 0.948;

const SVG_WIDTH = 340;
const SVG_HEIGHT = 500;
const PAD_X = 24;
const PAD_Y = 20;

const GEO_W = (LON_MAX - LON_MIN) * COS_MID;
const GEO_H = LAT_MAX - LAT_MIN;
const SCALE = Math.min((SVG_WIDTH - PAD_X * 2) / GEO_W, (SVG_HEIGHT - PAD_Y * 2) / GEO_H);
const OFFSET_X = (SVG_WIDTH - GEO_W * SCALE) / 2;
const OFFSET_Y = (SVG_HEIGHT - GEO_H * SCALE) / 2;

export function projectMz(lat: number, lon: number): [number, number] {
  const x = OFFSET_X + (lon - LON_MIN) * COS_MID * SCALE;
  const y = OFFSET_Y + (LAT_MAX - lat) * SCALE;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

// Mozambique national boundary waypoints (clockwise from Ponta do Ouro)
const MOZAMBIQUE_OUTLINE: [number, number][] = [
  [-26.86, 32.89],
  [-26.02, 32.98],
  [-25.96, 32.57],
  [-25.45, 33.15],
  [-25.12, 33.74],
  [-24.48, 34.72],
  [-23.86, 35.42],
  [-22.0, 35.34],
  [-21.25, 35.09],
  [-20.42, 34.78],
  [-19.84, 34.84],
  [-19.05, 35.88],
  [-17.88, 36.88],
  [-16.23, 39.9],
  [-15.04, 40.74],
  [-14.52, 40.68],
  [-12.97, 40.52],
  [-12.3, 40.55],
  [-10.78, 40.52],
  [-10.48, 40.42],
  [-11.2, 39.25],
  [-11.38, 37.8],
  [-11.55, 36.45],
  [-11.65, 34.95],
  [-12.95, 34.78],
  [-13.5, 34.9],
  [-14.3, 35.85],
  [-15.65, 35.75],
  [-16.45, 35.25],
  [-16.1, 34.55],
  [-15.1, 33.75],
  [-14.0, 32.88],
  [-14.95, 31.35],
  [-15.62, 30.22],
  [-16.0, 30.4],
  [-16.48, 32.25],
  [-17.1, 32.98],
  [-18.02, 32.98],
  [-18.98, 32.82],
  [-19.85, 33.05],
  [-20.65, 32.78],
  [-21.3, 32.42],
  [-22.42, 31.3],
  [-24.02, 31.85],
  [-25.43, 31.98],
  [-25.98, 32.1],
  [-26.83, 32.18],
];

// Subtle North / Center / South regional divider arcs (Save & Zambezi corridors)
const REGION_DIVIDERS: [number, number][][] = [
  [
    [-16.45, 35.25],
    [-17.8, 35.4],
    [-19.05, 35.88],
  ],
  [
    [-21.3, 32.42],
    [-21.25, 35.09],
  ],
];

export const MOZAMBIQUE_PATH =
  MOZAMBIQUE_OUTLINE.map(([lat, lon], idx) => {
    const [x, y] = projectMz(lat, lon);
    return `${idx === 0 ? 'M' : 'L'}${x},${y}`;
  }).join(' ') + ' Z';

export function MozambiqueProjectMap({
  lang,
  projects,
  onOpenProject,
}: MozambiqueProjectMapProps) {
  // Independent local guide selection — never touches PortfolioExplorer filters
  const [focusedProvince, setFocusedProvince] = useState<string>('Gaza');

  const pinStats = useMemo(() => {
    return OPERATIONAL_PROVINCE_PINS.map((pin) => {
      const matching = projects.filter((p) => {
        const locText = `${p.location.en} ${p.location.pt}`.toLowerCase();
        return p.province === pin.province || locText.includes(pin.province.toLowerCase());
      });
      const totalMt = matching.reduce((sum, p) => sum + (p.contractValueMt ?? 0), 0);
      const completedCount = matching.filter((p) => p.status === 'completed').length;
      const activeCount = matching.filter((p) => p.status === 'in-progress').length;
      const [x, y] = projectMz(pin.lat, pin.lon);
      return {
        ...pin,
        matching,
        matchingCount: matching.length,
        totalMt,
        completedCount,
        activeCount,
        x,
        y,
      };
    });
  }, [projects]);

  const activePin = pinStats.find((pin) => pin.province === focusedProvince) ?? pinStats[0];

  const labelOffsets: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' }> = {
    'Cabo Delgado': { dx: -14, dy: 4, anchor: 'end' },
    Nampula: { dx: -14, dy: -2, anchor: 'end' },
    Sofala: { dx: 14, dy: 4, anchor: 'start' },
    Inhambane: { dx: 14, dy: -2, anchor: 'start' },
    Gaza: { dx: -14, dy: -8, anchor: 'end' },
    Maputo: { dx: -14, dy: 12, anchor: 'end' },
  };

  return (
    <section
      id="footprint"
      aria-label={t(UI.map.heading, lang)}
      className="py-16 lg:py-24 bg-[#0B0D12] text-white"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-3xl sm:text-[42px] font-bold leading-[1.12] tracking-[-0.015em] text-white">
            {t(UI.map.heading, lang)}
          </h2>
          <p className="mt-3 text-lg text-slate-300 leading-[1.6]">
            {t(UI.map.subtitle, lang)}
          </p>
        </div>

        <div className="bg-[#141821] rounded-[26px] overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.35)] grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Interactive SVG Mozambique Map */}
          <div className="lg:col-span-5 relative bg-[#0B0D12]/80 flex flex-col items-center justify-center p-5 sm:p-7 border-b lg:border-b-0 lg:border-r border-white/10">
            <svg
              viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
              role="img"
              aria-label={t(UI.map.heading, lang)}
              className="w-full max-w-[300px] h-auto select-none"
            >
              {[-12, -16, -20, -24].map((lat) => {
                const [, y] = projectMz(lat, LON_MIN);
                return (
                  <line
                    key={lat}
                    x1={10}
                    y1={y}
                    x2={SVG_WIDTH - 10}
                    y2={y}
                    stroke="rgba(148,163,184,0.08)"
                    strokeDasharray="3 5"
                  />
                );
              })}

              <path
                d={MOZAMBIQUE_PATH}
                fill="#1B2333"
                stroke="#38BDF8"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {REGION_DIVIDERS.map((line, i) => (
                <polyline
                  key={i}
                  points={line.map(([lat, lon]) => projectMz(lat, lon).join(',')).join(' ')}
                  fill="none"
                  stroke="rgba(148,163,184,0.2)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
              ))}

              {pinStats.map((pin) => {
                const isSelected = activePin.province === pin.province;
                const isHq = pin.province === 'Maputo';
                const offset = labelOffsets[pin.province] ?? { dx: 12, dy: 4, anchor: 'start' };
                const hqRadius = isSelected ? 15 : 13;
                return (
                  <g
                    key={pin.province}
                    role="button"
                    tabIndex={0}
                    aria-label={`${pin.province}: ${pin.matchingCount} ${t(UI.map.projectsCount, lang)}`}
                    aria-pressed={isSelected}
                    onClick={() => setFocusedProvince(pin.province)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setFocusedProvince(pin.province);
                      }
                    }}
                    className="cursor-pointer focus:outline-none group"
                  >
                    {isSelected && (
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r={isHq ? 22 : 18}
                        fill="rgba(56,189,248,0.2)"
                        stroke="#38BDF8"
                        strokeWidth="1.5"
                      />
                    )}
                    {isHq ? (
                      <>
                        <defs>
                          <clipPath id="mz-hq-logo-clip">
                            <circle cx={pin.x} cy={pin.y} r={hqRadius - 1.5} />
                          </clipPath>
                        </defs>
                        <circle
                          cx={pin.x}
                          cy={pin.y}
                          r={hqRadius}
                          fill="#FFFFFF"
                          stroke={isSelected ? '#38BDF8' : '#0071E3'}
                          strokeWidth="2"
                        />
                        <image
                          href={withBase(ASSET_LOGO)}
                          x={pin.x - (hqRadius - 1)}
                          y={pin.y - (hqRadius - 1)}
                          width={(hqRadius - 1) * 2}
                          height={(hqRadius - 1) * 2}
                          clipPath="url(#mz-hq-logo-clip)"
                          preserveAspectRatio="xMidYMid meet"
                        />
                      </>
                    ) : (
                      <>
                        <circle
                          cx={pin.x}
                          cy={pin.y}
                          r={isSelected ? 10 : 7.5}
                          fill={isSelected ? '#38BDF8' : '#0071E3'}
                          stroke="#0B0D12"
                          strokeWidth="2"
                          className="transition-[r,fill] duration-150 group-hover:fill-[#38BDF8]"
                        />
                        <circle cx={pin.x} cy={pin.y} r={2.5} fill="#FFFFFF" />
                      </>
                    )}
                    <line
                      x1={isHq ? pin.x - hqRadius * 0.95 : pin.x}
                      y1={isHq ? pin.y + hqRadius * 0.35 : pin.y}
                      x2={pin.x + offset.dx * (isHq ? 1.55 : 0.72)}
                      y2={pin.y + offset.dy * (isHq ? 0.85 : 0.72)}
                      stroke={isSelected ? '#38BDF8' : 'rgba(203,213,225,0.45)'}
                      strokeWidth="1"
                    />
                    <text
                      x={pin.x + offset.dx * (isHq ? 1.85 : 1)}
                      y={pin.y + offset.dy}
                      textAnchor={offset.anchor}
                      fill={isSelected ? '#FFFFFF' : '#CBD5E1'}
                      fontSize="11.5"
                      fontWeight={isSelected ? '700' : '600'}
                      fontFamily="Arial, Helvetica, sans-serif"
                      className="group-hover:fill-white transition-colors"
                    >
                      {pin.province} ({pin.matchingCount})
                    </text>
                  </g>
                );
              })}

              <text
                x={262}
                y={318}
                fill="rgba(148,163,184,0.38)"
                fontSize="10"
                letterSpacing="2"
                fontFamily="Arial, Helvetica, sans-serif"
                transform="rotate(-70 262 318)"
                textAnchor="middle"
              >
                {lang === 'en' ? 'INDIAN OCEAN' : 'OCEANO ÍNDICO'}
              </text>
            </svg>
            <p className="mt-3 text-xs text-slate-400 text-center">{t(UI.map.tapHint, lang)}</p>
          </div>

          {/* Right: Independent Regional Project Guide */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col gap-6">
            {/* Province selector row */}
            <div className="flex flex-wrap items-center gap-2">
              {pinStats.map((pin) => {
                const isSelected = activePin.province === pin.province;
                return (
                  <button
                    key={pin.province}
                    type="button"
                    onClick={() => setFocusedProvince(pin.province)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium rounded-full transition-colors duration-150 whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#0071E3] text-white font-semibold'
                        : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{pin.province}</span>
                    <span className="tabular-nums opacity-80">({pin.matchingCount})</span>
                  </button>
                );
              })}
            </div>

            {/* Active province overview */}
            <div className="pb-5 border-b border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.06em] text-[#38BDF8]">
                  {t(UI.map.selectedProvince, lang)}
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                  {activePin.province}
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  {t(activePin.hub, lang)}
                  <span aria-hidden="true"> · </span>
                  <span className="text-slate-400">{t(activePin.highlightDistricts, lang)}</span>
                </p>
              </div>

              <div className="sm:text-right shrink-0">
                <p className="text-xs text-slate-400">{t(UI.map.documentedValue, lang)}</p>
                <p className="mt-0.5 tabular-nums text-xl font-bold text-white">
                  {activePin.totalMt > 0
                    ? formatMznCompact(activePin.totalMt, lang)
                    : `${activePin.matchingCount} ${t(UI.map.projectsCount, lang)}`}
                </p>
                <p className="mt-0.5 text-xs text-slate-400 tabular-nums">
                  {activePin.completedCount} {lang === 'en' ? 'completed' : 'concluídas'}
                  {activePin.activeCount > 0 &&
                    ` · ${activePin.activeCount} ${lang === 'en' ? 'active' : 'em curso'}`}
                </p>
              </div>
            </div>

            {/* Regional project guide list — opens dossier modal directly without touching filters */}
            <div className="space-y-3 flex-1">
              <p className="text-[13px] font-semibold text-slate-300">
                {t(UI.map.guideListLabel, lang)}
              </p>
              <ul className="divide-y divide-white/10 border-t border-b border-white/10 max-h-[380px] overflow-y-auto pr-1">
                {activePin.matching.map((project) => (
                  <li key={project.id}>
                    <button
                      type="button"
                      onClick={() => onOpenProject(project.id)}
                      className="group w-full py-4 text-left flex items-start justify-between gap-4 hover:bg-white/[0.04] px-2 -mx-2 rounded-xl transition-colors duration-150"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-slate-400">
                          <span className="tabular-nums font-medium">{project.code}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{t(INDUSTRY_MAP[project.industry].shortLabel, lang)}</span>
                          <span aria-hidden="true"> · </span>
                          <span
                            className={
                              project.status === 'in-progress' ? 'text-[#38BDF8]' : undefined
                            }
                          >
                            {statusLabel(project.status, lang)}
                          </span>
                        </p>
                        <p className="mt-1 text-[15px] font-bold text-white group-hover:text-[#38BDF8] transition-colors leading-snug">
                          {t(project.title, lang)}
                        </p>
                        <p className="mt-1 text-[13px] text-slate-400 leading-snug">
                          {t(project.client, lang)}
                          {project.funder ? ` · ${t(project.funder, lang)}` : ''}
                          <span aria-hidden="true"> · </span>
                          <span className="tabular-nums text-slate-300">
                            {formatMzn(project.contractValueMt, lang, project.contractValueLabel)}
                          </span>
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-0.5 text-[13px] font-medium text-[#38BDF8] shrink-0 pt-2">
                        <span className="hidden sm:inline">{t(UI.portfolio.openDetails, lang)}</span>
                        <ChevronRight
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
              <span>{t(UI.map.independentNote, lang)}</span>
              <a
                href="#projects"
                className="font-semibold text-[#38BDF8] hover:underline underline-offset-4 whitespace-nowrap"
              >
                {t(UI.map.jumpToCatalog, lang)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
