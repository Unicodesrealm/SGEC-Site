import { Building2, ChevronRight, Database, ShieldCheck, Users } from 'lucide-react';
import type { Language } from '../types';
import { DOCUMENTED_PARTNERS, TRUST_CREDENTIALS } from '../data/sgecData';
import { UI, t } from '../i18n';

interface TrustAndPartnersStripProps {
  lang: Language;
  onFilterByPartner: (searchTerm: string) => void;
}

const CREDENTIAL_ICONS = {
  alvara: ShieldCheck,
  erp: Database,
  specialists: Users,
  catalog: Building2,
} as const;

export function TrustAndPartnersStrip({ lang, onFilterByPartner }: TrustAndPartnersStripProps) {
  return (
    <section
      aria-label={t(UI.trust.heading, lang)}
      data-nav-surface="light"
      className="bg-white border-b border-slate-200 text-[#111318]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        {/* Institutional pre-qualification highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 pb-7 border-b border-slate-200">
          {TRUST_CREDENTIALS.map((cred) => {
            const Icon =
              CREDENTIAL_ICONS[cred.id as keyof typeof CREDENTIAL_ICONS] ?? ShieldCheck;
            return (
              <a
                key={cred.id}
                href={cred.href}
                className="group flex items-start gap-3.5 rounded-xl p-2 -m-2 hover:bg-[#EEF1F6]/70 transition-colors duration-150"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0071E3]/10 text-[#0071E3] shrink-0 mt-0.5">
                  <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#111318] group-hover:text-[#0071E3] transition-colors leading-snug">
                    {t(cred.label, lang)}
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#4B5563] leading-snug">
                    {t(cred.detail, lang)}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Documented public & NGO partners */}
        <div className="pt-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#4B5563]">
              {t(UI.trust.heading, lang)}
            </h2>
            <p className="text-[13px] text-[#6B7280]">{t(UI.trust.filterHint, lang)}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {DOCUMENTED_PARTNERS.map((partner) => (
              <button
                key={partner.id}
                type="button"
                onClick={() => onFilterByPartner(partner.searchTerm)}
                className="group text-left px-4 py-3 rounded-xl bg-[#F8FAFC] hover:bg-[#111318] hover:text-white border border-slate-200 hover:border-[#111318] transition-[background-color,border-color,color] duration-150 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#111318] group-hover:text-white leading-snug truncate">
                    {t(partner.name, lang)}
                  </p>
                  <p className="mt-0.5 text-xs text-[#4B5563] group-hover:text-slate-300 truncate">
                    {t(partner.role, lang)}
                  </p>
                </div>
                <ChevronRight
                  className="w-4 h-4 text-[#0071E3] group-hover:text-[#38BDF8] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
