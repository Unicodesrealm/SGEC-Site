import { useMemo, useState } from 'react';
import {
  ArrowDownUp,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  FileDown,
  Grid2x2,
  Info,
  LayoutGrid,
  Loader2,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Table2,
  X,
} from 'lucide-react';
import type {
  IndustryId,
  Language,
  PortfolioSort,
  PortfolioViewMode,
  Project,
  ProjectStatus,
  TechStackId,
} from '../types';
import { INDUSTRIES, INDUSTRY_MAP, TECH_MAP, TECH_STACKS } from '../data/sgecData';
import { UI, formatMzn, statusLabel, t } from '../i18n';
import { downloadPortfolioPdf } from '../utils/downloadPortfolioPdf';
import { exportCredentialsPdf } from '../utils/exportCredentialsPdf';
import { EngineeringPlate } from './EngineeringPlate';
import { FinancialScenariosReel } from './FinancialScenariosReel';
import { ResilientImage } from './ResilientImage';

interface PortfolioExplorerProps {
  lang: Language;
  projects: Project[];
  filteredProjects: Project[];
  visiblePoolCount: number;
  selectedIndustry: IndustryId | 'all';
  onSelectIndustry: (industry: IndustryId | 'all') => void;
  selectedTech: TechStackId[];
  onToggleTech: (tech: TechStackId) => void;
  onSetSingleTech: (tech: TechStackId) => void;
  selectedProvince: string;
  onSelectProvince: (province: string) => void;
  selectedStatus: ProjectStatus | 'all';
  onSelectStatus: (status: ProjectStatus | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: PortfolioSort;
  onSortChange: (sort: PortfolioSort) => void;
  viewMode: PortfolioViewMode;
  onViewModeChange: (mode: PortfolioViewMode) => void;
  onResetFilters: () => void;
  onSelectProject: (project: Project) => void;
}

export function PortfolioExplorer({
  lang,
  projects,
  filteredProjects,
  visiblePoolCount,
  selectedIndustry,
  onSelectIndustry,
  selectedTech,
  onToggleTech,
  onSetSingleTech,
  selectedProvince,
  onSelectProvince,
  selectedStatus,
  onSelectStatus,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  onResetFilters,
  onSelectProject,
}: PortfolioExplorerProps) {
  const [showGroupedTech, setShowGroupedTech] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isDownloadingPortfolio, setIsDownloadingPortfolio] = useState(false);

  const visiblePool = projects;

  const provinces = useMemo(() => {
    const set = new Set<string>();
    for (const p of visiblePool) {
      if (p.province && p.province !== 'Nationwide') set.add(p.province);
    }
    return Array.from(set).sort();
  }, [visiblePool]);

  const industryCounts = useMemo(() => {
    const counts: Record<IndustryId, number> = {
      'water-sanitation': 0,
      healthcare: 0,
      education: 0,
      'energy-electrical': 0,
      'civil-drainage': 0,
      'agriculture-irrigation': 0,
    };
    for (const p of visiblePool) {
      counts[p.industry] += 1;
      if (p.secondaryIndustries) {
        for (const sec of p.secondaryIndustries) {
          counts[sec] += 1;
        }
      }
    }
    return counts;
  }, [visiblePool]);

  const techCounts = useMemo(() => {
    const counts = new Map<TechStackId, number>();
    for (const item of TECH_STACKS) counts.set(item.id, 0);
    for (const p of visiblePool) {
      for (const tech of p.techStack) {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      }
    }
    return counts;
  }, [visiblePool]);

  const orderedTech = useMemo(() => {
    return [...TECH_STACKS].sort((a, b) => (techCounts.get(b.id) ?? 0) - (techCounts.get(a.id) ?? 0));
  }, [techCounts]);

  const topTech = useMemo(() => orderedTech.slice(0, 7), [orderedTech]);

  const groupedTech = useMemo(() => {
    const map = new Map<string, typeof TECH_STACKS>();
    for (const item of TECH_STACKS) {
      const groupName = t(item.group, lang);
      const list = map.get(groupName) ?? [];
      list.push(item);
      map.set(groupName, list);
    }
    return Array.from(map.entries());
  }, [lang]);

  const filteredValueSum = useMemo(
    () => filteredProjects.reduce((acc, p) => acc + (p.contractValueMt ?? 0), 0),
    [filteredProjects]
  );

