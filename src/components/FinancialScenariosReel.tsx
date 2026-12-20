import { useEffect, useMemo, useState, type KeyboardEvent } from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Building2,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileDown,
  Layers,
  Loader2,
  Pause,
  Play,
  TrendingUp,
} from 'lucide-react';
import type { IndustryId, Language, Project } from '../types';
import { ASSET_LOGO, INDUSTRY_MAP } from '../data/sgecData';
import { formatMzn, t } from '../i18n';
import { exportCredentialsPdf } from '../utils/exportCredentialsPdf';
import { withBase } from '../utils/paths';

interface FinancialScenariosReelProps {
  lang: Language;
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

const SLIDE_DURATION_MS = 7500;

type ScenarioId = 'growth' | 'annual' | 'sectors' | 'delivery' | 'clients' | 'scale';

interface ScenarioMeta {
  id: ScenarioId;
  code: string;
  shortLabel: { en: string; pt: string };
  kicker: { en: string; pt: string };
  Icon: typeof TrendingUp;
}

const SCENARIOS: ScenarioMeta[] = [
  {
    id: 'growth',
    code: '01',
    shortLabel: { en: 'Growth', pt: 'Evolução' },
    kicker: { en: 'Cumulative growth curve', pt: 'Curva de crescimento acumulado' },
    Icon: TrendingUp,
  },
  {
    id: 'annual',
    code: '02',
    shortLabel: { en: 'By Year', pt: 'Por Ano' },
    kicker: { en: 'Annual contract volume', pt: 'Volume anual contratado' },
    Icon: BarChart3,
  },
  {
    id: 'sectors',
    code: '03',
    shortLabel: { en: 'Sectors', pt: 'Sectores' },
    kicker: { en: 'Portfolio mix by sector', pt: 'Distribuição por sector' },
    Icon: Layers,
  },
  {
    id: 'delivery',
    code: '04',
    shortLabel: { en: 'Active', pt: 'Em Curso' },
    kicker: { en: 'Completed vs. ongoing work', pt: 'Concluído vs. em execução' },
    Icon: Activity,
  },
  {
    id: 'clients',
    code: '05',
    shortLabel: { en: 'Clients', pt: 'Clientes' },
    kicker: { en: 'Top institutional clients', pt: 'Principais clientes institucionais' },
    Icon: Building2,
  },
  {
    id: 'scale',
    code: '06',
    shortLabel: { en: 'Provinces', pt: 'Províncias' },
    kicker: { en: 'Provinces & contract range', pt: 'Províncias e amplitude contratual' },
    Icon: Compass,
  },
];

// Restrained monochromatic corporate palette: SGEC blue + charcoal/slate tones
const SECTOR_TONES = ['#0071E3', '#1E293B', '#334155', '#475569', '#64748B', '#94A3B8'];

function fmtPct(part: number, total: number): string {
  if (total <= 0) return '0.0%';
  return `${((part / total) * 100).toFixed(1)}%`;
}

export function FinancialScenariosReel({
  lang,
  projects,
  onSelectProject,
}: FinancialScenariosReelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);
  const [ignoreCurrentHover, setIgnoreCurrentHover] = useState(false);
  const [userForcedMotion, setUserForcedMotion] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  const handleDownloadFullPdf = async () => {
    if (isExportingPdf || projects.length === 0) return;
    setIsExportingPdf(true);
    try {
      await exportCredentialsPdf({
        lang,
        projects,
        totalPoolCount: projects.length,
      });
    } catch (err) {
      console.error('Failed to generate full credentials PDF:', err);
    } finally {
      setIsExportingPdf(false);
    }
  };

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const effectivelyPaused =
    isPaused ||
    (!ignoreCurrentHover && isHoveredOrFocused) ||
    (!userForcedMotion && prefersReducedMotion);

  const handleTogglePlayback = () => {
    if (effectivelyPaused) {
      setIsPaused(false);
      setIgnoreCurrentHover(true);
      setUserForcedMotion(true);
    } else {
      setIsPaused(true);
      setIgnoreCurrentHover(false);
      setUserForcedMotion(false);
    }
  };

