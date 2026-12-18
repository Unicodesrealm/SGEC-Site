import { Check, ChevronRight } from 'lucide-react';
import type { Language, TechStackId } from '../types';
import { ENVIRONMENTAL_STUDIES, TECH_MAP } from '../data/sgecData';
import { UI, t } from '../i18n';
import { ResilientImage } from './ResilientImage';

interface EnvironmentalResearchProps {
  lang: Language;
  onOpenProject: (projectId: string) => void;
  onFilterByTech: (tech: TechStackId) => void;
  onFilterEnvironmentalWorks: () => void;
}

export function EnvironmentalResearchSection({
  lang,
  onOpenProject,
  onFilterByTech,
  onFilterEnvironmentalWorks,
}: EnvironmentalResearchProps) {
  return (
    <section id="environmental" className="py-20 lg:py-28 bg-[#111318] text-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-display text-3xl sm:text-[42px] font-bold leading-[1.12] tracking-[-0.015em] text-white">
              {t(UI.environmental.heading, lang)}
            </h2>
            <p className="mt-4 text-lg text-slate-300 leading-[1.6]">
              {t(UI.environmental.subtitle, lang)}
            </p>
            <div className="mt-6 pt-6 border-t border-white/12">
              <p className="text-[15px] text-slate-300 leading-[1.65]">
                {t(UI.environmental.complianceNote, lang)}
              </p>
              <p className="mt-3 text-[13px] text-slate-400 leading-[1.55]">
                {t(UI.environmental.interactionHint, lang)}
              </p>
              <button
                type="button"
                onClick={onFilterEnvironmentalWorks}
                className="group mt-5 inline-flex items-center gap-0.5 text-sm font-medium text-[#38BDF8] hover:text-sky-300 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <span>{t(UI.environmental.filterPortfolio, lang)}</span>
                <ChevronRight
                  className="w-4 h-4 transition-transform duration-200 ease-fluid group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-white/10 border-t border-b border-white/12">
              {ENVIRONMENTAL_STUDIES.map((study) => (
                <li
                  key={study.id}
                  className="group py-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start transition-colors duration-200 hover:bg-white/[0.04] sm:px-4 sm:-mx-4 rounded-2xl"
                >
                  <div className="sm:col-span-5">
                    <h3 className="font-display text-xl font-bold text-white leading-snug">
                      <span className="tabular-nums text-[#38BDF8] font-semibold mr-2">
                        {study.number}.
                      </span>
                      {t(study.title, lang)}
                    </h3>
                    <p className="mt-1 text-[13px] text-slate-400">
                      {t(study.focus, lang)}
                    </p>

                    <button
                      type="button"
                      onClick={() => onOpenProject(study.relatedProjectId)}
                      aria-label={`${t(UI.environmental.inspectProject, lang)}: ${t(study.title, lang)}`}
                      className="mt-4 block w-full text-left overflow-hidden rounded-2xl bg-black/50 border border-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <ResilientImage
                          src={study.image}
                          alt={t(study.title, lang)}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 ease-fluid group-hover:scale-[1.03]"
                        />
                      </div>
                    </button>
                    <p className="mt-2.5 text-[13px] text-slate-400 leading-[1.5]">
                      {t(study.imageCaption, lang)}
                    </p>
                  </div>

                  <div className="sm:col-span-7">
                    <p className="text-[15px] text-slate-300 leading-[1.65]">
                      {t(study.summary, lang)}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {study.methodology[lang].map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-[14px] text-slate-300/90 leading-[1.55]"
                        >
                          <Check
                            className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] text-slate-400">
                        {study.relatedTech.map((techId, idx) => (
                          <span key={techId} className="inline-flex items-center">
                            <button
                              type="button"
                              onClick={() => onFilterByTech(techId)}
                              className="hover:text-white hover:underline underline-offset-4 transition-colors"
                            >
                              {t(TECH_MAP[techId].label, lang)}
                            </button>
                            {idx < study.relatedTech.length - 1 && (
                              <span className="ml-1.5 text-slate-500" aria-hidden="true">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenProject(study.relatedProjectId)}
                        className="inline-flex items-center gap-0.5 text-sm font-medium text-[#38BDF8] hover:text-sky-300 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                      >
                        <span>{t(UI.environmental.inspectProject, lang)}</span>
                        <ChevronRight
                          className="w-4 h-4 transition-transform duration-200 ease-fluid group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
