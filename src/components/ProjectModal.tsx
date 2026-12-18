import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import type { Language, Project, TechStackId } from '../types';
import { INDUSTRY_MAP, TECH_MAP } from '../data/sgecData';
import { UI, formatMzn, statusLabel, t } from '../i18n';
import { EngineeringPlate } from './EngineeringPlate';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: Project | null;
  lang: Language;
  onClose: () => void;
  onPrevProject?: () => void;
  onNextProject?: () => void;
  projectPosition?: { current: number; total: number };
  onFilterByTech: (tech: TechStackId) => void;
  onOpenLightbox: (src: string, caption: string, projectId: string) => void;
  onEditProject: (project: Project) => void;
  onDeleteProject: (projectId: string) => void;
}

export function ProjectModal({
  project,
  lang,
  onClose,
  onPrevProject,
  onNextProject,
  projectPosition,
  onFilterByTech,
  onOpenLightbox,
  onEditProject,
  onDeleteProject,
}: ProjectModalProps) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  useEffect(() => {
    setPhotoIdx(0);
    setConfirmingDelete(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (project.gallery.length > 1) {
        if (e.key === 'ArrowRight') {
          setPhotoIdx((prev) => (prev === project.gallery.length - 1 ? 0 : prev + 1));
        } else if (e.key === 'ArrowLeft') {
          setPhotoIdx((prev) => (prev === 0 ? project.gallery.length - 1 : prev - 1));
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasGallery = project.gallery.length > 0;
  const activeMedia = hasGallery ? project.gallery[Math.min(photoIdx, project.gallery.length - 1)] : null;

  const specRows: { label: string; value: string; tabular?: boolean }[] = [
    { label: t(UI.modal.client, lang), value: t(project.client, lang) },
    ...(project.funder ? [{ label: t(UI.modal.funder, lang), value: t(project.funder, lang) }] : []),
    ...(project.supervision
      ? [{ label: t(UI.modal.supervision, lang), value: t(project.supervision, lang) }]
      : []),
    ...(project.leadEngineer
      ? [{ label: t(UI.modal.leadEngineer, lang), value: project.leadEngineer }]
      : []),
    { label: t(UI.modal.workType, lang), value: t(project.workType, lang) },
    { label: t(UI.modal.location, lang), value: t(project.location, lang) },
    { label: t(UI.modal.province, lang), value: project.province },
    {
      label: t(UI.modal.value, lang),
      value: formatMzn(project.contractValueMt, lang, project.contractValueLabel),
      tabular: true,
    },
    { label: t(UI.modal.period, lang), value: t(project.period, lang), tabular: true },
    ...(project.duration ? [{ label: t(UI.modal.duration, lang), value: t(project.duration, lang) }] : []),
    { label: t(UI.modal.status, lang), value: statusLabel(project.status, lang) },
    ...(project.licenseRef
      ? [{ label: t(UI.modal.license, lang), value: project.licenseRef, tabular: true }]
      : []),
    { label: t(UI.modal.source, lang), value: t(project.sourceRef, lang) },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] bg-white rounded-[28px] overflow-y-auto shadow-[0_32px_90px_rgba(0,0,0,0.35)] animate-surface-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky modal sheet header */}
        <div className="sticky top-0 z-20 bg-white/85 backdrop-blur-xl border-b border-black/[0.08] px-6 sm:px-8 py-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[13px] text-[#424245]">
              <span className="tabular-nums font-medium">{project.code}</span>
              <span aria-hidden="true"> · </span>
              <span>{t(INDUSTRY_MAP[project.industry].label, lang)}</span>
              <span aria-hidden="true"> · </span>
              <span className={project.status === 'in-progress' ? 'text-[#0071E3] font-semibold' : undefined}>
                {statusLabel(project.status, lang)}
              </span>
            </p>
            <h2
              id="project-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F] leading-snug"
            >
              {t(project.title, lang)}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {projectPosition && projectPosition.total > 1 && onPrevProject && onNextProject && (
              <div className="hidden sm:inline-flex items-center gap-1 mr-2 pr-2.5 border-r border-black/[0.08]">
                <span className="tabular-nums text-[13px] text-[#52525B] mr-1">
                  {projectPosition.current}/{projectPosition.total}
                </span>
                <button
                  type="button"
                  onClick={onPrevProject}
                  aria-label={lang === 'en' ? 'Previous project' : 'Obra anterior'}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[#1D1D1F] hover:bg-[#F5F5F7] active:scale-95 transition-[background-color,transform] duration-150"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onNextProject}
                  aria-label={lang === 'en' ? 'Next project' : 'Próxima obra'}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[#1D1D1F] hover:bg-[#F5F5F7] active:scale-95 transition-[background-color,transform] duration-150"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label={t(UI.modal.close, lang)}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED] active:scale-95 transition-[background-color,transform] duration-150"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="px-6 sm:px-8 py-6 space-y-8">
          {/* Media viewer */}
          {activeMedia ? (
            <div>
              <div className="relative bg-black rounded-[22px] overflow-hidden h-[300px] sm:h-[420px] flex items-center justify-center">
                <ResilientImage
                  key={activeMedia.src}
                  src={activeMedia.src}
                  alt={t(activeMedia.caption, lang)}
                  loading="eager"
                  className="w-full h-full object-contain animate-media-fade"
                />

                {project.gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setPhotoIdx((prev) => (prev === 0 ? project.gallery.length - 1 : prev - 1))
                      }
                      aria-label={t(UI.gallery.prev, lang)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/55 backdrop-blur-md hover:bg-black/80 active:scale-[0.94] text-white border border-white/15 transition-[background-color,transform] duration-150 ease-fluid"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPhotoIdx((prev) => (prev === project.gallery.length - 1 ? 0 : prev + 1))
                      }
                      aria-label={t(UI.gallery.next, lang)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/55 backdrop-blur-md hover:bg-black/80 active:scale-[0.94] text-white border border-white/15 transition-[background-color,transform] duration-150 ease-fluid"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(activeMedia.src, t(activeMedia.caption, lang), project.id)
                  }
                  aria-label={t(UI.modal.expandPhoto, lang)}
                  className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] font-medium rounded-full bg-black/55 backdrop-blur-md hover:bg-black/80 active:scale-95 text-white border border-white/15 transition-[background-color,transform] duration-150"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{t(UI.modal.expandPhoto, lang)}</span>
                </button>
              </div>

              <div className="mt-3 flex items-start justify-between gap-4 text-sm text-[#424245]">
                <p className="leading-[1.55]">{t(activeMedia.caption, lang)}</p>
                <span className="tabular-nums text-[#52525B] whitespace-nowrap shrink-0">
                  {photoIdx + 1} / {project.gallery.length}
                </span>
              </div>

              {project.gallery.length > 1 && (
                <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
                  {project.gallery.map((media, idx) => (
                    <button
                      key={`${media.src}-${idx}`}
                      type="button"
                      onClick={() => setPhotoIdx(idx)}
                      aria-label={`${t(UI.portfolio.photo, lang)} ${idx + 1}`}
                      aria-current={idx === photoIdx ? 'true' : undefined}
                      className={`relative w-16 h-12 rounded-xl overflow-hidden shrink-0 border-2 transition-[border-color,opacity,transform] duration-150 bg-black ${
                        idx === photoIdx
                          ? 'border-[#0071E3] opacity-100 scale-105'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={media.src}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="h-[220px] sm:h-[260px] rounded-[22px] overflow-hidden">
                <EngineeringPlate
                  variant={project.plateVariant ?? 'hydraulics'}
                  code={project.code}
                  subtitle={`${t(project.client, lang)} · ${t(project.location, lang)}`}
                />
              </div>
              <p className="mt-2.5 text-sm text-[#52525B]">{t(UI.modal.noPhotosNote, lang)}</p>
            </div>
          )}

          {/* Scope & Technical Specs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="font-display text-[17px] font-bold text-[#1D1D1F]">
                  {t(UI.modal.scopeHeading, lang)}
                </h3>
                <p className="mt-2.5 text-base text-[#1D1D1F]/90 leading-[1.65]">
                  {t(project.summary, lang)}
                </p>
                {lang === 'en' && project.officialPtTitle && (
                  <p className="mt-3 text-sm text-[#424245] leading-[1.6]">
                    <span className="font-bold text-[#1D1D1F]">
                      {t(UI.modal.officialTitle, lang)}:
                    </span>{' '}
                    {project.officialPtTitle}
                  </p>
                )}
              </div>

              {project.deliverables[lang].length > 0 && (
                <div>
                  <h3 className="font-display text-[17px] font-bold text-[#1D1D1F]">
                    {t(UI.modal.deliverablesHeading, lang)}
                  </h3>
                  <ul className="mt-3 space-y-3 text-base text-[#1D1D1F]/90 leading-[1.65]">
                    {project.deliverables[lang].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="tabular-nums text-[13px] font-bold text-[#0071E3] pt-1 shrink-0">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-[17px] font-bold text-[#1D1D1F]">
                    {t(UI.modal.techHeading, lang)}
                  </h3>
                  <span className="text-[13px] text-[#52525B]">{t(UI.modal.techHint, lang)}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((techId) => (
                    <button
                      key={techId}
                      type="button"
                      onClick={() => onFilterByTech(techId)}
                      className="px-3.5 py-1.5 text-[13px] font-medium text-[#1D1D1F] bg-[#F5F5F7] hover:bg-[#0071E3] hover:text-white active:scale-[0.95] rounded-full transition-[background-color,color,transform] duration-150 ease-fluid whitespace-nowrap"
                    >
                      {t(TECH_MAP[techId].label, lang)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-6 bg-[#F5F5F7] rounded-[22px]">
                <h3 className="font-display text-[17px] font-bold text-[#1D1D1F] pb-3 border-b border-black/[0.08]">
                  {t(UI.modal.specsHeading, lang)}
                </h3>
                <dl className="divide-y divide-black/[0.08] text-sm">
                  {specRows.map((row) => (
                    <div key={row.label} className="py-3 flex items-start justify-between gap-4">
                      <dt className="text-[13px] text-[#52525B] shrink-0">{row.label}</dt>
                      <dd
                        className={`text-sm text-right text-[#1D1D1F] font-medium leading-snug ${
                          row.tabular ? 'tabular-nums' : ''
                        }`}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {project.isUserCreated && (
                  <div className="mt-4 pt-4 border-t border-black/[0.08] flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEditProject(project)}
                      className="inline-flex items-center justify-center gap-1.5 flex-1 px-3 py-2.5 text-sm font-medium text-[#1D1D1F] bg-white hover:bg-[#E8E8ED] rounded-full transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t(UI.modal.edit, lang)}</span>
                    </button>
                    {confirmingDelete ? (
                      <button
                        type="button"
                        onClick={() => onDeleteProject(project.id)}
                        className="inline-flex items-center justify-center gap-1.5 flex-1 px-3 py-2.5 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-full transition-colors"
                      >
                        <span>{t(UI.modal.confirmDelete, lang)}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmingDelete(true)}
                        className="inline-flex items-center justify-center gap-1.5 flex-1 px-3 py-2.5 text-sm font-medium text-red-600 bg-white hover:bg-red-50 rounded-full transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t(UI.modal.delete, lang)}</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
