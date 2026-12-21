import { useState } from 'react';
import { FileDown, Loader2 } from 'lucide-react';
import type { Language } from '../types';
import { ASSET_LOGO, OFFICE_PROFILE } from '../data/sgecData';
import { UI, t } from '../i18n';
import { downloadPortfolioPdf } from '../utils/downloadPortfolioPdf';
import { withBase } from '../utils/paths';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (page: 'home' | 'gallery', sectionId?: string) => void;
}

export function Footer({ lang, onChangeLang, onNavigate }: FooterProps) {
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: 'home' | 'gallery',
    sectionId?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(page, sectionId);
  };

  const handleDownloadPortfolio = async () => {
    if (isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    try {
      await downloadPortfolioPdf(lang);
    } catch (err) {
      console.error('Failed to download portfolio PDF:', err);
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  return (
    <footer
      data-nav-surface="light"
      className="bg-white border-t border-slate-200 py-12 text-[#475569]"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-16 sm:w-[72px] shrink-0">
              <ResilientImage
                src={ASSET_LOGO}
                alt="SGEC, Lda logo"
                className="w-full h-auto object-contain"
              />
            </div>
            <div>
              <p className="font-display text-base font-bold text-[#111318]">SGEC, Lda</p>
              <p className="text-sm text-[#374151]">{t(UI.footer.legal, lang)}</p>
              <p className="mt-0.5 text-[13px] tabular-nums text-[#64748B]">
                {t(UI.footer.meta, lang)}
              </p>
              <p className="mt-1.5 text-[13px] text-[#475569] leading-relaxed">
                <span>{OFFICE_PROFILE.streetAddress}, Maputo</span>
                <span aria-hidden="true"> · </span>
                <a
                  href={`mailto:${OFFICE_PROFILE.email}`}
                  className="hover:text-[#0071E3] transition-colors"
                >
                  {OFFICE_PROFILE.email}
                </a>
                <span aria-hidden="true"> · </span>
                <a
                  href={OFFICE_PROFILE.phones[0].href}
                  className="tabular-nums hover:text-[#0071E3] transition-colors whitespace-nowrap"
                >
                  {OFFICE_PROFILE.phones[0].label}
                </a>
                <span aria-hidden="true"> / </span>
                <a
                  href={OFFICE_PROFILE.phones[1].href}
                  className="tabular-nums hover:text-[#0071E3] transition-colors whitespace-nowrap"
                >
                  {OFFICE_PROFILE.phones[1].label}
                </a>
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-medium text-[#475569]"
          >
            <a
              href={withBase('/#projects')}
              onClick={(e) => handleLinkClick(e, 'home', 'projects')}
              className="hover:text-[#111318] transition-colors whitespace-nowrap"
            >
              {t(UI.nav.projects, lang)}
            </a>
            <a
              href={withBase('/#capabilities')}
              onClick={(e) => handleLinkClick(e, 'home', 'capabilities')}
              className="hover:text-[#111318] transition-colors whitespace-nowrap"
            >
              {t(UI.nav.capabilities, lang)}
            </a>
            <a
              href={withBase('/#community')}
              onClick={(e) => handleLinkClick(e, 'home', 'community')}
              className="hover:text-[#111318] transition-colors whitespace-nowrap"
            >
              {t(UI.nav.community, lang)}
            </a>
            <a
              href={withBase('/#environmental')}
              onClick={(e) => handleLinkClick(e, 'home', 'environmental')}
              className="hover:text-[#111318] transition-colors whitespace-nowrap"
            >
              {t(UI.nav.environmental, lang)}
            </a>
            <a
              href={withBase('/gallery')}
              onClick={(e) => handleLinkClick(e, 'gallery')}
              className="hover:text-[#111318] transition-colors whitespace-nowrap"
            >
              {t(UI.nav.gallery, lang)}
            </a>
            <a
              href={withBase('/#contact')}
              onClick={(e) => handleLinkClick(e, 'home', 'contact')}
              className="hover:text-[#111318] transition-colors whitespace-nowrap"
            >
              {t(UI.nav.cta, lang)}
            </a>
            <button
              type="button"
              onClick={handleDownloadPortfolio}
              disabled={isDownloadingPdf}
              className="inline-flex items-center gap-1.5 text-[#0071E3] hover:text-[#0077ED] disabled:opacity-60 transition-colors whitespace-nowrap"
            >
              {isDownloadingPdf ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{t(UI.footer.portfolioPdf, lang)}</span>
            </button>
          </nav>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#64748B]">
          <p>{t(UI.footer.rights, lang)}</p>
          <div className="flex items-center gap-2">
            <span>{t(UI.footer.language, lang)}:</span>
            <div className="inline-flex items-center bg-slate-100 border border-slate-200 p-0.5 rounded-full">
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-3 py-1 rounded-full transition-[background-color,color] duration-150 ${
                  lang === 'en'
                    ? 'bg-[#111318] font-semibold text-white shadow-[0_1px_3px_rgba(0,0,0,0.16)]'
                    : 'text-[#475569] hover:text-[#111318]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('pt')}
                className={`px-3 py-1 rounded-full transition-[background-color,color] duration-150 ${
                  lang === 'pt'
                    ? 'bg-[#111318] font-semibold text-white shadow-[0_1px_3px_rgba(0,0,0,0.16)]'
                    : 'text-[#475569] hover:text-[#111318]'
                }`}
              >
                Português
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
