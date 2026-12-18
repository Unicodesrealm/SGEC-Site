import { useEffect, useRef, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import type { Language } from '../types';
import { ASSET_LOGO, ASSET_LOGO_WHITE } from '../data/sgecData';
import { UI, t } from '../i18n';
import { withBase } from '../utils/paths';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  currentPage: 'home' | 'gallery';
  onNavigate: (page: 'home' | 'gallery', sectionId?: string) => void;
}

const SECTION_IDS = ['projects', 'capabilities', 'community', 'environmental'] as const;
const STORAGE_KEY_LANG_TIP = 'sgec_lang_tip_seen_at_v1';
const LANG_TIP_COOLDOWN_MS = 1000 * 60 * 60 * 4;

export function Header({ lang, onChangeLang, currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [isOnLightSurface, setIsOnLightSurface] = useState(false);
  const [showLangTip, setShowLangTip] = useState(false);
  const langContainerRef = useRef<HTMLDivElement>(null);

  const navLinks: {
    id: string;
    href: string;
    label: string;
    page: 'home' | 'gallery';
    sectionId?: string;
  }[] = [
    {
      id: 'projects',
      href: withBase('/#projects'),
      label: t(UI.nav.projects, lang),
      page: 'home',
      sectionId: 'projects',
    },
    {
      id: 'capabilities',
      href: withBase('/#capabilities'),
      label: t(UI.nav.capabilities, lang),
      page: 'home',
      sectionId: 'capabilities',
    },
    {
      id: 'community',
      href: withBase('/#community'),
      label: t(UI.nav.community, lang),
      page: 'home',
      sectionId: 'community',
    },
    {
      id: 'environmental',
      href: withBase('/#environmental'),
      label: t(UI.nav.environmental, lang),
      page: 'home',
      sectionId: 'environmental',
    },
    {
      id: 'gallery',
      href: withBase('/gallery'),
      label: t(UI.nav.gallery, lang),
      page: 'gallery',
    },
  ];

  useEffect(() => {
    const updateScrollAndSurface = () => {
      setScrolled(window.scrollY > 12);

      // Detect if the sticky navbar is currently overlapping a light section
      const sampleY = 20;
      const lightSections = document.querySelectorAll<HTMLElement>('[data-nav-surface="light"]');
      let overLight = false;
      for (const section of lightSections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= sampleY && rect.bottom > sampleY) {
          overLight = true;
          break;
        }
      }
      setIsOnLightSurface(overLight);

      if (currentPage !== 'home') {
        setActiveSection('gallery');
        return;
      }

      const offset = window.scrollY + 140;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const rafId = requestAnimationFrame(updateScrollAndSurface);
    window.addEventListener('scroll', updateScrollAndSurface, { passive: true });
    window.addEventListener('resize', updateScrollAndSurface, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollAndSurface);
      window.removeEventListener('resize', updateScrollAndSurface);
    };
  }, [currentPage]);

  // Occasional language instruction popover (first visit or after cooldown)
  useEffect(() => {
    let shouldShow = true;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY_LANG_TIP);
      if (raw) {
        const lastSeen = Number(raw);
        if (!Number.isNaN(lastSeen) && Date.now() - lastSeen < LANG_TIP_COOLDOWN_MS) {
          shouldShow = false;
        }
      }
    } catch {
      shouldShow = true;
    }

    if (!shouldShow) return;

    const showTimer = window.setTimeout(() => {
      setShowLangTip(true);
      try {
        window.localStorage.setItem(STORAGE_KEY_LANG_TIP, String(Date.now()));
      } catch {
        // Ignore storage errors
      }
    }, 1500);

    return () => window.clearTimeout(showTimer);
  }, []);

  // Auto-hide popover gently after 7.5s, resetting if user toggles language while reading
  useEffect(() => {
    if (!showLangTip) return;

    const hideTimer = window.setTimeout(() => {
      setShowLangTip(false);
    }, 7500);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowLangTip(false);
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      if (langContainerRef.current && !langContainerRef.current.contains(e.target as Node)) {
        setShowLangTip(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.clearTimeout(hideTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [showLangTip, lang]);

  const dismissLangTip = () => {
    setShowLangTip(false);
    try {
      window.localStorage.setItem(STORAGE_KEY_LANG_TIP, String(Date.now()));
    } catch {
      // Ignore storage errors
    }
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: 'home' | 'gallery',
    sectionId?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  const activeLogoSrc = isOnLightSurface ? ASSET_LOGO : ASSET_LOGO_WHITE;

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter,color] duration-200 ease-fluid border-b ${
        isOnLightSurface
          ? 'bg-transparent backdrop-blur-xl border-black/[0.08] text-[#111318]'
          : scrolled
            ? 'bg-[#0B0D12]/92 backdrop-blur-xl border-white/15 text-white'
            : 'bg-[#0B0D12]/95 backdrop-blur-md border-white/10 text-white'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Resized SGEC logo switching between white-on-dark and default color on light */}
        <a
          href={withBase('/')}
          onClick={(e) => handleNavClick(e, 'home', 'top')}
          aria-label="SGEC, Lda"
          className="inline-flex items-center gap-2.5 hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0"
        >
          <ResilientImage
            src={activeLogoSrc}
            alt="SGEC, Lda"
            loading="eager"
            className="h-12 sm:h-[52px] w-auto object-contain shrink-0"
          />
          <span
            className={`hidden lg:inline font-display text-[17px] font-bold tracking-tight transition-colors duration-200 ${
              isOnLightSurface ? 'text-[#111318]' : 'text-white'
            }`}
          >
            SGEC, Lda
          </span>
        </a>

        {/* Zone 2: Crisp single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex items-center md:gap-3.5 lg:gap-6 text-[14px] lg:text-[15px] font-medium transition-colors duration-200 ${
            isOnLightSurface ? 'text-[#374151]' : 'text-slate-300'
          }`}
        >
          {navLinks.map((link) => {
            const isActive =
              link.page === 'gallery'
                ? currentPage === 'gallery'
                : currentPage === 'home' && activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.page, link.sectionId)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isOnLightSurface
                    ? isActive
                      ? 'text-[#111318] font-semibold'
                      : 'hover:text-[#111318]'
                    : isActive
                      ? 'text-white font-semibold'
                      : 'hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2.5px] rounded-full ${
                      isOnLightSurface ? 'bg-[#0071E3]' : 'bg-[#38BDF8]'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language switch + occasional instruction popover + primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <div ref={langContainerRef} className="relative shrink-0">
            <div
              role="group"
              aria-label={t(UI.footer.language, lang)}
              className={`inline-flex items-center p-0.5 rounded-full text-[13px] font-medium shrink-0 transition-colors duration-200 ${
                isOnLightSurface ? 'bg-black/[0.08]' : 'bg-white/10'
              }`}
            >
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-3 py-1 rounded-full active:scale-95 transition-[background-color,color,box-shadow,transform] duration-150 ease-fluid whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? isOnLightSurface
                      ? 'bg-[#111318] text-white shadow-[0_1px_4px_rgba(0,0,0,0.18)] font-semibold'
                      : 'bg-white text-[#111318] shadow-[0_1px_4px_rgba(0,0,0,0.2)] font-semibold'
                    : isOnLightSurface
                      ? 'text-[#374151] hover:text-[#111318]'
                      : 'text-slate-200 hover:text-white'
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
                    ? isOnLightSurface
                      ? 'bg-[#111318] text-white shadow-[0_1px_4px_rgba(0,0,0,0.18)] font-semibold'
                      : 'bg-white text-[#111318] shadow-[0_1px_4px_rgba(0,0,0,0.2)] font-semibold'
                    : isOnLightSurface
                      ? 'text-[#374151] hover:text-[#111318]'
                      : 'text-slate-200 hover:text-white'
                }`}
              >
                PT
              </button>
            </div>

            {showLangTip && (
              <div
                role="status"
                aria-live="polite"
                className={`absolute right-0 top-full mt-3 w-64 sm:w-72 z-50 backdrop-blur-xl border rounded-2xl shadow-[0_18px_44px_rgba(0,0,0,0.3)] p-3.5 animate-surface-enter ${
                  isOnLightSurface
                    ? 'bg-white/95 text-[#111318] border-black/10'
                    : 'bg-[#191E28]/95 text-white border-white/15'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -top-1.5 right-9 w-3 h-3 rotate-45 border-l border-t ${
                    isOnLightSurface
                      ? 'bg-white border-black/10'
                      : 'bg-[#191E28] border-white/15'
                  }`}
                />
                <div className="relative flex items-start gap-2.5">
                  <Globe
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isOnLightSurface ? 'text-[#0071E3]' : 'text-[#38BDF8]'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-[13px] font-semibold leading-snug ${
                        isOnLightSurface ? 'text-[#111318]' : 'text-white'
                      }`}
                    >
                      {t(UI.nav.langTipTitle, lang)}
                    </p>
                    <p
                      className={`mt-1 text-[13px] leading-[1.45] ${
                        isOnLightSurface ? 'text-[#4B5563]' : 'text-slate-300'
                      }`}
                    >
                      {t(UI.nav.langTipBody, lang)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={dismissLangTip}
                    aria-label={t(UI.nav.langTipClose, lang)}
                    className={`inline-flex items-center justify-center w-6 h-6 -mr-1 -mt-1 rounded-full transition-colors shrink-0 ${
                      isOnLightSurface
                        ? 'text-slate-500 hover:text-[#111318] hover:bg-black/5'
                        : 'text-slate-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <a
            href={withBase('/#contact')}
            onClick={(e) => handleNavClick(e, 'home', 'contact')}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#0071E3] hover:bg-[#0A84FF] active:scale-[0.97] rounded-full transition-[background-color,transform] duration-150 ease-fluid whitespace-nowrap shrink-0"
          >
            {t(UI.nav.cta, lang)}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t(UI.nav.menuClose, lang) : t(UI.nav.menuOpen, lang)}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full active:scale-[0.95] transition-[background-color,color,transform] duration-150 ${
              isOnLightSurface
                ? 'text-[#111318] hover:bg-black/5'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className={`md:hidden backdrop-blur-xl border-b px-4 py-4 space-y-1 animate-surface-enter ${
            isOnLightSurface
              ? 'bg-white/95 border-black/10'
              : 'bg-[#111318]/95 border-white/10'
          }`}
        >
          {navLinks.map((link) => {
            const isActive =
              link.page === 'gallery'
                ? currentPage === 'gallery'
                : currentPage === 'home' && activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.page, link.sectionId)}
                className={`block px-4 py-3 text-base rounded-xl transition-colors ${
                  isOnLightSurface
                    ? isActive
                      ? 'bg-black/[0.08] font-semibold text-[#111318]'
                      : 'text-[#374151] hover:bg-black/[0.04] hover:text-[#111318]'
                    : isActive
                      ? 'bg-white/12 font-semibold text-white'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-2">
            <a
              href={withBase('/#contact')}
              onClick={(e) => handleNavClick(e, 'home', 'contact')}
              className="flex items-center justify-center w-full px-5 py-3 text-base font-medium text-white bg-[#0071E3] hover:bg-[#0A84FF] rounded-full transition-colors"
            >
              {t(UI.nav.cta, lang)}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