  const activeFilterCount =
    (selectedIndustry !== 'all' ? 1 : 0) +
    selectedTech.length +
    (selectedProvince !== 'all' ? 1 : 0) +
    (selectedStatus !== 'all' ? 1 : 0) +
    (searchQuery.trim().length > 0 ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0;

  const handleExportPdf = async () => {
    if (isExportingPdf || filteredProjects.length === 0) return;
    setIsExportingPdf(true);
    try {
      const parts: string[] = [];
      if (selectedIndustry !== 'all') {
        parts.push(t(INDUSTRY_MAP[selectedIndustry].shortLabel, lang));
      }
      if (selectedProvince !== 'all') {
        parts.push(selectedProvince);
      }
      if (selectedStatus !== 'all') {
        parts.push(statusLabel(selectedStatus, lang));
      }
      if (selectedTech.length > 0) {
        parts.push(selectedTech.map((id) => t(TECH_MAP[id].label, lang)).join(', '));
      }
      if (searchQuery.trim()) {
        parts.push(`"${searchQuery.trim()}"`);
      }

      await exportCredentialsPdf({
        lang,
        projects: filteredProjects,
        totalPoolCount: visiblePoolCount,
        filterSummary: parts.length > 0 ? parts.join(' · ') : undefined,
      });
    } catch (err) {
      console.error('Failed to generate credentials PDF:', err);
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleDownloadFullPortfolio = async () => {
    if (isDownloadingPortfolio) return;
    setIsDownloadingPortfolio(true);
    try {
      await downloadPortfolioPdf(lang);
    } catch (err) {
      console.error('Failed to download portfolio PDF:', err);
    } finally {
      setIsDownloadingPortfolio(false);
    }
  };

  const matrixTechnologies = useMemo(
    () => orderedTech.filter((tech) => (techCounts.get(tech.id) ?? 0) > 0),
    [orderedTech, techCounts]
  );

  const getMatrixCount = (industryId: IndustryId, techId: TechStackId) =>
    visiblePool.filter((p) => {
      const hasInd =
        p.industry === industryId ||
        (p.secondaryIndustries ? p.secondaryIndustries.includes(industryId) : false);
      return hasInd && p.techStack.includes(techId);
    }).length;

  const handleMatrixCellClick = (industryId: IndustryId, techId: TechStackId) => {
    onSelectIndustry(industryId);
    onSetSingleTech(techId);
    onViewModeChange('grid');
  };

  return (
    <section id="projects" data-nav-surface="light" className="py-20 lg:py-28 bg-white border-b border-slate-200">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header + action toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-[42px] font-bold leading-[1.12] tracking-[-0.015em] text-[#111318]">
              {t(UI.portfolio.heading, lang)}
            </h2>
            <p className="mt-3 text-lg text-[#374151] leading-[1.6]">
              {t(UI.portfolio.subtitle, lang)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Portfolio layout"
              className="inline-flex items-center p-1 bg-slate-900/10 rounded-full"
            >
              {(
                [
                  { id: 'grid', label: UI.portfolio.viewGrid, Icon: LayoutGrid },
                  { id: 'matrix', label: UI.portfolio.viewMatrix, Icon: Grid2x2 },
                  { id: 'table', label: UI.portfolio.viewTable, Icon: Table2 },
                ] as const
              ).map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onViewModeChange(id)}
                  aria-pressed={viewMode === id}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-[13px] font-medium rounded-full active:scale-95 transition-[background-color,color,box-shadow,transform] duration-150 ease-fluid whitespace-nowrap shrink-0 ${
                    viewMode === id
                      ? 'bg-[#111318] text-white shadow-sm font-semibold'
                      : 'text-[#374151] hover:text-[#111318]'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{t(label, lang)}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleDownloadFullPortfolio}
              disabled={isDownloadingPortfolio}
              title={
                lang === 'en'
                  ? 'Download the full discipline-organized portfolio PDF'
                  : 'Descarregar o portfólio completo organizado por disciplina em PDF'
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold text-[#111318] bg-white border border-slate-300 hover:border-[#0071E3] hover:text-[#0071E3] active:scale-[0.97] disabled:opacity-60 disabled:cursor-not-allowed rounded-full transition-[background-color,border-color,color,transform,opacity] duration-150 ease-fluid whitespace-nowrap shrink-0"
            >
              {isDownloadingPortfolio ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <BookOpen className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {isDownloadingPortfolio
                  ? t(UI.portfolio.exportingPdf, lang)
                  : t(UI.portfolio.downloadPortfolio, lang)}
              </span>
            </button>

            <button
              type="button"
              onClick={handleExportPdf}
              disabled={isExportingPdf || filteredProjects.length === 0}
              title={
                hasActiveFilters
                  ? lang === 'en'
                    ? `Download formatted PDF report for the ${filteredProjects.length} filtered records`
                    : `Descarregar relatório PDF para os ${filteredProjects.length} registos filtrados`
                  : lang === 'en'
                    ? 'Download formatted PDF credentials summary sheet'
                    : 'Descarregar resumo executivo de credenciais em PDF'
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold text-white bg-[#0071E3] hover:bg-[#0077ED] active:scale-[0.97] disabled:opacity-60 disabled:cursor-not-allowed rounded-full shadow-xs transition-[background-color,transform,opacity] duration-150 ease-fluid whitespace-nowrap shrink-0"
            >
              {isExportingPdf ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <FileDown className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {isExportingPdf ? t(UI.portfolio.exportingPdf, lang) : t(UI.portfolio.exportPdf, lang)}
              </span>
            </button>
          </div>
        </div>

        {/* Looped Financial Scenarios Showcase (always computed from full documented register) */}
        <FinancialScenariosReel
          lang={lang}
          projects={projects}
          onSelectProject={onSelectProject}
        />

        {/* Unified Control Deck */}
        <div className="mt-7 bg-white border border-slate-200 rounded-[24px] shadow-[0_4px_20px_rgba(15,23,42,0.05)] p-5 sm:p-6 space-y-5">
          {/* 1. Search & Secondary Controls */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 relative">
              <Search
                className="w-4 h-4 text-[#52525B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t(UI.portfolio.searchPlaceholder, lang)}
                aria-label={t(UI.portfolio.searchPlaceholder, lang)}
                className="w-full h-11 pl-10 pr-9 text-[15px] bg-[#EEF1F6] focus:bg-white text-[#1D1D1F] placeholder:text-[#52525B] border border-transparent focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 rounded-full focus:outline-none transition-[background-color,border-color,box-shadow] duration-150"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label={lang === 'en' ? 'Clear search' : 'Limpar pesquisa'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-6 h-6 rounded-full text-[#424245] hover:text-[#1D1D1F] hover:bg-black/[0.06]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="md:col-span-2">
              <select
                value={selectedProvince}
                onChange={(e) => onSelectProvince(e.target.value)}
                aria-label={t(UI.portfolio.provinceFilter, lang)}
                className="w-full h-11 px-3.5 text-sm bg-[#EEF1F6] focus:bg-white text-[#1D1D1F] border border-transparent focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 rounded-full focus:outline-none transition-[background-color,border-color,box-shadow] duration-150"
              >
                <option value="all">{t(UI.portfolio.allProvinces, lang)}</option>
                {provinces.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={selectedStatus}
                onChange={(e) => onSelectStatus(e.target.value as ProjectStatus | 'all')}
                aria-label={t(UI.modal.status, lang)}
                className="w-full h-11 px-3.5 text-sm bg-[#EEF1F6] focus:bg-white text-[#1D1D1F] border border-transparent focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 rounded-full focus:outline-none transition-[background-color,border-color,box-shadow] duration-150"
              >
                <option value="all">{t(UI.portfolio.statusAll, lang)}</option>
                <option value="completed">{statusLabel('completed', lang)}</option>
                <option value="in-progress">{statusLabel('in-progress', lang)}</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as PortfolioSort)}
                aria-label={t(UI.portfolio.sortLabel, lang)}
                className="w-full h-11 px-3.5 text-sm bg-[#EEF1F6] focus:bg-white text-[#1D1D1F] border border-transparent focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 rounded-full focus:outline-none transition-[background-color,border-color,box-shadow] duration-150"
              >
                <option value="featured">{t(UI.portfolio.sortFeatured, lang)}</option>
                <option value="value-desc">{t(UI.portfolio.sortValue, lang)}</option>
                <option value="newest">{t(UI.portfolio.sortNewest, lang)}</option>
                <option value="industry">{t(UI.portfolio.sortIndustry, lang)}</option>
              </select>
            </div>
          </div>

          {/* 2. Industry Sector Selector */}
          <div className="pt-3 border-t border-black/[0.06]">
            <p className="text-[13px] font-semibold text-[#424245] mb-2.5">
              {t(UI.portfolio.industryLabel, lang)}
            </p>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              <button
                type="button"
                onClick={() => onSelectIndustry('all')}
                aria-pressed={selectedIndustry === 'all'}
                className={`px-4 py-2 text-[13px] font-medium rounded-full active:scale-[0.96] transition-[background-color,color,transform] duration-150 ease-fluid whitespace-nowrap shrink-0 ${
                  selectedIndustry === 'all'
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-[#EEF1F6] text-[#1D1D1F] hover:bg-[#E8E8ED]'
                }`}
              >
                {t(UI.portfolio.allIndustries, lang)}{' '}
                <span className="tabular-nums opacity-80">({visiblePool.length})</span>
              </button>
              {INDUSTRIES.map((industry) => {
                const count = industryCounts[industry.id];
                const active = selectedIndustry === industry.id;
                return (
                  <button
                    key={industry.id}
                    type="button"
                    onClick={() => onSelectIndustry(active ? 'all' : industry.id)}
                    aria-pressed={active}
                    disabled={count === 0 && !active}
                    className={`px-4 py-2 text-[13px] font-medium rounded-full active:scale-[0.96] transition-[background-color,color,transform] duration-150 ease-fluid whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed ${
                      active
                        ? 'bg-[#1D1D1F] text-white'
                        : 'bg-[#EEF1F6] text-[#1D1D1F] hover:bg-[#E8E8ED]'
                    }`}
                  >
                    {t(industry.label, lang)}{' '}
                    <span className="tabular-nums opacity-80">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Construction Technology Stack */}
          <div className="pt-4 border-t border-black/[0.06]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
              <p className="text-[13px] font-semibold text-[#424245]">
                {t(UI.portfolio.techLabel, lang)}
                {selectedTech.length > 0 && (
                  <span className="ml-2 tabular-nums text-[#0071E3]">
                    · {selectedTech.length} {lang === 'en' ? 'active' : 'activas'}
                  </span>
                )}
              </p>
              <button
                type="button"
                onClick={() => setShowGroupedTech((prev) => !prev)}
                aria-expanded={showGroupedTech}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0071E3] hover:underline underline-offset-4 whitespace-nowrap"
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                <span>
                  {showGroupedTech
                    ? t(UI.portfolio.showLessTech, lang)
                    : lang === 'en'
                      ? `All ${TECH_STACKS.length} by discipline`
                      : `Todas as ${TECH_STACKS.length} por disciplina`}
                </span>
                {showGroupedTech ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>

            {!showGroupedTech ? (
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                {topTech.map((tech) => {
                  const count = techCounts.get(tech.id) ?? 0;
                  const active = selectedTech.includes(tech.id);
                  return (
                    <button
                      key={tech.id}
                      type="button"
                      onClick={() => onToggleTech(tech.id)}
                      aria-pressed={active}
                      disabled={count === 0 && !active}
                      className={`px-3.5 py-1.5 text-[13px] font-medium rounded-full active:scale-[0.96] transition-[background-color,color,transform] duration-150 ease-fluid whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed ${
                        active
                          ? 'bg-[#0071E3] text-white'
                          : 'bg-[#EEF1F6] text-[#1D1D1F] hover:bg-[#E8E8ED]'
                      }`}
                    >
                      {t(tech.label, lang)}{' '}
                      <span className="tabular-nums opacity-75">{count}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2 animate-surface-enter">
                {groupedTech.map(([groupName, items]) => (
                  <div key={groupName} className="p-4 bg-[#EEF1F6] rounded-2xl">
                    <p className="text-xs font-bold text-[#424245] mb-2.5">{groupName}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {items.map((tech) => {
                        const count = techCounts.get(tech.id) ?? 0;
                        const active = selectedTech.includes(tech.id);
                        return (
                          <button
                            key={tech.id}
                            type="button"
                            onClick={() => onToggleTech(tech.id)}
                            aria-pressed={active}
                            disabled={count === 0 && !active}
                            className={`px-3 py-1.5 text-[13px] font-medium rounded-full active:scale-95 transition-[background-color,color,transform] duration-150 ease-fluid whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed ${
                              active
                                ? 'bg-[#0071E3] text-white'
                                : 'bg-white text-[#1D1D1F] hover:bg-black/[0.04]'
                            }`}
                          >
                            {t(tech.label, lang)}{' '}
                            <span className="tabular-nums opacity-75">{count}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Softened Filter Guidance Note */}
          <div
            role="status"
            aria-live="polite"
            className={`px-4 py-2.5 rounded-2xl flex items-start sm:items-center gap-2.5 text-[13px] leading-[1.5] transition-colors duration-200 ${
              activeFilterCount >= 2
                ? 'bg-[#0071E3]/[0.07] border border-[#0071E3]/20 text-[#0F172A]'
                : 'bg-[#EEF1F6]/80 border border-slate-300/50 text-[#4B5563]'
            }`}
          >
            {activeFilterCount >= 2 ? (
              <CheckCircle2 className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            ) : (
              <Info className="w-4 h-4 text-[#6B7280] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            )}
            <p>
              {activeFilterCount >= 2 ? (
                <>
                  <strong className="tabular-nums font-semibold text-[#111318]">
                    {activeFilterCount}
                  </strong>{' '}
                  {t(UI.portfolio.filterGuideReady, lang)}
                </>
              ) : activeFilterCount === 1 ? (
                <>
                  <strong className="tabular-nums font-semibold text-[#111318]">1</strong>{' '}
                  {t(UI.portfolio.filterGuideOne, lang)}
                </>
              ) : (
                <>
                  <strong className="font-semibold text-[#374151]">
                    {t(UI.portfolio.filterGuideTitle, lang)}
                  </strong>{' '}
                  {t(UI.portfolio.filterGuideIdle, lang)}
                </>
              )}
            </p>
          </div>
        </div>

        {/* Active Filter Bar + Live Count Summary */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#424245]">
          <div className="flex flex-wrap items-center gap-2">
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-1.5">
                {selectedIndustry !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onSelectIndustry('all')}
                    className="inline-flex items-center gap-1 px-3 py-1 text-[13px] font-medium bg-white text-[#1D1D1F] hover:bg-[#E8E8ED] active:scale-95 rounded-full transition-[background-color,transform] duration-150 whitespace-nowrap"
                  >
                    <span>{t(INDUSTRY_MAP[selectedIndustry].shortLabel, lang)}</span>
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
                {selectedTech.map((techId) => (
                  <button
                    key={techId}
                    type="button"
                    onClick={() => onToggleTech(techId)}
                    className="inline-flex items-center gap-1 px-3 py-1 text-[13px] font-medium bg-[#0071E3] text-white hover:bg-[#0077ED] active:scale-95 rounded-full transition-[background-color,transform] duration-150 whitespace-nowrap"
                  >
                    <span>{t(TECH_MAP[techId].label, lang)}</span>
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ))}
                {selectedProvince !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onSelectProvince('all')}
                    className="inline-flex items-center gap-1 px-3 py-1 text-[13px] font-medium bg-white text-[#1D1D1F] hover:bg-[#E8E8ED] active:scale-95 rounded-full transition-[background-color,transform] duration-150 whitespace-nowrap"
                  >
                    <span>{selectedProvince}</span>
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
                {selectedStatus !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onSelectStatus('all')}
                    className="inline-flex items-center gap-1 px-3 py-1 text-[13px] font-medium bg-white text-[#1D1D1F] hover:bg-[#E8E8ED] active:scale-95 rounded-full transition-[background-color,transform] duration-150 whitespace-nowrap"
                  >
                    <span>{statusLabel(selectedStatus, lang)}</span>
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-1 px-2.5 py-1 font-medium text-[#0071E3] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t(UI.portfolio.clearFilters, lang)}</span>
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              {t(UI.portfolio.showing, lang)}{' '}
              <strong className="tabular-nums text-[#1D1D1F]">{filteredProjects.length}</strong>{' '}
              {t(UI.portfolio.of, lang)}{' '}
              <span className="tabular-nums">{visiblePoolCount}</span>{' '}
              {t(UI.portfolio.records, lang)}
            </span>
            {filteredValueSum > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  {t(UI.portfolio.combinedValue, lang)}:{' '}
                  <strong className="tabular-nums text-[#1D1D1F]">
                    {formatMzn(filteredValueSum, lang)}
                  </strong>
                </span>
              </>
            )}
          </div>
        </div>

        {/* VIEW 1: MATRIX (Industry × Technology Stack) */}
        {viewMode === 'matrix' && (
          <div className="mt-8 animate-surface-enter">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <p className="text-[15px] text-[#424245] max-w-3xl leading-relaxed">
                {t(UI.portfolio.matrixIntro, lang)}
              </p>
              <div className="flex items-center gap-3 text-[13px] text-[#424245]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-md bg-[#E8E8ED] inline-block" aria-hidden="true" />
                  <span>1</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-4 h-4 rounded-md bg-[#0071E3]/20 inline-block"
                    aria-hidden="true"
                  />
                  <span>2</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-md bg-[#0071E3] inline-block" aria-hidden="true" />
                  <span>3+</span>
                </span>
              </div>
            </div>
            <div className="bg-white rounded-[24px] overflow-x-auto shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="border-b border-black/[0.06] bg-[#FAFAFC]">
                    <th className="sticky left-0 z-10 bg-[#FAFAFC] px-5 py-4 font-bold text-[#1D1D1F] min-w-[210px] border-r border-black/[0.06]">
                      {t(UI.portfolio.industryLabel, lang)}
                    </th>
                    {matrixTechnologies.map((tech) => (
                      <th
                        key={tech.id}
                        className="px-3 py-4 font-medium text-[#424245] text-center min-w-[116px] align-bottom leading-snug"
                      >
                        {t(tech.label, lang)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.06]">
                  {INDUSTRIES.map((industry) => (
                    <tr key={industry.id} className="hover:bg-[#F5F5F7]/70 transition-colors">
                      <th className="sticky left-0 z-10 bg-white px-5 py-4 font-bold text-[#1D1D1F] border-r border-black/[0.06] whitespace-nowrap">
                        {t(industry.label, lang)}
                      </th>
                      {matrixTechnologies.map((tech) => {
                        const count = getMatrixCount(industry.id, tech.id);
                        return (
                          <td key={tech.id} className="p-2 text-center">
                            {count > 0 ? (
                              <button
                                type="button"
                                onClick={() => handleMatrixCellClick(industry.id, tech.id)}
                                title={`${t(industry.label, lang)} · ${t(tech.label, lang)}: ${count}`}
                                className={`inline-flex items-center justify-center w-9 h-9 rounded-xl tabular-nums text-[13px] font-bold hover:scale-105 active:scale-95 transition-[background-color,color,transform] duration-150 ease-fluid ${
                                  count >= 3
                                    ? 'bg-[#0071E3] text-white hover:bg-[#0077ED]'
                                    : count === 2
                                      ? 'bg-[#0071E3]/15 text-[#0071E3] hover:bg-[#0071E3] hover:text-white'
                                      : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#0071E3] hover:text-white'
                                }`}
                              >
                                {count}
                              </button>
                            ) : (
                              <span className="text-[#A1A1AA]" aria-hidden="true">
                                —
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VIEW 2: REGISTER TABLE */}
        {viewMode === 'table' && (
          <div className="mt-8 animate-surface-enter">
            {filteredProjects.length === 0 ? (
              <EmptyState lang={lang} onReset={onResetFilters} />
            ) : (
              <>
                <p className="mb-4 text-[13px] text-[#4B5563]">{t(UI.portfolio.tableHint, lang)}</p>
                <div className="bg-white rounded-[24px] overflow-x-auto shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
                <table className="w-full text-left border-collapse text-[15px]">
                  <thead>
                    <tr className="border-b border-black/[0.06] bg-[#FAFAFC] text-[13px] font-bold text-[#424245]">
                      <th className="px-5 py-4 min-w-[260px]">
                        {t(UI.portfolio.tableColProject, lang)}
                      </th>
                      <th className="px-4 py-4 min-w-[170px]">
                        {t(UI.portfolio.tableColClient, lang)}
                      </th>
                      <th className="px-4 py-4 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onSortChange('industry')}
                          className="inline-flex items-center gap-1 hover:text-[#1D1D1F]"
                        >
                          <span>{t(UI.portfolio.tableColIndustry, lang)}</span>
                          <ArrowDownUp className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                        </button>
                      </th>
                      <th className="px-4 py-4 min-w-[160px]">
                        {t(UI.portfolio.tableColLocation, lang)}
                      </th>
                      <th className="px-4 py-4 min-w-[210px]">
                        {t(UI.portfolio.tableColStack, lang)}
                      </th>
                      <th className="px-4 py-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onSortChange('value-desc')}
                          className="inline-flex items-center gap-1 hover:text-[#1D1D1F]"
                        >
                          <span>{t(UI.portfolio.tableColValue, lang)}</span>
                          <ArrowDownUp className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                        </button>
                      </th>
                      <th className="px-5 py-4 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onSortChange('newest')}
                          className="inline-flex items-center gap-1 hover:text-[#1D1D1F]"
                        >
                          <span>{t(UI.portfolio.tableColStatus, lang)}</span>
                          <ArrowDownUp className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/[0.06]">
                    {filteredProjects.map((project) => (
                      <tr
                        key={project.id}
                        onClick={() => onSelectProject(project)}
                        className="hover:bg-[#F5F5F7]/75 transition-colors cursor-pointer group"
                      >
                        <td className="px-5 py-4 align-top">
                          <p className="tabular-nums text-xs text-[#52525B]">{project.code}</p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectProject(project);
                            }}
                            className="mt-0.5 text-left font-bold text-[#1D1D1F] group-hover:text-[#0071E3] leading-snug transition-colors"
                          >
                            {t(project.title, lang)}
                          </button>
                        </td>
                        <td className="px-4 py-4 align-top text-sm text-[#424245]">
                          <p className="font-medium text-[#1D1D1F]">{t(project.client, lang)}</p>
                          {project.funder && (
                            <p className="mt-0.5 text-[#52525B]">{t(project.funder, lang)}</p>
                          )}
                        </td>
                        <td className="px-4 py-4 align-top text-sm text-[#1D1D1F] whitespace-nowrap">
                          {t(INDUSTRY_MAP[project.industry].shortLabel, lang)}
                        </td>
                        <td className="px-4 py-4 align-top text-sm text-[#424245]">
                          {t(project.location, lang)}
                        </td>
                        <td className="px-4 py-4 align-top text-sm text-[#424245] leading-relaxed">
                          {project.techStack
                            .slice(0, 3)
                            .map((id) => t(TECH_MAP[id].label, lang))
                            .join(' · ')}
                          {project.techStack.length > 3 && (
                            <span className="text-[#52525B]"> +{project.techStack.length - 3}</span>
                          )}
                        </td>
                        <td className="px-4 py-4 align-top text-right tabular-nums text-sm font-bold text-[#1D1D1F] whitespace-nowrap">
                          {formatMzn(project.contractValueMt, lang, project.contractValueLabel)}
                        </td>
                        <td className="px-5 py-4 align-top text-sm whitespace-nowrap">
                          <p
                            className={`font-medium ${
                              project.status === 'in-progress'
                                ? 'text-[#0071E3]'
                                : project.status === 'completed'
                                  ? 'text-[#1D1D1F]'
                                  : 'text-[#52525B]'
                            }`}
                          >
                            {statusLabel(project.status, lang)}
                          </p>
                          <p className="mt-0.5 text-xs text-[#52525B] tabular-nums">
                            {t(project.period, lang)}
                          </p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              </>
            )}
          </div>
        )}

        {/* VIEW 3: PROJECT GRID */}
        {viewMode === 'grid' && (
          <div className="mt-8 animate-surface-enter">
            {filteredProjects.length === 0 ? (
              <EmptyState lang={lang} onReset={onResetFilters} />
            ) : (
              <>
                <p className="mb-4 text-[13px] text-[#4B5563]">{t(UI.portfolio.gridHint, lang)}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {filteredProjects.map((project, idx) => {
                  const isHeroCard =
                    idx === 0 && Boolean(project.featured) && filteredProjects.length > 1;
                  const techPreview = project.techStack.slice(0, isHeroCard ? 5 : 3);
                  const extraTech = project.techStack.length - techPreview.length;

                  if (isHeroCard) {
                    return (
                      <article
                        key={project.id}
                        className="group md:col-span-2 bg-white border border-slate-200 shadow-[0_4px_20px_rgba(15,23,42,0.05)] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)] rounded-[24px] overflow-hidden transition-[transform,box-shadow] duration-300 ease-fluid grid grid-cols-1 lg:grid-cols-12"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#161617] text-left block w-full"
                        >
                          <ProjectCardMedia project={project} lang={lang} />
                        </button>
                        <div className="lg:col-span-5 p-7 flex flex-col justify-between">
                          <div>
                            <p className="text-[13px] font-medium text-[#52525B]">
                              <span>{t(INDUSTRY_MAP[project.industry].label, lang)}</span>
                              <span aria-hidden="true"> · </span>
                              <span>{project.province}</span>
                            </p>
                            <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-[#1D1D1F]">
                              <button
                                type="button"
                                onClick={() => onSelectProject(project)}
                                className="text-left group-hover:text-[#0071E3] transition-colors"
                              >
                                {t(project.title, lang)}
                              </button>
                            </h3>
                            <p className="mt-3 text-[15px] text-[#424245] leading-[1.65] line-clamp-4">
                              {t(project.summary, lang)}
                            </p>
                            <p className="mt-4 text-[13px] text-[#52525B] leading-relaxed">
                              {techPreview.map((id) => t(TECH_MAP[id].label, lang)).join(' · ')}
                              {extraTech > 0 && ` · +${extraTech} ${t(UI.portfolio.more, lang)}`}
                            </p>
                          </div>

                          <div className="mt-6 pt-4 border-t border-black/[0.06] flex items-end justify-between gap-4">
                            <div>
                              <p className="tabular-nums text-[17px] font-bold text-[#1D1D1F]">
                                {formatMzn(
                                  project.contractValueMt,
                                  lang,
                                  project.contractValueLabel
                                )}
                              </p>
                              <p className="mt-0.5 text-[13px] text-[#424245]">
                                {statusLabel(project.status, lang)}
                                {project.gallery.length > 0 && (
                                  <>
                                    <span aria-hidden="true"> · </span>
                                    <span className="tabular-nums">
                                      {project.gallery.length}{' '}
                                      {project.gallery.length === 1
                                        ? t(UI.portfolio.photo, lang)
                                        : t(UI.portfolio.photos, lang)}
                                    </span>
                                  </>
                                )}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onSelectProject(project)}
                              className="inline-flex items-center gap-0.5 text-sm font-medium text-[#0071E3] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                            >
                              <span>{t(UI.portfolio.openDetails, lang)}</span>
                              <ChevronRight
                                className="w-4 h-4 transition-transform duration-200 ease-fluid group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  }

                  return (
                    <article
                      key={project.id}
                      className="group bg-white border border-slate-200 shadow-[0_4px_20px_rgba(15,23,42,0.05)] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)] rounded-[24px] overflow-hidden transition-[transform,box-shadow] duration-300 ease-fluid flex flex-col"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="relative aspect-[4/3] w-full overflow-hidden bg-[#161617] text-left block shrink-0"
                      >
                        <ProjectCardMedia project={project} lang={lang} />
                      </button>

                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-[13px] font-medium text-[#52525B] truncate">
                            <span>{t(INDUSTRY_MAP[project.industry].label, lang)}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{project.province}</span>
                          </p>
                          <h3 className="mt-1.5 font-display text-[19px] font-bold leading-snug text-[#1D1D1F]">
                            <button
                              type="button"
                              onClick={() => onSelectProject(project)}
                              className="text-left group-hover:text-[#0071E3] transition-colors"
                            >
                              {t(project.title, lang)}
                            </button>
                          </h3>
                          <p className="mt-2.5 text-[15px] text-[#424245] leading-[1.6] line-clamp-2">
                            {t(project.summary, lang)}
                          </p>
                          <p className="mt-3 text-[13px] text-[#52525B] leading-relaxed">
                            {techPreview.map((id) => t(TECH_MAP[id].label, lang)).join(' · ')}
                            {extraTech > 0 && ` · +${extraTech} ${t(UI.portfolio.more, lang)}`}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-black/[0.06] flex items-end justify-between gap-3">
                          <div className="min-w-0">
                            <p className="tabular-nums text-[15px] font-bold text-[#1D1D1F] truncate">
                              {formatMzn(
                                project.contractValueMt,
                                lang,
                                project.contractValueLabel
                              )}
                            </p>
                            <p className="mt-0.5 text-[13px] text-[#424245] truncate">
                              <span
                                className={
                                  project.status === 'in-progress'
                                    ? 'text-[#0071E3] font-medium'
                                    : undefined
                                }
                              >
                                {statusLabel(project.status, lang)}
                              </span>
                              <span aria-hidden="true"> · </span>
                              <span className="tabular-nums">{t(project.period, lang)}</span>
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex items-center gap-0.5 text-sm font-medium text-[#0071E3] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                          >
                            <span>{t(UI.portfolio.openDetails, lang)}</span>
                            <ChevronRight
                              className="w-4 h-4 transition-transform duration-200 ease-fluid group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
              </>
            )}
          </div>
        )}

      </div>
    </section>
  );
}

function ProjectCardMedia({ project, lang }: { project: Project; lang: Language }) {
  if (project.coverImage) {
    if (project.coverFit === 'contain') {
      return (
        <div className="w-full h-full p-4 bg-[#F5F5F7] flex items-center justify-center">
          <ResilientImage
            src={project.coverImage}
            alt={t(project.title, lang)}
            className="w-full h-full object-contain transition-transform duration-500 ease-fluid group-hover:scale-[1.03]"
          />
        </div>
      );
    }
    return (
      <ResilientImage
        src={project.coverImage}
        alt={t(project.title, lang)}
        objectPosition={project.coverObjectPosition ?? 'center center'}
        className="w-full h-full object-cover transition-transform duration-500 ease-fluid group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <EngineeringPlate
      variant={project.plateVariant ?? 'hydraulics'}
      code={project.code}
      subtitle={`${t(project.client, lang)} · ${t(project.location, lang)}`}
    />
  );
}

function EmptyState({ lang, onReset }: { lang: Language; onReset: () => void }) {
  return (
    <div className="bg-white rounded-[24px] shadow-[0_4px_24px_rgba(0,0,0,0.04)] px-6 py-16 text-center">
      <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
        {t(UI.portfolio.emptyTitle, lang)}
      </h3>
      <p className="mt-2 text-base text-[#424245] max-w-md mx-auto">
        {t(UI.portfolio.emptyBody, lang)}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] active:scale-95 rounded-full transition-[background-color,transform] duration-150 ease-fluid"
      >
        <RotateCcw className="w-4 h-4" aria-hidden="true" />
        <span>{t(UI.portfolio.clearFilters, lang)}</span>
      </button>
    </div>
  );
}
