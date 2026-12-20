import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import type {
  GalleryItem,
  IndustryId,
  InquiryRecord,
  Language,
  PortfolioSort,
  PortfolioViewMode,
  ProjectStatus,
  TechStackId,
} from './types';
import { INDUSTRY_MAP, INITIAL_PROJECTS, TECH_MAP, buildGalleryItems } from './data/sgecData';
import { t } from './i18n';
import { BASE_PATH, withBase } from './utils/paths';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustAndPartnersStrip } from './components/TrustAndPartnersStrip';
import { MozambiqueProjectMap } from './components/MozambiqueProjectMap';
import { PortfolioExplorer } from './components/PortfolioExplorer';
import { CapabilitiesSection } from './components/CapabilitiesAndCompany';
import { CommunityDevelopmentSection } from './components/CommunityDevelopmentSection';
import { EnvironmentalResearchSection } from './components/EnvironmentalResearchSection';
import { ContactSection } from './components/DocumentsAndContact';
import { Footer } from './components/Footer';
import type { LightboxState } from './components/FieldGallery';

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);
const FieldGallery = lazy(() =>
  import('./components/FieldGallery').then((m) => ({ default: m.FieldGallery }))
);
const LightboxModal = lazy(() =>
  import('./components/FieldGallery').then((m) => ({ default: m.LightboxModal }))
);

const STORAGE_KEY_INQUIRIES = 'sgec_inquiries_v1';
const STORAGE_KEY_LANG = 'sgec_lang_v1';

type PageRoute = 'home' | 'gallery';