  useEffect(() => {
    if (effectivelyPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SCENARIOS.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [effectivelyPaused, activeIndex]);

  const formatInt = (val: number) =>
    new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'pt-PT', {
      maximumFractionDigits: 0,
    }).format(Math.round(val));

  const analytics = useMemo(() => {
    const priced = projects
      .filter(
        (p): p is Project & { contractValueMt: number } =>
          p.contractValueMt !== null && p.contractValueMt > 0
      )
      .sort((a, b) => a.contractValueMt - b.contractValueMt);

    const totalMt = priced.reduce((sum, p) => sum + p.contractValueMt, 0);
    const pricedCount = priced.length;
    const totalCount = projects.length;

    const yearMap = new Map<
      number,
      { year: number; totalMt: number; count: number; pricedCount: number }
    >();
    for (const p of projects) {
      const entry = yearMap.get(p.year) ?? { year: p.year, totalMt: 0, count: 0, pricedCount: 0 };
      entry.count += 1;
      if (p.contractValueMt !== null && p.contractValueMt > 0) {
        entry.totalMt += p.contractValueMt;
        entry.pricedCount += 1;
      }
      yearMap.set(p.year, entry);
    }

    const years = Array.from(yearMap.values()).sort((a, b) => a.year - b.year);
    let running = 0;
    const cumulativeYears = years.map((y) => {
      running += y.totalMt;
      return { ...y, cumulativeMt: running };
    });

    const peakYear = years.reduce(
      (best, cur) => (cur.totalMt > best.totalMt ? cur : best),
      years[0]
    );
    const maxYearMt = Math.max(...years.map((y) => y.totalMt), 1);
    const busiestYear = years.reduce(
      (best, cur) => (cur.count > best.count ? cur : best),
      years[0]
    );
    const pricedYearsCount = years.filter((y) => y.pricedCount > 0).length;
    const avgPricedYearMt = pricedYearsCount > 0 ? totalMt / pricedYearsCount : 0;

    const sectorMap = new Map<IndustryId, { id: IndustryId; totalMt: number; count: number }>();
    for (const p of projects) {
      const entry = sectorMap.get(p.industry) ?? { id: p.industry, totalMt: 0, count: 0 };
      entry.count += 1;
      entry.totalMt += p.contractValueMt ?? 0;
      sectorMap.set(p.industry, entry);
    }
    const sectors = Array.from(sectorMap.values()).sort((a, b) => b.totalMt - a.totalMt);

    const completed = projects.filter((p) => p.status === 'completed');
    const active = projects
      .filter((p) => p.status === 'in-progress')
      .sort((a, b) => (b.contractValueMt ?? 0) - (a.contractValueMt ?? 0));
    const completedMt = completed.reduce((s, p) => s + (p.contractValueMt ?? 0), 0);
    const activeMt = active.reduce((s, p) => s + (p.contractValueMt ?? 0), 0);

    const clientMap = new Map<string, { label: string; totalMt: number; count: number }>();
    for (const p of projects) {
      const label = p.client[lang];
      const entry = clientMap.get(p.client.en) ?? { label, totalMt: 0, count: 0 };
      entry.label = label;
      entry.count += 1;
      entry.totalMt += p.contractValueMt ?? 0;
      clientMap.set(p.client.en, entry);
    }
    const clients = Array.from(clientMap.values())
      .sort((a, b) => b.totalMt - a.totalMt)
      .slice(0, 6);
    const top3ClientsMt = clients.slice(0, 3).reduce((s, c) => s + c.totalMt, 0);

    const provMap = new Map<string, { province: string; totalMt: number; count: number }>();
    for (const p of projects) {
      if (!p.province || p.province === 'Nationwide') continue;
      const entry = provMap.get(p.province) ?? { province: p.province, totalMt: 0, count: 0 };
      entry.count += 1;
      entry.totalMt += p.contractValueMt ?? 0;
      provMap.set(p.province, entry);
    }
    const provinces = Array.from(provMap.values()).sort((a, b) => b.totalMt - a.totalMt);

    const smallest = priced[0] ?? null;
    const largest = priced[priced.length - 1] ?? null;
    const medianMt = priced.length
      ? priced.length % 2 === 1
        ? priced[Math.floor(priced.length / 2)].contractValueMt
        : (priced[priced.length / 2 - 1].contractValueMt +
            priced[priced.length / 2].contractValueMt) /
          2
      : 0;
    const averageMt = pricedCount > 0 ? totalMt / pricedCount : 0;
    const spreadMultiple =
      smallest && largest && smallest.contractValueMt > 0
        ? Math.round(largest.contractValueMt / smallest.contractValueMt)
        : 0;

    const milestone2020 = cumulativeYears.find((y) => y.year === 2020) ?? null;
    const addedSince2020Mt = milestone2020 ? totalMt - milestone2020.cumulativeMt : 0;
    const growthSince2020Pct =
      milestone2020 && milestone2020.cumulativeMt > 0
        ? (addedSince2020Mt / milestone2020.cumulativeMt) * 100
        : 0;

    return {
      totalMt,
      pricedCount,
      totalCount,
      years,
      cumulativeYears,
      peakYear,
      maxYearMt,
      busiestYear,
      avgPricedYearMt,
      sectors,
      completed,
      active,
      completedMt,
      activeMt,
      clients,
      top3ClientsMt,
      provinces,
      smallest,
      largest,
      medianMt,
      averageMt,
      spreadMultiple,
      milestone2020,
      addedSince2020Mt,
      growthSince2020Pct,
    };
  }, [projects, lang]);

  const activeScenario = SCENARIOS[activeIndex];
  const focusedYearData =
    analytics.years.find((y) => y.year === selectedYear) ?? analytics.peakYear;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? SCENARIOS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SCENARIOS.length);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === ' ') {
      const tag = (e.target as HTMLElement).tagName;
      if (tag !== 'BUTTON' && tag !== 'A') {
        e.preventDefault();
        handleTogglePlayback();
      }
    }
  };

  // SVG Cumulative Chart coordinates
  const chartW = 840;
  const chartH = 228;
  const padL = 96;
  const padR = 24;
  const padT = 30;
  const padB = 34;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;
  const cumCount = Math.max(analytics.cumulativeYears.length - 1, 1);
  const maxCum = Math.max(analytics.totalMt * 1.09, 1);

  const cumPoints = analytics.cumulativeYears.map((pt, idx) => {
    const x = padL + (idx / cumCount) * plotW;
    const y = padT + plotH - (pt.cumulativeMt / maxCum) * plotH;
    return { ...pt, x, y };
  });

  const linePath = cumPoints
    .map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    cumPoints.length > 0
      ? `${linePath} L${cumPoints[cumPoints.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)} L${cumPoints[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} Z`
      : '';

  const milestoneYears = new Set([2010, 2016, 2020, 2026]);
  const firstYear = analytics.cumulativeYears[0];
  const lastPoint = cumPoints[cumPoints.length - 1];

  return (
    <div
      id="financial-scenarios"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHoveredOrFocused(true)}
      onMouseLeave={() => {
        setIsHoveredOrFocused(false);
        setIgnoreCurrentHover(false);
      }}
      onFocus={() => setIsHoveredOrFocused(true)}
      onBlur={() => setIsHoveredOrFocused(false)}
      aria-roledescription="carousel"
      aria-label={
        lang === 'en'
          ? 'Documented contract scenarios from 2010 to 2026'
          : 'Cenários de contratos documentados de 2010 a 2026'
      }
      className="relative mt-7 bg-white text-[#111318] border border-slate-300/80 rounded-[20px] shadow-[0_6px_24px_rgba(15,23,42,0.06)] overflow-hidden focus-visible:outline-2 focus-visible:outline-[#0071E3]"
    >
      {/* Single clean SGEC corporate blue letterhead rule */}
      <div aria-hidden="true" className="h-[3px] w-full bg-[#0071E3]" />

      {/* Header bar */}
      <div className="px-5 sm:px-7 pt-5 pb-4 border-b border-slate-200 bg-[#F8FAFC]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <img
                src={withBase(ASSET_LOGO)}
                alt="SGEC, Lda"
                className="w-7 h-7 object-contain shrink-0"
                draggable={false}
              />
              <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#0071E3]">
                {lang === 'en'
                  ? 'SGEC, Lda · Financial Track Record'
                  : 'SGEC, Lda · Histórico Financeiro de Obras'}
              </span>
              <span className="text-[11px] font-medium text-[#475569] tabular-nums px-2 py-0.5 rounded bg-slate-200/70">
                2010–2026
              </span>
            </div>

            <div className="mt-2.5 flex flex-wrap items-baseline gap-x-3.5 gap-y-2">
              <p className="font-display tabular-nums text-[clamp(1.6rem,3vw,2.25rem)] font-bold tracking-[-0.02em] leading-none text-[#111318]">
                {formatMzn(analytics.totalMt, lang)}
              </p>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-semibold tabular-nums bg-[#EEF4FC] text-[#0071E3] border border-[#BFDBFE]">
                <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  +{analytics.growthSince2020Pct.toFixed(1)}%{' '}
                  {lang === 'en' ? 'since 2020' : 'desde 2020'}
                </span>
              </span>
            </div>

            <p className="mt-2 text-xs sm:text-[13px] text-[#475569] tabular-nums">
              {lang === 'en'
                ? `Maputo · Alvará 154/OP1/030Z/2024 · ${analytics.pricedCount} priced contracts in ${analytics.provinces.length} provinces`
                : `Maputo · Alvará 154/OP1/030Z/2024 · ${analytics.pricedCount} contratos com valor em ${analytics.provinces.length} províncias`}
              <span aria-hidden="true"> · </span>
              {analytics.totalCount} {lang === 'en' ? 'official records' : 'registos oficiais'}
            </p>
          </div>

          {/* Playback controls & quick full PDF export */}
          <div className="flex flex-wrap items-center gap-2 shrink-0 self-start lg:self-center">
            <span className="text-xs font-semibold tabular-nums text-[#64748B] mr-1">
              {activeScenario.code} / 0{SCENARIOS.length}
            </span>
            <button
              type="button"
              onClick={handleDownloadFullPdf}
              disabled={isExportingPdf || projects.length === 0}
              title={
                lang === 'en'
                  ? 'Download full official project credentials summary (PDF)'
                  : 'Descarregar resumo oficial completo de credenciais (PDF)'
              }
              aria-label={
                lang === 'en'
                  ? 'Download full PDF summary sheet'
                  : 'Descarregar resumo completo em PDF'
              }
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-white hover:bg-slate-100 active:scale-[0.97] border border-slate-200 shadow-xs text-xs font-semibold text-[#1E293B] disabled:opacity-60 disabled:cursor-not-allowed transition-[background-color,transform,opacity] duration-150 whitespace-nowrap"
            >
              {isExportingPdf ? (
                <Loader2 className="w-3.5 h-3.5 text-[#0071E3] animate-spin" aria-hidden="true" />
              ) : (
                <FileDown className="w-3.5 h-3.5 text-[#0071E3]" aria-hidden="true" />
              )}
              <span>PDF</span>
            </button>
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-slate-200 shadow-xs">
              <button
                type="button"
                onClick={handleTogglePlayback}
                aria-pressed={effectivelyPaused}
                aria-label={
                  effectivelyPaused
                    ? lang === 'en'
                      ? 'Resume looped sequence'
                      : 'Retomar sequência'
                    : lang === 'en'
                      ? 'Pause looped sequence'
                      : 'Pausar sequência'
                }
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-semibold text-[#1E293B] hover:bg-slate-100 transition-colors"
              >
                {effectivelyPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#0071E3]" aria-hidden="true" />
                    <span className="hidden sm:inline">{lang === 'en' ? 'Play' : 'Reproduzir'}</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#0071E3]" aria-hidden="true" />
                    <span className="hidden sm:inline">{lang === 'en' ? 'Pause' : 'Pausar'}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label={lang === 'en' ? 'Previous scenario' : 'Cenário anterior'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[#475569] hover:text-[#111318] hover:bg-slate-100 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={lang === 'en' ? 'Next scenario' : 'Próximo cenário'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[#475569] hover:text-[#111318] hover:bg-slate-100 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Clean segmented scenario tabs */}
        <div
          role="tablist"
          aria-label={lang === 'en' ? 'Financial scenario sequence' : 'Sequência de cenários'}
          className="mt-5 inline-flex max-w-full items-center gap-1 p-1 rounded-xl bg-slate-200/60 border border-slate-200 overflow-x-auto no-scrollbar"
        >
          {SCENARIOS.map((scenario, idx) => {
            const active = idx === activeIndex;
            const ScenarioIcon = scenario.Icon;
            return (
              <button
                key={scenario.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`relative overflow-hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 ${
                  active
                    ? 'bg-white text-[#111318] font-semibold shadow-xs'
                    : 'text-[#475569] hover:text-[#111318] hover:bg-white/60'
                }`}
              >
                <ScenarioIcon
                  className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[#0071E3]' : 'text-[#64748B]'}`}
                  aria-hidden="true"
                />
                <span>{t(scenario.shortLabel, lang)}</span>
                {active && !effectivelyPaused && (
                  <span
                    key={`${scenario.id}-${activeIndex}`}
                    aria-hidden="true"
                    style={{ animationDuration: `${SLIDE_DURATION_MS}ms` }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0071E3] animate-reel-progress"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main scenario stage */}
      <div
        key={activeScenario.id}
        role="tabpanel"
        aria-live="off"
        className="px-5 sm:px-7 py-6 sm:py-7 min-h-[360px] flex flex-col justify-between gap-6 bg-white animate-surface-enter"
      >
        {/* 01 — CUMULATIVE GROWTH */}
        {activeScenario.id === 'growth' && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#0071E3]">{t(activeScenario.kicker, lang)}</p>
                <h3 className="mt-1 font-display text-2xl sm:text-[26px] font-bold text-[#111318] leading-[1.2] tracking-[-0.01em]">
                  {lang === 'en'
                    ? 'Contract value accumulated since 2010'
                    : 'Valor contratado acumulado desde 2010'}
                </h3>
                <p className="mt-1.5 text-sm text-[#475569] max-w-2xl">
                  {lang === 'en'
                    ? 'Over half of all recorded value was awarded from 2021 onward, driven by larger water supply and electrical works.'
                    : 'Mais de metade do valor registado foi adjudicado a partir de 2021, com obras hidráulicas e eléctricas de maior dimensão.'}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-slate-200 shrink-0">
                <span className="w-2.5 h-0.5 bg-[#0071E3]" aria-hidden="true" />
                <span className="text-xs font-medium text-[#475569]">
                  {lang === 'en' ? 'Cumulative value (MT)' : 'Valor acumulado (MT)'}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3 sm:p-4 overflow-x-auto no-scrollbar">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                role="img"
                aria-label={
                  lang === 'en'
                    ? 'Cumulative contract value curve from 2010 to 2026'
                    : 'Curva acumulada do valor dos contratos de 2010 a 2026'
                }
                className="w-full min-w-[560px] h-[205px] sm:h-[220px]"
              >
                <defs>
                  <linearGradient id="sgec-light-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0071E3" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#0071E3" stopOpacity="0.01" />
                  </linearGradient>
                </defs>
                {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                  const y = padT + plotH - frac * plotH;
                  const val = Math.round(maxCum * frac);
                  return (
                    <g key={frac}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={chartW - padR}
                        y2={y}
                        stroke="#E2E8F0"
                        strokeDasharray="3 4"
                      />
                      <text
                        x={padL - 10}
                        y={y + 4}
                        textAnchor="end"
                        fill="#64748B"
                        fontSize="10.5"
                        fontFamily="Arial, Helvetica, sans-serif"
                      >
                        {formatInt(val)}
                      </text>
                    </g>
                  );
                })}
                {lastPoint && (
                  <line
                    x1={lastPoint.x}
                    y1={lastPoint.y}
                    x2={lastPoint.x}
                    y2={padT + plotH}
                    stroke="#CBD5E1"
                    strokeDasharray="3 4"
                  />
                )}
                <path d={areaPath} fill="url(#sgec-light-area)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="#0071E3"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {cumPoints.map((pt, idx) => {
                  const isMilestone = milestoneYears.has(pt.year) || idx === cumPoints.length - 1;
                  const showYear = idx % 2 === 0 || isMilestone;
                  const isLast = idx === cumPoints.length - 1;
                  return (
                    <g key={pt.year}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isMilestone ? 4.8 : 3}
                        fill={isLast ? '#0071E3' : '#FFFFFF'}
                        stroke="#0071E3"
                        strokeWidth={isMilestone ? 2.2 : 1.6}
                      />
                      {isMilestone && (
                        <text
                          x={pt.x}
                          y={pt.y - 13}
                          textAnchor={isLast ? 'end' : idx === 0 ? 'start' : 'middle'}
                          fill={isLast ? '#0071E3' : '#111318'}
                          fontSize="11"
                          fontWeight="700"
                          fontFamily="Arial, Helvetica, sans-serif"
                        >
                          {formatInt(pt.cumulativeMt)}
                        </text>
                      )}
                      {showYear && (
                        <text
                          x={pt.x}
                          y={chartH - 10}
                          textAnchor="middle"
                          fill={isMilestone ? '#1E293B' : '#64748B'}
                          fontSize="11"
                          fontWeight={isMilestone ? '700' : '400'}
                          fontFamily="Arial, Helvetica, sans-serif"
                        >
                          {pt.year}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <p className="text-[11px] font-medium text-[#64748B]">
                  {lang === 'en' ? 'First recorded contract (2010)' : 'Primeiro contrato registado (2010)'}
                </p>
                <p className="mt-1 tabular-nums text-[15px] sm:text-base font-bold text-[#111318]">
                  {firstYear ? formatMzn(firstYear.totalMt, lang) : '—'}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <p className="text-[11px] font-medium text-[#64748B]">
                  {lang === 'en' ? 'Through 2020 milestone' : 'Acumulado até 2020'}
                </p>
                <p className="mt-1 tabular-nums text-[15px] sm:text-base font-bold text-[#111318]">
                  {analytics.milestone2020
                    ? formatMzn(analytics.milestone2020.cumulativeMt, lang)
                    : '—'}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#EEF4FC] border border-[#BFDBFE]">
                <p className="text-[11px] font-medium text-[#0071E3]">
                  {lang === 'en' ? 'Added since 2021' : 'Adicionado desde 2021'}
                </p>
                <p className="mt-1 tabular-nums text-[15px] sm:text-base font-bold text-[#111318]">
                  {formatMzn(analytics.addedSince2020Mt, lang)}{' '}
                  <span className="text-xs font-bold text-[#0071E3]">
                    ({fmtPct(analytics.addedSince2020Mt, analytics.totalMt)})
                  </span>
                </p>
              </div>
            </div>
          </>
        )}

        {/* 02 — ANNUAL VOLUME */}
        {activeScenario.id === 'annual' && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#0071E3]">{t(activeScenario.kicker, lang)}</p>
                <h3 className="mt-1 font-display text-2xl sm:text-[26px] font-bold text-[#111318] leading-[1.2] tracking-[-0.01em]">
                  {lang === 'en'
                    ? `${analytics.peakYear.year} recorded the highest annual total`
                    : `${analytics.peakYear.year} registou o maior volume anual`}
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">
                  {lang === 'en'
                    ? 'Select any year on the chart to check its total contract value and number of works.'
                    : 'Seleccione um ano no gráfico para consultar o valor total e o número de obras.'}
                </p>
              </div>

              <div className="px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 sm:text-right shrink-0">
                <p className="text-[11px] font-medium text-[#64748B] tabular-nums">
                  {focusedYearData.year} · {focusedYearData.count}{' '}
                  {lang === 'en' ? 'records' : 'registos'} ·{' '}
                  <span className="text-[#0071E3] font-bold">
                    {fmtPct(focusedYearData.totalMt, analytics.totalMt)}
                  </span>
                </p>
                <p className="mt-0.5 tabular-nums text-lg font-bold text-[#111318]">
                  {formatMzn(focusedYearData.totalMt, lang)}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 px-3 sm:px-5 pt-7 pb-4">
              <div className="flex items-end gap-1.5 sm:gap-3 h-[185px]">
                {analytics.years.map((y) => {
                  const pct = Math.max(
                    (y.totalMt / analytics.maxYearMt) * 100,
                    y.totalMt > 0 ? 6 : 2
                  );
                  const isPeak = y.year === analytics.peakYear.year;
                  const isStrong = y.year === 2020 || y.year === 2021;
                  const isFocused = focusedYearData.year === y.year;
                  return (
                    <button
                      key={y.year}
                      type="button"
                      onMouseEnter={() => setSelectedYear(y.year)}
                      onFocus={() => setSelectedYear(y.year)}
                      onClick={() => setSelectedYear(y.year)}
                      aria-label={`${y.year}: ${formatMzn(y.totalMt, lang)} (${y.count})`}
                      className="flex-1 h-full flex flex-col justify-end items-center gap-2 group focus:outline-none"
                    >
                      <span
                        className={`text-[9.5px] sm:text-[10.5px] tabular-nums font-bold whitespace-nowrap transition-opacity ${
                          isFocused ? 'text-[#0071E3] opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                      >
                        {formatInt(y.totalMt)}
                      </span>
                      <div className="w-full flex-1 flex items-end">
                        <div
                          style={{ height: `${pct}%` }}
                          className={`w-full rounded-t-sm transition-all duration-500 ease-fluid ${
                            isFocused
                              ? 'bg-[#0071E3]'
                              : isPeak
                                ? 'bg-[#0071E3]/80 group-hover:bg-[#0071E3]'
                                : isStrong
                                  ? 'bg-[#334155] group-hover:bg-[#0071E3]'
                                  : 'bg-slate-300 group-hover:bg-[#0071E3]/75'
                          }`}
                        />
                      </div>
                      <span
                        className={`text-[10px] sm:text-[11px] tabular-nums ${
                          isFocused ? 'text-[#0071E3] font-bold' : 'text-[#64748B]'
                        }`}
                      >
                        {String(y.year).slice(-2)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <p className="text-[11px] font-medium text-[#64748B]">
                  {lang === 'en' ? 'Average active year' : 'Média por ano com valor'}
                </p>
                <p className="mt-1 font-bold tabular-nums text-[#111318] text-[15px]">
                  {formatMzn(Math.round(analytics.avgPricedYearMt), lang)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <p className="text-[11px] font-medium text-[#64748B]">
                  {lang === 'en' ? '2020–2021 cycle total' : 'Total do ciclo 2020–2021'}
                </p>
                <p className="mt-1 font-bold tabular-nums text-[#111318] text-[15px]">
                  {formatMzn(
                    analytics.years
                      .filter((y) => y.year === 2020 || y.year === 2021)
                      .reduce((s, y) => s + y.totalMt, 0),
                    lang
                  )}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
                <p className="text-[11px] font-medium text-[#64748B]">
                  {lang === 'en' ? 'Most active year' : 'Ano com mais contratos'}
                </p>
                <p className="mt-1 font-bold tabular-nums text-[#0071E3] text-[15px]">
                  {analytics.busiestYear.year} · {analytics.busiestYear.count}{' '}
                  {lang === 'en' ? 'contracts' : 'obras'}
                </p>
              </div>
            </div>
          </>
        )}

        {/* 03 — SECTOR MIX */}
        {activeScenario.id === 'sectors' && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#0071E3]">{t(activeScenario.kicker, lang)}</p>
                <h3 className="mt-1 font-display text-2xl sm:text-[26px] font-bold text-[#111318] leading-[1.2] tracking-[-0.01em]">
                  {lang === 'en'
                    ? 'Water supply anchors six active work sectors'
                    : 'Abastecimento de água lidera seis sectores de obra'}
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">
                  {lang === 'en'
                    ? "Value distributed across the engineering sectors covered by SGEC's 7th Class license."
                    : 'Distribuição do valor contratado pelos sectores abrangidos pelo alvará de 7ª classe.'}
                </p>
              </div>
              <span className="px-3 py-1.5 rounded-lg bg-[#EEF4FC] border border-[#BFDBFE] text-xs font-semibold text-[#0071E3] tabular-nums shrink-0 self-start sm:self-end">
                {fmtPct(analytics.sectors[0]?.totalMt ?? 0, analytics.totalMt)}{' '}
                {lang === 'en' ? 'water & sanitation' : 'água e saneamento'}
              </span>
            </div>

            <div
              className="w-full h-3.5 rounded-full overflow-hidden flex gap-0.5 bg-slate-100 p-0.5"
              role="img"
              aria-label={lang === 'en' ? 'Proportional share by sector' : 'Proporção por sector'}
            >
              {analytics.sectors.map((sec, idx) => (
                <div
                  key={sec.id}
                  style={{
                    width: `${(sec.totalMt / Math.max(analytics.totalMt, 1)) * 100}%`,
                    backgroundColor: SECTOR_TONES[idx % SECTOR_TONES.length],
                  }}
                  title={`${t(INDUSTRY_MAP[sec.id].label, lang)}: ${fmtPct(sec.totalMt, analytics.totalMt)}`}
                  className="h-full rounded-full transition-all duration-700 ease-fluid"
                />
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {analytics.sectors.map((sec, idx) => {
                const shareWidth =
                  (sec.totalMt / Math.max(analytics.sectors[0]?.totalMt ?? 1, 1)) * 100;
                const tone = SECTOR_TONES[idx % SECTOR_TONES.length];
                return (
                  <div
                    key={sec.id}
                    className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex items-center gap-2 text-sm font-semibold text-[#111318] min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: tone }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{t(INDUSTRY_MAP[sec.id].label, lang)}</span>
                      </span>
                      <span className="text-xs font-semibold tabular-nums text-[#334155] px-2 py-0.5 rounded bg-slate-200/70 shrink-0">
                        {fmtPct(sec.totalMt, analytics.totalMt)}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 text-xs tabular-nums">
                      <span className="font-bold text-[15px] text-[#111318]">
                        {formatMzn(sec.totalMt, lang)}
                      </span>
                      <span className="text-[#64748B]">
                        {sec.count}{' '}
                        {sec.count === 1
                          ? lang === 'en'
                            ? 'contract'
                            : 'obra'
                          : lang === 'en'
                            ? 'contracts'
                            : 'obras'}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        style={{
                          width: `${Math.max(shareWidth, 5)}%`,
                          backgroundColor: tone,
                        }}
                        className="h-full rounded-full transition-all duration-700 ease-fluid"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* 04 — ACTIVE VS COMPLETED */}
        {activeScenario.id === 'delivery' && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#0071E3]">{t(activeScenario.kicker, lang)}</p>
                <h3 className="mt-1 font-display text-2xl sm:text-[26px] font-bold text-[#111318] leading-[1.2] tracking-[-0.01em]">
                  {lang === 'en'
                    ? 'Completed works and ongoing contracts'
                    : 'Obras concluídas e contratos em curso'}
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">
                  {lang === 'en'
                    ? 'Two active water supply contracts in Maputo and Inhambane represent nearly a quarter of recorded value.'
                    : 'Dois sistemas de água em execução em Maputo e Inhambane representam quase um quarto do valor total.'}
                </p>
              </div>
              <div className="px-4 py-2.5 rounded-xl bg-[#EEF4FC] border border-[#BFDBFE] sm:text-right shrink-0">
                <p className="text-[11px] font-semibold text-[#0071E3]">
                  {lang === 'en' ? 'Ongoing value' : 'Valor em curso'}
                </p>
                <p className="tabular-nums text-lg font-bold text-[#111318]">
                  {formatMzn(analytics.activeMt, lang)}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-3">
              <div className="w-full h-3.5 rounded-full overflow-hidden flex gap-1 bg-slate-200 p-0.5">
                <div
                  style={{
                    width: `${(analytics.completedMt / Math.max(analytics.totalMt, 1)) * 100}%`,
                  }}
                  className="h-full rounded-full bg-[#1E293B] transition-all duration-700 ease-fluid"
                />
                <div
                  style={{
                    width: `${(analytics.activeMt / Math.max(analytics.totalMt, 1)) * 100}%`,
                  }}
                  className="h-full rounded-full bg-[#0071E3] transition-all duration-700 ease-fluid"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px] tabular-nums">
                <span className="inline-flex items-center gap-2 text-[#475569]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1E293B]" aria-hidden="true" />
                  <span>
                    <strong className="text-[#111318]">
                      {formatMzn(analytics.completedMt, lang)}
                    </strong>{' '}
                    · {lang === 'en' ? 'Completed' : 'Concluído'} (
                    {fmtPct(analytics.completedMt, analytics.totalMt)})
                  </span>
                </span>
                <span className="inline-flex items-center gap-2 text-[#475569]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0071E3]" aria-hidden="true" />
                  <span>
                    <strong className="text-[#111318]">{formatMzn(analytics.activeMt, lang)}</strong>{' '}
                    · {lang === 'en' ? 'In progress' : 'Em curso'} (
                    {fmtPct(analytics.activeMt, analytics.totalMt)})
                  </span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {analytics.active.slice(0, 2).map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group text-left p-5 rounded-xl bg-white hover:bg-[#F8FAFC] border border-slate-200 hover:border-[#0071E3]/60 transition-all duration-150 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-[#0071E3] tabular-nums">
                        {project.code}
                      </span>
                      <span className="tabular-nums text-sm font-bold text-[#111318]">
                        {formatMzn(project.contractValueMt, lang, project.contractValueLabel)}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[15px] font-bold text-[#111318] group-hover:text-[#0071E3] transition-colors leading-snug line-clamp-2">
                      {t(project.title, lang)}
                    </p>
                    <p className="mt-1 text-xs text-[#64748B]">
                      {t(project.client, lang)} · {project.province}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3]">
                    <span>{lang === 'en' ? 'Open project dossier' : 'Abrir dossiê da obra'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* 05 — TOP CLIENTS */}
        {activeScenario.id === 'clients' && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#0071E3]">{t(activeScenario.kicker, lang)}</p>
                <h3 className="mt-1 font-display text-2xl sm:text-[26px] font-bold text-[#111318] leading-[1.2] tracking-[-0.01em]">
                  {lang === 'en'
                    ? 'Main public institutions and NGO partners'
                    : 'Principais instituições públicas e parceiros'}
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">
                  {lang === 'en'
                    ? `The top 3 clients account for ${fmtPct(analytics.top3ClientsMt, analytics.totalMt)} (${formatMzn(analytics.top3ClientsMt, lang)}) of recorded contracts.`
                    : `Os 3 principais clientes representam ${fmtPct(analytics.top3ClientsMt, analytics.totalMt)} (${formatMzn(analytics.top3ClientsMt, lang)}) dos contratos registados.`}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {analytics.clients.map((client, idx) => {
                const maxClientMt = analytics.clients[0]?.totalMt ?? 1;
                const widthPct = (client.totalMt / Math.max(maxClientMt, 1)) * 100;
                const barColor =
                  idx === 0 ? '#0071E3' : idx < 3 ? '#334155' : '#94A3B8';
                return (
                  <div
                    key={client.label}
                    className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`inline-flex items-center justify-center w-6 h-6 rounded text-[11px] font-bold tabular-nums shrink-0 ${
                            idx === 0
                              ? 'bg-[#EEF4FC] text-[#0071E3]'
                              : 'bg-slate-200/80 text-[#334155]'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span className="text-sm font-semibold text-[#111318] truncate">
                          {client.label}
                        </span>
                      </span>
                      <span className="text-[11px] font-semibold text-[#475569] px-2 py-0.5 rounded bg-slate-200/70 whitespace-nowrap shrink-0 tabular-nums">
                        {client.count}{' '}
                        {client.count === 1
                          ? lang === 'en'
                            ? 'award'
                            : 'obra'
                          : lang === 'en'
                            ? 'awards'
                            : 'obras'}
                      </span>
                    </div>
                    <p className="tabular-nums text-[15px] font-bold text-[#111318]">
                      {formatMzn(client.totalMt, lang)}
                    </p>
                    <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        style={{
                          width: `${Math.max(widthPct, 6)}%`,
                          backgroundColor: barColor,
                        }}
                        className="h-full rounded-full transition-all duration-700 ease-fluid"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* 06 — PROVINCES & CONTRACT SCALE */}
        {activeScenario.id === 'scale' && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#0071E3]">{t(activeScenario.kicker, lang)}</p>
                <h3 className="mt-1 font-display text-2xl sm:text-[26px] font-bold text-[#111318] leading-[1.2] tracking-[-0.01em]">
                  {lang === 'en'
                    ? `Regional spread and contract size range (${analytics.spreadMultiple}×)`
                    : `Presença provincial e dimensão dos contratos (${analytics.spreadMultiple}×)`}
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">
                  {lang === 'en'
                    ? 'From community standpipes in Boane to multi-district water supply systems across six provinces.'
                    : 'De fontanários comunitários em Boane a sistemas de abastecimento de água em seis províncias.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                  {lang === 'en' ? 'By operational province' : 'Por província operacional'}
                </p>
                {analytics.provinces.map((prov, idx) => {
                  const maxProv = analytics.provinces[0]?.totalMt ?? 1;
                  const widthPct = (prov.totalMt / Math.max(maxProv, 1)) * 100;
                  return (
                    <div key={prov.province} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px]">
                        <span className="font-semibold text-[#111318]">{prov.province}</span>
                        <span className="tabular-nums text-[#475569]">
                          <strong className="text-[#111318]">
                            {formatMzn(prov.totalMt, lang)}
                          </strong>{' '}
                          <span className="text-[#64748B]">
                            · {fmtPct(prov.totalMt, analytics.totalMt)}
                          </span>
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          style={{ width: `${Math.max(widthPct, 4)}%` }}
                          className={`h-full rounded-full transition-all duration-700 ease-fluid ${
                            idx === 0 ? 'bg-[#0071E3]' : idx < 4 ? 'bg-[#334155]' : 'bg-slate-400'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
                {analytics.smallest && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(analytics.smallest!)}
                    className="group text-left p-4 rounded-xl bg-white hover:bg-[#F8FAFC] border border-slate-200 hover:border-[#0071E3]/60 transition-colors flex flex-col justify-between"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#64748B]">
                      {lang === 'en' ? 'Smallest award' : 'Menor contrato'}
                    </p>
                    <p className="mt-2 tabular-nums text-[15px] font-bold text-[#111318] group-hover:text-[#0071E3]">
                      {formatMzn(analytics.smallest.contractValueMt, lang)}
                    </p>
                    <p className="mt-1 text-[11px] text-[#64748B]">
                      {analytics.smallest.code} · {analytics.smallest.year}
                    </p>
                  </button>
                )}

                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#64748B]">
                    {lang === 'en' ? 'Median size' : 'Valor mediano'}
                  </p>
                  <p className="mt-2 tabular-nums text-[15px] font-bold text-[#111318]">
                    {formatMzn(Math.round(analytics.medianMt), lang)}
                  </p>
                  <p className="mt-1 text-[11px] text-[#64748B]">
                    {lang === 'en' ? 'Typical tender' : 'Escala típica'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#64748B]">
                    {lang === 'en' ? 'Average value' : 'Valor médio'}
                  </p>
                  <p className="mt-2 tabular-nums text-[15px] font-bold text-[#111318]">
                    {formatMzn(Math.round(analytics.averageMt), lang)}
                  </p>
                  <p className="mt-1 text-[11px] text-[#64748B] tabular-nums">
                    {analytics.pricedCount} {lang === 'en' ? 'awards' : 'contratos'}
                  </p>
                </div>

                {analytics.largest && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(analytics.largest!)}
                    className="group text-left p-4 rounded-xl bg-[#EEF4FC] hover:bg-[#E2EEFC] border border-[#BFDBFE] hover:border-[#0071E3] transition-colors flex flex-col justify-between"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#0071E3]">
                      {lang === 'en' ? 'Largest award' : 'Maior contrato'}
                    </p>
                    <p className="mt-2 tabular-nums text-[15px] font-bold text-[#111318] group-hover:text-[#0071E3]">
                      {formatMzn(analytics.largest.contractValueMt, lang)}
                    </p>
                    <p className="mt-1 text-[11px] text-[#475569]">
                      {analytics.largest.code} · {analytics.largest.year}
                    </p>
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer attribution row */}
      <div className="px-5 sm:px-7 py-3 bg-[#F8FAFC] border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B]">
        <span>
          {lang === 'en'
            ? 'Source: SGEC, Lda official contract register (Meticais, MT)'
            : 'Fonte: Registo oficial de obras da SGEC, Lda (Meticais, MT)'}
        </span>

        <span>
          {effectivelyPaused
            ? lang === 'en'
              ? 'Paused · Press Play to continue'
              : 'Em pausa · Prima Reproduzir para continuar'
            : lang === 'en'
              ? 'Hover to pause · Click bars or contracts for details'
              : 'Passe o rato para pausar · Clique nas barras ou obras'}
        </span>
      </div>
    </div>
  );
}
