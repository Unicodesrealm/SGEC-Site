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
    <section
      id="environmental"
      data-nav-surface="light"
      className="py-20 lg:py-28 bg-white text-[#111318] border-b border-slate-200"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-display text-3xl sm:text-[42px] font-bold leading-[1.12] tracking-[-0.015em] text-[#111318]">
              {t(UI.environmental.heading, lang)}
            </h2>
            <p className="mt-4 text-lg text-[#475569] leading-[1.6]">
              {t(UI.environmental.subtitle, lang)}
            </p>
            <div className="mt-6 pt-6 border-t border-slate-200">
              <p className="text-[15px] text-[#374151] leading-[1.65]">
                {t(UI.environmental.complianceNote, lang)}
              </p>
              <p className="mt-3 text-[13px] text-[#64748B] leading-[1.55]">
                {t(UI.environmental.interactionHint, lang)}
              </p>
              <button
                type="button"
                onClick={onFilterEnvironmentalWorks}
                className="group mt-5 inline-flex items-center gap-0.5 text-sm font-medium text-[#0071E3] hover:text-[#0A84FF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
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
            <ol className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {ENVIRONMENTAL_STUDIES.map((study) => (
                <li
                  key={study.id}
                  className="group py-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start transition-colors duration-200 hover:bg-[#F8FAFC] sm:px-4 sm:-mx-4 rounded-2xl"
                >
                  <div className="sm:col-span-5">
                    <h3 className="font-display text-xl font-bold text-[#111318] leading-snug">
                      <span className="tabular-nums text-[#0071E3] font-semibold mr-2">
                        {study.number}.
                      </span>
                      {t(study.title, lang)}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#64748B]">
                      {t(study.focus, lang)}
                    </p>

                    <button
                      type="button"
                      onClick={() => onOpenProject(study.relatedProjectId)}
                      aria-label={`${t(UI.environmental.inspectProject, lang)}: ${t(study.title, lang)}`}
                      className="mt-4 block w-full text-left overflow-hidden rounded-2xl bg-slate-100 border border-slate-200 shadow-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0071E3]"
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
                    <p className="mt-2.5 text-[13px] text-[#64748B] leading-[1.5]">
                      {t(study.imageCaption, lang)}
                    </p>
                  </div>

                  <div className="sm:col-span-7">
                    <p className="text-[15px] text-[#374151] leading-[1.65]">
                      {t(study.summary, lang)}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {study.methodology[lang].map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-[14px] text-[#374151] leading-[1.55]"
                        >
                          <Check
                            className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] text-[#64748B]">
                        {study.relatedTech.map((techId, idx) => (
                          <span key={techId} className="inline-flex items-center">
                            <button
                              type="button"
                              onClick={() => onFilterByTech(techId)}
                              className="hover:text-[#111318] hover:underline underline-offset-4 transition-colors"
                            >
                              {t(TECH_MAP[techId].label, lang)}
                            </button>
                            {idx < study.relatedTech.length - 1 && (
                              <span className="ml-1.5 text-slate-400" aria-hidden="true">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenProject(study.relatedProjectId)}
                        className="inline-flex items-center gap-0.5 text-sm font-medium text-[#0071E3] hover:text-[#0A84FF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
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