function getPageFromLocation(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  let path = window.location.pathname.replace(/\/+$/, '');
  if (BASE_PATH && path.startsWith(BASE_PATH)) {
    path = path.slice(BASE_PATH.length);
  }
  if (path === '/gallery' || window.location.hash === '#/gallery') {
    return 'gallery';
  }
  return 'home';
}

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = loadStoredJson<string>(STORAGE_KEY_LANG, 'en');
    return saved === 'pt' ? 'pt' : 'en';
  });

  const [currentPage, setCurrentPage] = useState<PageRoute>(() => getPageFromLocation());

  const [inquiries, setInquiries] = useState<InquiryRecord[]>(() =>
    loadStoredJson<InquiryRecord[]>(STORAGE_KEY_INQUIRIES, [])
  );

  const [selectedIndustry, setSelectedIndustry] = useState<IndustryId | 'all'>('all');
  const [selectedTech, setSelectedTech] = useState<TechStackId[]>([]);
  const [selectedProvince, setSelectedProvince] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<PortfolioSort>('featured');
  const [viewMode, setViewMode] = useState<PortfolioViewMode>('grid');

  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getPageFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_LANG, JSON.stringify(lang));
      document.documentElement.lang = lang === 'pt' ? 'pt-MZ' : 'en';

      const pageTitle =
        currentPage === 'gallery'
          ? lang === 'pt'
            ? 'SGEC, Lda — Galeria de Obras Executadas'
            : 'SGEC, Lda — Field Documentation Gallery'
          : lang === 'pt'
            ? 'SGEC, Lda — Portfólio de Engenharia e Construção'
            : 'SGEC, Lda — Engineering & Construction Portfolio';

      const pageDesc =
        currentPage === 'gallery'
          ? lang === 'pt'
            ? 'Fotografias reais de obras executadas pela SGEC, Lda em Moçambique: blocos sanitários inclusivos, incineradoras hospitalares, unidades SAAJ e drenagem pluvial.'
            : 'Authentic site and handover photography from SGEC, Lda works across Mozambique: inclusive sanitation blocks, medical waste incinerators, SAAJ health units, and stormwater drainage.'
          : lang === 'pt'
            ? 'A SGEC, Lda executa engenharia civil, água, saneamento, saúde, educação e infraestruturas eléctricas em Moçambique. Explore o nosso portfólio de obras.'
            : 'SGEC, Lda delivers civil engineering, water, sanitation, healthcare, education, and electrical construction across Mozambique. Explore our project portfolio.';

      document.title = pageTitle;

      const canonicalUrl = window.location.origin + window.location.pathname;
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalUrl);

      const metaUpdates: Record<string, string> = {
        'meta[name="description"]': pageDesc,
        'meta[property="og:title"]': pageTitle,
        'meta[property="og:description"]': pageDesc,
        'meta[property="og:url"]': canonicalUrl,
        'meta[property="og:image"]': `${window.location.origin}${withBase('/assets/rendered/profile-cover.jpg')}`,
        'meta[name="twitter:title"]': pageTitle,
        'meta[name="twitter:description"]': pageDesc,
        'meta[name="twitter:image"]': `${window.location.origin}${withBase('/assets/rendered/profile-cover.jpg')}`,
      };

      Object.entries(metaUpdates).forEach(([selector, content]) => {
        let el = document.querySelector(selector);
        if (!el && selector.startsWith('meta[property="og:url"]')) {
          el = document.createElement('meta');
          el.setAttribute('property', 'og:url');
          document.head.appendChild(el);
        }
        if (el) {
          el.setAttribute('content', content);
        }
      });
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [lang, currentPage]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [inquiries]);

  const allProjects = INITIAL_PROJECTS;
  const visiblePool = allProjects;

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matches = visiblePool.filter((p) => {
      if (selectedIndustry !== 'all') {
        const hasIndustry =
          p.industry === selectedIndustry ||
          (p.secondaryIndustries ? p.secondaryIndustries.includes(selectedIndustry) : false);
        if (!hasIndustry) return false;
      }
      if (selectedTech.length > 0) {
        const hasAllTech = selectedTech.every((tech) => p.techStack.includes(tech));
        if (!hasAllTech) return false;
      }
      if (selectedProvince !== 'all') {
        const locLower = p.location.en.toLowerCase() + ' ' + p.location.pt.toLowerCase();
        if (p.province !== selectedProvince && !locLower.includes(selectedProvince.toLowerCase())) {
          return false;
        }
      }
      if (selectedStatus !== 'all' && p.status !== selectedStatus) {
        return false;
      }
      if (q) {
        const haystack = [
          p.code,
          p.title.en,
          p.title.pt,
          p.officialPtTitle ?? '',
          p.client.en,
          p.client.pt,
          p.funder?.en ?? '',
          p.location.en,
          p.location.pt,
          p.province,
          p.licenseRef ?? '',
          ...p.techStack.map((id) => `${TECH_MAP[id].label.en} ${TECH_MAP[id].label.pt}`),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return matches.sort((a, b) => {
      if (sortBy === 'featured') {
        if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
        return (b.contractValueMt ?? -1) - (a.contractValueMt ?? -1);
      }
      if (sortBy === 'value-desc') {
        return (b.contractValueMt ?? -1) - (a.contractValueMt ?? -1);
      }
      if (sortBy === 'newest') {
        return b.year - a.year || (b.contractValueMt ?? -1) - (a.contractValueMt ?? -1);
      }
      return t(INDUSTRY_MAP[a.industry].label, lang).localeCompare(
        t(INDUSTRY_MAP[b.industry].label, lang)
      );
    });
  }, [
    visiblePool,
    selectedIndustry,
    selectedTech,
    selectedProvince,
    selectedStatus,
    searchQuery,
    sortBy,
    lang,
  ]);

  const galleryItems = useMemo(() => buildGalleryItems(allProjects), [allProjects]);

  const totalDocumentedMt = useMemo(
    () => allProjects.reduce((sum, p) => sum + (p.contractValueMt ?? 0), 0),
    [allProjects]
  );

  const activeProject = useMemo(
    () => allProjects.find((p) => p.id === activeProjectId) ?? null,
    [allProjects, activeProjectId]
  );

  const modalNavList = useMemo(() => {
    if (!activeProject) return [];
    const inFiltered = filteredProjects.some((p) => p.id === activeProject.id);
    return inFiltered ? filteredProjects : allProjects;
  }, [activeProject, filteredProjects, allProjects]);

  const activeModalIndex = useMemo(() => {
    if (!activeProject) return -1;
    return modalNavList.findIndex((p) => p.id === activeProject.id);
  }, [activeProject, modalNavList]);

  const handlePrevModalProject = useCallback(() => {
    if (modalNavList.length <= 1 || activeModalIndex < 0) return;
    const prevIdx = activeModalIndex === 0 ? modalNavList.length - 1 : activeModalIndex - 1;
    setActiveProjectId(modalNavList[prevIdx].id);
  }, [modalNavList, activeModalIndex]);

  const handleNextModalProject = useCallback(() => {
    if (modalNavList.length <= 1 || activeModalIndex < 0) return;
    const nextIdx = activeModalIndex === modalNavList.length - 1 ? 0 : activeModalIndex + 1;
    setActiveProjectId(modalNavList[nextIdx].id);
  }, [modalNavList, activeModalIndex]);

  const handleNavigate = useCallback(
    (page: PageRoute, sectionId?: string) => {
      const targetUrl = withBase(
        page === 'gallery'
          ? '/gallery'
          : sectionId && sectionId !== 'top'
            ? `/#${sectionId}`
            : '/'
      );

      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }

      if (page === 'gallery') {
        setCurrentPage('gallery');
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const switchingFromGallery = currentPage !== 'home';
      setCurrentPage('home');

      if (!sectionId || sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: switchingFromGallery ? 'auto' : 'smooth' });
        return;
      }

      const scrollTarget = () => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (switchingFromGallery) {
        requestAnimationFrame(() => requestAnimationFrame(scrollTarget));
      } else {
        scrollTarget();
      }
    },
    [currentPage]
  );

  const handleToggleTech = useCallback((tech: TechStackId) => {
    setSelectedTech((prev) =>
      prev.includes(tech) ? prev.filter((item) => item !== tech) : [...prev, tech]
    );
  }, []);

  const handleSetSingleTech = useCallback((tech: TechStackId) => {
    setSelectedTech([tech]);
  }, []);

  const handleResetFilters = useCallback(() => {
    setSelectedIndustry('all');
    setSelectedTech([]);
    setSelectedProvince('all');
    setSelectedStatus('all');
    setSearchQuery('');
  }, []);

  const handleFilterByIndustryFromSection = useCallback(
    (industry: IndustryId) => {
      setSelectedIndustry(industry);
      setSelectedTech([]);
      setSelectedProvince('all');
      setSelectedStatus('all');
      setViewMode('grid');
      handleNavigate('home', 'projects');
    },
    [handleNavigate]
  );

  const handleFilterByTechFromSection = useCallback(
    (tech: TechStackId) => {
      setActiveProjectId(null);
      setSelectedIndustry('all');
      setSelectedTech([tech]);
      setSelectedProvince('all');
      setSelectedStatus('all');
      setViewMode('grid');
      handleNavigate('home', 'projects');
    },
    [handleNavigate]
  );

  const handleFilterByPartner = useCallback(
    (term: string) => {
      setSelectedIndustry('all');
      setSelectedTech([]);
      setSelectedProvince('all');
      setSelectedStatus('all');
      setSearchQuery(term);
      setViewMode('grid');
      handleNavigate('home', 'projects');
    },
    [handleNavigate]
  );

  const handleOpenGalleryLightbox = useCallback(
    (index: number, items: GalleryItem[]) => {
      setLightbox({
        index,
        items: items.map((item) => ({
          src: item.src,
          caption: t(item.caption, lang),
          projectId: item.projectId,
          location: t(item.location, lang),
        })),
      });
    },
    [lang]
  );

  const handleOpenSingleLightbox = useCallback(
    (src: string, caption: string, projectId: string) => {
      const project = allProjects.find((p) => p.id === projectId);
      if (project && project.gallery.length > 0) {
        const idx = Math.max(
          0,
          project.gallery.findIndex((m) => m.src === src)
        );
        setLightbox({
          index: idx,
          items: project.gallery.map((m) => ({
            src: m.src,
            caption: t(m.caption, lang),
            projectId: project.id,
            location: t(project.location, lang),
          })),
        });
        return;
      }
      setLightbox({
        index: 0,
        items: [{ src, caption, projectId }],
      });
    },
    [allProjects, lang]
  );

  const handleSubmitInquiry = useCallback((record: InquiryRecord) => {
    setInquiries((prev) => [record, ...prev]);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111318]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Header
        lang={lang}
        onChangeLang={setLang}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {currentPage === 'gallery' ? (
          <Suspense
            fallback={
              <div className="min-h-[60vh] bg-white text-[#475569] flex items-center justify-center text-sm">
                {lang === 'en' ? 'Loading field gallery...' : 'A carregar galeria...'}
              </div>
            }
          >
            <FieldGallery
              lang={lang}
              items={galleryItems}
              onOpenProject={(id) => setActiveProjectId(id)}
              onOpenLightbox={handleOpenGalleryLightbox}
              onBackHome={() => handleNavigate('home', 'top')}
            />
          </Suspense>
        ) : (
          <>
            <Hero
              lang={lang}
              onChangeLang={setLang}
              totalDocumentedMt={totalDocumentedMt}
              onInspectProject={(id) => setActiveProjectId(id)}
            />

            <TrustAndPartnersStrip lang={lang} onFilterByPartner={handleFilterByPartner} />

            <MozambiqueProjectMap
              lang={lang}
              projects={allProjects}
              onOpenProject={(id) => setActiveProjectId(id)}
            />

            <PortfolioExplorer
              lang={lang}
              projects={allProjects}
              filteredProjects={filteredProjects}
              visiblePoolCount={visiblePool.length}
              selectedIndustry={selectedIndustry}
              onSelectIndustry={setSelectedIndustry}
              selectedTech={selectedTech}
              onToggleTech={handleToggleTech}
              onSetSingleTech={handleSetSingleTech}
              selectedProvince={selectedProvince}
              onSelectProvince={setSelectedProvince}
              selectedStatus={selectedStatus}
              onSelectStatus={setSelectedStatus}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortBy={sortBy}
              onSortChange={setSortBy}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              onResetFilters={handleResetFilters}
              onSelectProject={(project) => setActiveProjectId(project.id)}
            />

            <CapabilitiesSection
              lang={lang}
              onFilterByIndustry={handleFilterByIndustryFromSection}
            />

            <CommunityDevelopmentSection
              lang={lang}
              onOpenProject={(id) => setActiveProjectId(id)}
              onFilterByTech={handleFilterByTechFromSection}
              onFilterCommunityWorks={() => handleFilterByIndustryFromSection('education')}
            />

            <EnvironmentalResearchSection
              lang={lang}
              onOpenProject={(id) => setActiveProjectId(id)}
              onFilterByTech={handleFilterByTechFromSection}
              onFilterEnvironmentalWorks={() => handleFilterByIndustryFromSection('water-sanitation')}
            />

            <ContactSection
              lang={lang}
              inquiries={inquiries}
              onSubmitInquiry={handleSubmitInquiry}
            />
          </>
        )}
      </main>

      <Footer lang={lang} onChangeLang={setLang} onNavigate={handleNavigate} />

      {activeProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={activeProject}
            lang={lang}
            onClose={() => setActiveProjectId(null)}
            onPrevProject={handlePrevModalProject}
            onNextProject={handleNextModalProject}
            projectPosition={
              activeModalIndex >= 0
                ? { current: activeModalIndex + 1, total: modalNavList.length }
                : undefined
            }
            onFilterByTech={handleFilterByTechFromSection}
            onOpenLightbox={handleOpenSingleLightbox}
          />
        </Suspense>
      )}

      {lightbox && (
        <Suspense fallback={null}>
          <LightboxModal
            state={lightbox}
            lang={lang}
            onClose={() => setLightbox(null)}
            onChangeIndex={(index) => setLightbox((prev) => (prev ? { ...prev, index } : null))}
            onOpenProject={(id) => setActiveProjectId(id)}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
