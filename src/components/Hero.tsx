import { useEffect, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Language } from '../types';
import { ASSET_BACKDROP_TOWERS, HERO_SLIDES } from '../data/sgecData';
import { UI, formatMznCompact, t } from '../i18n';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  totalDocumentedMt: number;
  onInspectProject: (projectId: string) => void;
}

export function Hero({ lang, onChangeLang, totalDocumentedMt, onInspectProject }: HeroProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const activeSlide = HERO_SLIDES[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handleStageKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section id="top" data-nav-surface="light" className="relative bg-white text-[#111318] overflow-hidden">
      {/* Subtle architectural backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <ResilientImage
          src={ASSET_BACKDROP_TOWERS}
          alt=""
          loading="eager"
          className="w-full h-full object-cover opacity-[0.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/90 to-white" />
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left column: clear, high-legibility typography */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <p className="text-sm font-semibold text-[#0071E3]">
                  {t(UI.hero.kicker, lang)}
                </p>
                <div
                  role="group"
                  aria-label={t(UI.footer.language, lang)}
                  className="inline-flex items-center bg-slate-100 border border-slate-200 p-0.5 rounded-full text-[13px] font-medium"
                >
                  <button
                    type="button"
                    onClick={() => onChangeLang('en')}
                    aria-pressed={lang === 'en'}
                    className={`px-3 py-1 rounded-full active:scale-95 transition-[background-color,color,box-shadow,transform] duration-150 ease-fluid whitespace-nowrap shrink-0 ${
                      lang === 'en'
                        ? 'bg-[#111318] text-white shadow-[0_1px_4px_rgba(0,0,0,0.16)] font-semibold'
                        : 'text-[#374151] hover:text-[#111318]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLang('pt')}
                    aria-pressed={lang === 'pt'}
                    className={`px-3 py-1 rounded-full active:scale-95 transition-[background-color,color,box-shadow,transform] duration-150 ease-fluid whitespace-nowrap shrink-0 ${
                      lang === 'pt'
                        ? 'bg-[#111318] text-white shadow-[0_1px_4px_rgba(0,0,0,0.16)] font-semibold'
                        : 'text-[#374151] hover:text-[#111318]'
                    }`}
                  >
                    PT
                  </button>
                </div>
              </div>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] font-bold leading-[1.12] tracking-[-0.015em] text-[#111318] max-w-[18ch]">
                {t(UI.hero.headline, lang)}
              </h1>

              <p className="mt-6 text-lg leading-[1.68] text-[#475569] max-w-[50ch]">
                {t(UI.hero.lead, lang)}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-[#0071E3] hover:bg-[#0A84FF] active:scale-[0.97] rounded-full transition-[background-color,transform] duration-150 ease-fluid whitespace-nowrap shrink-0"
              >
                {t(UI.hero.primaryCta, lang)}
              </a>
            </div>
          </div>

          {/* Right column: featured project showcase stage */}
          <div
            tabIndex={0}
            onKeyDown={handleStageKeyDown}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            aria-label={t(activeSlide.title, lang)}
            className="lg:col-span-6 relative min-h-[400px] sm:min-h-[480px] lg:min-h-[520px] lg:h-full rounded-[28px] overflow-hidden bg-slate-900 border border-slate-200 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.18)] focus-visible:outline-2 focus-visible:outline-[#0071E3]"
          >
            <ResilientImage
              key={activeSlide.src}
              src={activeSlide.src}
              alt={t(activeSlide.title, lang)}
              objectPosition={activeSlide.objectPosition}
              loading="eager"
              className="w-full h-full object-cover animate-media-fade"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/95 via-black/55 to-transparent pointer-events-none"
              aria-hidden="true"
            />

            {/* Top frosted media controls */}
            <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1 bg-black/55 backdrop-blur-xl p-1 rounded-full border border-white/15">
                {HERO_SLIDES.map((slide, idx) => {
                  const active = idx === slideIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`${t(slide.title, lang)} (${idx + 1}/${HERO_SLIDES.length})`}
                      aria-pressed={active}
                      className={`h-7 px-3 rounded-full text-xs font-semibold tabular-nums active:scale-95 transition-[background-color,color,transform] duration-150 ease-fluid ${
                        active
                          ? 'bg-white text-[#1D1D1F]'
                          : 'text-white/85 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={t(UI.hero.prevSlide, lang)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/55 backdrop-blur-xl hover:bg-black/80 active:scale-[0.94] text-white border border-white/15 transition-[background-color,transform] duration-150 ease-fluid"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={t(UI.hero.nextSlide, lang)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/55 backdrop-blur-xl hover:bg-black/80 active:scale-[0.94] text-white border border-white/15 transition-[background-color,transform] duration-150 ease-fluid"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-white">
              <p className="text-sm text-white/85">{t(activeSlide.kicker, lang)}</p>
              <div className="mt-1.5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="font-display text-xl sm:text-[22px] font-bold leading-snug text-white">
                    {t(activeSlide.title, lang)}
                  </h2>
                  <p className="mt-1.5 tabular-nums text-sm text-white/85">
                    {t(activeSlide.meta, lang)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onInspectProject(activeSlide.projectId)}
                  className="group inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white/20 hover:bg-white hover:text-[#1D1D1F] backdrop-blur-xl text-sm font-medium text-white active:scale-[0.96] transition-[background-color,color,transform] duration-200 ease-fluid whitespace-nowrap shrink-0 self-start sm:self-end"
                >
                  <span>{t(UI.hero.viewProject, lang)}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 ease-fluid group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column specification strip */}
      <div className="relative z-10 bg-white border-t border-b border-slate-200">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            <a
              href="#capabilities"
              className="group py-7 pr-6 hover:bg-[#F8FAFC] transition-colors duration-150 block"
            >
              <dt className="text-sm text-[#475569] group-hover:text-[#0071E3] transition-colors">
                {t(UI.hero.kpiYearsSub, lang)}
              </dt>
              <dd className="mt-1.5 tabular-nums text-2xl sm:text-[30px] font-bold tracking-tight text-[#111318]">
                {t(UI.hero.kpiYears, lang)}
              </dd>
            </a>
            <a
              href="#financial-scenarios"
              className="group py-7 pl-6 lg:px-6 border-l border-slate-200 lg:border-l-0 hover:bg-[#F8FAFC] transition-colors duration-150 block"
            >
              <dt className="text-sm text-[#475569] group-hover:text-[#0071E3] transition-colors">
                {t(UI.hero.kpiValueSub, lang)}
              </dt>
              <dd className="mt-1.5 tabular-nums text-lg sm:text-xl xl:text-[24px] font-bold tracking-tight text-[#111318] whitespace-nowrap">
                {formatMznCompact(totalDocumentedMt, lang)}
              </dd>
            </a>
            <a
              href="#capabilities"
              className="group py-7 pr-6 lg:px-6 hover:bg-[#F8FAFC] transition-colors duration-150 block"
            >
              <dt className="text-sm text-[#475569] group-hover:text-[#0071E3] transition-colors">
                {t(UI.hero.kpiTeamSub, lang)}
              </dt>
              <dd className="mt-1.5 tabular-nums text-2xl sm:text-[30px] font-bold tracking-tight text-[#111318]">
                {t(UI.hero.kpiTeam, lang)}
              </dd>
            </a>
            <a
              href="#capabilities"
              className="group py-7 pl-6 border-l border-slate-200 lg:border-l-0 hover:bg-[#F8FAFC] transition-colors duration-150 block"
            >
              <dt className="text-sm text-[#475569] group-hover:text-[#0071E3] transition-colors">
                {t(UI.hero.kpiLicenseSub, lang)}
              </dt>
              <dd className="mt-1.5 tabular-nums text-2xl sm:text-[30px] font-bold tracking-tight text-[#111318]">
                {t(UI.hero.kpiLicense, lang)}
              </dd>
            </a>
          </dl>
        </div>
      </div>
    </section>
  );
}
