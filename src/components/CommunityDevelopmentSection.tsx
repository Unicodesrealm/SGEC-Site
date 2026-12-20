import { Check, ChevronRight } from 'lucide-react';
import type { Language, TechStackId } from '../types';
import { COMMUNITY_PILLARS, TECH_MAP } from '../data/sgecData';
import { UI, t } from '../i18n';
import { ResilientImage } from './ResilientImage';

interface CommunityDevelopmentProps {
  lang: Language;
  onOpenProject: (projectId: string) => void;
  onFilterByTech: (tech: TechStackId) => void;
  onFilterCommunityWorks: () => void;
}

export function CommunityDevelopmentSection({
  lang,
  onOpenProject,
  onFilterByTech,
  onFilterCommunityWorks,
}: CommunityDevelopmentProps) {
  return (
    <section id="community" data-nav-surface="light" className="py-20 lg:py-28 bg-white text-[#111318] border-b border-slate-200">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-display text-3xl sm:text-[42px] font-bold leading-[1.12] tracking-[-0.015em] text-[#111318]">
              {t(UI.community.heading, lang)}
            </h2>
            <p className="mt-4 text-lg text-[#374151] leading-[1.6]">
              {t(UI.community.subtitle, lang)}
            </p>
            <div className="mt-6 pt-6 border-t border-slate-200">
              <p className="text-[15px] text-[#374151] leading-[1.65]">
                {t(UI.community.pecNote, lang)}
              </p>
              <p className="mt-3 text-[13px] text-[#4B5563] leading-[1.55]">
                {t(UI.community.interactionHint, lang)}
              </p>
              <button
                type="button"
                onClick={onFilterCommunityWorks}
                className="group mt-5 inline-flex items-center gap-0.5 text-sm font-medium text-[#0071E3] hover:text-[#0A84FF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <span>{t(UI.community.filterPortfolio, lang)}</span>
                <ChevronRight
                  className="w-4 h-4 transition-transform duration-200 ease-fluid group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {COMMUNITY_PILLARS.map((pillar) => (
                <li
                  key={pillar.id}
                  className="group py-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start transition-colors duration-200 hover:bg-[#F8FAFC] sm:px-4 sm:-mx-4 rounded-2xl"
                >
                  <div className="sm:col-span-5">
                    <h3 className="font-display text-xl font-bold text-[#111318] leading-snug">
                      <span className="tabular-nums text-[#0071E3] font-semibold mr-2">
                        {pillar.number}.
                      </span>
                      {t(pillar.title, lang)}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#4B5563]">
                      {t(pillar.focus, lang)}
                    </p>

                    <button
                      type="button"
                      onClick={() => onOpenProject(pillar.relatedProjectId)}
                      aria-label={`${t(UI.community.inspectProject, lang)}: ${t(pillar.title, lang)}`}
                      className="mt-4 block w-full text-left overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0071E3]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#161617]">
                        <ResilientImage
                          src={pillar.image}
                          alt={t(pillar.title, lang)}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 ease-fluid group-hover:scale-[1.03]"
                        />
                      </div>
                    </button>
                    <p className="mt-2.5 text-[13px] text-[#4B5563] leading-[1.5]">
                      {t(pillar.imageCaption, lang)}
                    </p>
                  </div>

                  <div className="sm:col-span-7">
                    <p className="text-[15px] text-[#1F2937] leading-[1.65]">
                      {t(pillar.summary, lang)}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {pillar.initiatives[lang].map((point, idx) => (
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
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] text-[#4B5563]">
                        {pillar.relatedTech.map((techId, idx) => (
                          <span key={techId} className="inline-flex items-center">
                            <button
                              type="button"
                              onClick={() => onFilterByTech(techId)}
                              className="hover:text-[#111318] hover:underline underline-offset-4 transition-colors"
                            >
                              {t(TECH_MAP[techId].label, lang)}
                            </button>
                            {idx < pillar.relatedTech.length - 1 && (
                              <span className="ml-1.5 text-slate-400" aria-hidden="true">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenProject(pillar.relatedProjectId)}
                        className="inline-flex items-center gap-0.5 text-sm font-medium text-[#0071E3] hover:text-[#0A84FF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                      >
                        <span>{t(UI.community.inspectProject, lang)}</span>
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
