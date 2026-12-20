import { ChevronRight } from 'lucide-react';
import type { IndustryId, Language } from '../types';
import { SERVICE_AREAS, TECH_MAP } from '../data/sgecData';
import { UI, t } from '../i18n';

interface CapabilitiesProps {
  lang: Language;
  onFilterByIndustry: (industry: IndustryId) => void;
}

export function CapabilitiesSection({ lang, onFilterByIndustry }: CapabilitiesProps) {
  return (
    <section
      id="capabilities"
      data-nav-surface="light"
      className="py-20 lg:py-28 bg-white text-[#111318] border-b border-slate-200"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-display text-3xl sm:text-[42px] font-bold leading-[1.12] tracking-[-0.015em] text-[#111318]">
              {t(UI.capabilities.heading, lang)}
            </h2>
            <p className="mt-4 text-lg text-[#475569] leading-[1.6]">
              {t(UI.capabilities.subtitle, lang)}
            </p>
            <p className="mt-6 pt-6 border-t border-slate-200 text-[15px] text-[#475569] leading-[1.65]">
              {t(UI.capabilities.licenseNote, lang)}
            </p>
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {SERVICE_AREAS.map((service) => (
                <li
                  key={service.id}
                  className="group py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start transition-colors duration-200 hover:bg-[#F8FAFC] sm:px-4 sm:-mx-4 rounded-2xl"
                >
                  <div className="sm:col-span-5">
                    <h3 className="font-display text-xl font-bold text-[#111318] leading-snug">
                      <span className="tabular-nums text-[#0071E3] font-semibold mr-2">
                        {service.number}.
                      </span>
                      {t(service.title, lang)}
                    </h3>
                    {service.categoryRef && (
                      <p className="mt-1 text-[13px] text-[#64748B]">
                        {t(service.categoryRef, lang)}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-7">
                    <p className="text-[15px] text-[#374151] leading-[1.65]">
                      {t(service.description, lang)}
                    </p>
                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                      <p className="text-[13px] text-[#64748B]">
                        {service.relatedTech.map((id) => t(TECH_MAP[id].label, lang)).join(' · ')}
                      </p>
                      {service.relatedIndustry && (
                        <button
                          type="button"
                          onClick={() => onFilterByIndustry(service.relatedIndustry!)}
                          className="inline-flex items-center gap-0.5 text-sm font-medium text-[#0071E3] hover:text-[#0A84FF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                        >
                          <span>{t(UI.capabilities.viewMatching, lang)}</span>
                          <ChevronRight
                            className="w-4 h-4 transition-transform duration-200 ease-fluid group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      )}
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
