import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryCategory, GalleryItem, Language } from '../types';
import { UI, t } from '../i18n';
import { ResilientImage } from './ResilientImage';

interface FieldGalleryProps {
  lang: Language;
  items: GalleryItem[];
  onOpenProject: (projectId: string) => void;
  onOpenLightbox: (index: number, filteredItems: GalleryItem[]) => void;
  onBackHome: () => void;
}

export function FieldGallery({
  lang,
  items,
  onOpenProject,
  onOpenLightbox,
  onBackHome,
}: FieldGalleryProps) {
  const [category, setCategory] = useState<GalleryCategory | 'all'>('all');

  const categories: { id: GalleryCategory | 'all'; label: string }[] = [
    { id: 'all', label: t(UI.gallery.all, lang) },
    { id: 'sanitation', label: t(UI.gallery.sanitation, lang) },
    { id: 'medical-waste', label: t(UI.gallery.medicalWaste, lang) },
    { id: 'health-facility', label: t(UI.gallery.healthFacility, lang) },
    { id: 'civil-drainage', label: t(UI.gallery.civilDrainage, lang) },
    { id: 'site-boards', label: t(UI.gallery.siteBoards, lang) },
  ];

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const item of items) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, [items]);

  const filtered = useMemo(
    () => (category === 'all' ? items : items.filter((item) => item.category === category)),
    [items, category]
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col bg-white">
      {/* Standalone Gallery Hero Banner */}
      <section
        data-nav-surface="light"
        className="bg-white text-[#111318] pt-10 pb-12 sm:pt-14 sm:pb-16 border-b border-slate-200"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-medium text-[#111318] bg-slate-100 hover:bg-slate-200 active:scale-95 rounded-full transition-[background-color,color,transform] duration-150 ease-fluid whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t(UI.gallery.backToHome, lang)}</span>
          </button>

          <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="font-display text-3xl sm:text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-[#111318]">
                {t(UI.gallery.heading, lang)}
              </h1>
              <p className="mt-4 text-lg text-[#475569] leading-[1.6]">
                {t(UI.gallery.subtitle, lang)}
              </p>
            </div>
            <p className="text-sm font-semibold tabular-nums text-[#0071E3] whitespace-nowrap shrink-0">
              {filtered.length} {t(UI.portfolio.photos, lang)}
            </p>
          </div>
        </div>
      </section>

      {/* Main Gallery Masonry Grid */}
      <section
        aria-label={t(UI.gallery.heading, lang)}
        data-nav-surface="light"
        className="flex-1 py-12 lg:py-16"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  aria-pressed={active}
                  className={`px-4 py-2 text-[13px] font-medium rounded-full active:scale-[0.96] transition-[background-color,color,transform] duration-150 ease-fluid whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#111318] text-white shadow-sm'
                      : 'bg-white text-[#111318] border border-slate-300/70 hover:bg-[#EEF1F6]'
                  }`}
                >
                  {cat.label}{' '}
                  <span className="tabular-nums opacity-75">({counts[cat.id] ?? 0})</span>
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-[13px] text-[#4B5563]">
            {t(UI.gallery.interactionHint, lang)}
          </p>

          <div className="mt-6 columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {filtered.map((item, idx) => (
              <figure
                key={item.id}
                className="break-inside-avoid group bg-white border border-slate-200 shadow-[0_4px_20px_rgba(15,23,42,0.05)] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)] rounded-[22px] overflow-hidden transition-[transform,box-shadow] duration-300 ease-fluid"
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(idx, filtered)}
                  className="relative block w-full text-left overflow-hidden bg-[#161617]"
                >
                  <ResilientImage
                    src={item.src}
                    alt={t(item.caption, lang)}
                    className="w-full h-auto block transition-transform duration-500 ease-fluid group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/55 text-white opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-[opacity,transform] duration-200 ease-fluid backdrop-blur-md"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </button>
                <figcaption className="px-5 py-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm text-[#111318] leading-relaxed line-clamp-2">
                      {t(item.caption, lang)}
                    </p>
                    <p className="mt-1 text-[13px] text-[#4B5563] truncate">
                      {t(item.location, lang)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenProject(item.projectId)}
                    aria-label={t(UI.gallery.openProject, lang)}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#374151] hover:text-[#0071E3] hover:bg-[#EEF1F6] active:scale-95 transition-[background-color,color,transform] duration-150 shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export interface LightboxState {
  items: { src: string; caption: string; projectId: string; location?: string }[];
  index: number;
}

interface LightboxModalProps {
  state: LightboxState | null;
  lang: Language;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  onOpenProject: (projectId: string) => void;
}

export function LightboxModal({
  state,
  lang,
  onClose,
  onChangeIndex,
  onOpenProject,
}: LightboxModalProps) {
  useEffect(() => {
    if (!state) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && state.items.length > 1) {
        onChangeIndex(state.index === state.items.length - 1 ? 0 : state.index + 1);
      } else if (e.key === 'ArrowLeft' && state.items.length > 1) {
        onChangeIndex(state.index === 0 ? state.items.length - 1 : state.index - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [state, onClose, onChangeIndex]);

  if (!state) return null;
  const active = state.items[state.index];
  if (!active) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={active.caption}
      className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6 animate-media-fade"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-4 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 text-sm text-white/75">
          <span className="font-medium tabular-nums text-white">
            {state.index + 1} / {state.items.length}
          </span>
          {state.items.length > 1 && (
            <span className="hidden sm:inline">
              · {lang === 'en' ? 'Use ← / → keys or ESC to close' : 'Use ← / → ou ESC para fechar'}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t(UI.modal.close, lang)}
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white transition-[background-color,transform] duration-150"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center min-h-0 my-4"
        onClick={(e) => e.stopPropagation()}
      >
        <ResilientImage
          key={active.src}
          src={active.src}
          alt={active.caption}
          loading="eager"
          className="max-w-full max-h-full object-contain rounded-xl animate-media-fade"
        />

        {state.items.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                onChangeIndex(state.index === 0 ? state.items.length - 1 : state.index - 1)
              }
              aria-label={t(UI.gallery.prev, lang)}
              className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1D1D1F]/80 hover:bg-[#1D1D1F] active:scale-[0.94] text-white border border-white/15 transition-[background-color,transform] duration-150 ease-fluid"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                onChangeIndex(state.index === state.items.length - 1 ? 0 : state.index + 1)
              }
              aria-label={t(UI.gallery.next, lang)}
              className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1D1D1F]/80 hover:bg-[#1D1D1F] active:scale-[0.94] text-white border border-white/15 transition-[background-color,transform] duration-150 ease-fluid"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      <div
        className="max-w-4xl mx-auto w-full space-y-3 text-white border-t border-white/15 pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-base text-white/95 leading-relaxed">{active.caption}</p>
            {active.location && <p className="mt-0.5 text-sm text-white/75">{active.location}</p>}
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenProject(active.projectId);
            }}
            className="inline-flex items-center gap-0.5 text-sm font-medium text-[#38BDF8] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <span>{t(UI.gallery.openProject, lang)}</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {state.items.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
            {state.items.map((item, idx) => (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                onClick={() => onChangeIndex(idx)}
                aria-label={`${t(UI.portfolio.photo, lang)} ${idx + 1}`}
                aria-current={idx === state.index ? 'true' : undefined}
                className={`w-14 h-10 rounded-lg overflow-hidden shrink-0 border-2 transition-[opacity,border-color,transform] duration-150 ${
                  idx === state.index
                    ? 'border-[#38BDF8] opacity-100 scale-105'
                    : 'border-transparent opacity-50 hover:opacity-90'
                }`}
              >
                <ResilientImage src={item.src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
