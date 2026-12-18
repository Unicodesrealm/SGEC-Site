import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Upload, X } from 'lucide-react';
import type { IndustryId, Language, Project, ProjectStatus, TechStackId } from '../types';
import { INDUSTRIES, MOZAMBIQUE_PROVINCES, TECH_STACKS } from '../data/sgecData';
import { UI, statusLabel, t } from '../i18n';

interface AddProjectModalProps {
  open: boolean;
  editingProject: Project | null;
  lang: Language;
  onClose: () => void;
  onSave: (project: Project) => void;
}

export function AddProjectModal({
  open,
  editingProject,
  lang,
  onClose,
  onSave,
}: AddProjectModalProps) {
  const [title, setTitle] = useState('');
  const [client, setClient] = useState('');
  const [funder, setFunder] = useState('');
  const [industry, setIndustry] = useState<IndustryId>('water-sanitation');
  const [status, setStatus] = useState<ProjectStatus>('completed');
  const [province, setProvince] = useState('Maputo');
  const [location, setLocation] = useState('');
  const [valueInput, setValueInput] = useState('');
  const [period, setPeriod] = useState('2026');
  const [licenseRef, setLicenseRef] = useState('154/OP1/030Z/2024');
  const [summary, setSummary] = useState('');
  const [deliverablesText, setDeliverablesText] = useState('');
  const [techStack, setTechStack] = useState<TechStackId[]>(['reinforced-concrete']);
  const [coverDataUrl, setCoverDataUrl] = useState<string | undefined>(undefined);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    if (editingProject) {
      setTitle(t(editingProject.title, lang));
      setClient(t(editingProject.client, lang));
      setFunder(editingProject.funder ? t(editingProject.funder, lang) : '');
      setIndustry(editingProject.industry);
      setStatus(editingProject.status);
      setProvince(editingProject.province);
      setLocation(t(editingProject.location, lang));
      setValueInput(editingProject.contractValueMt !== null ? String(editingProject.contractValueMt) : '');
      setPeriod(t(editingProject.period, lang));
      setLicenseRef(editingProject.licenseRef ?? '154/OP1/030Z/2024');
      setSummary(t(editingProject.summary, lang));
      setDeliverablesText(editingProject.deliverables[lang].join('\n'));
      setTechStack(editingProject.techStack);
      setCoverDataUrl(editingProject.coverImage);
    } else {
      setTitle('');
      setClient('');
      setFunder('');
      setIndustry('water-sanitation');
      setStatus('completed');
      setProvince('Maputo');
      setLocation('');
      setValueInput('');
      setPeriod('2026');
      setLicenseRef('154/OP1/030Z/2024');
      setSummary('');
      setDeliverablesText('');
      setTechStack(['reinforced-concrete']);
      setCoverDataUrl(undefined);
    }
    setError('');
  }, [open, editingProject, lang]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const toggleTech = (id: TechStackId) => {
    setTechStack((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setError(t(UI.addModal.errImageSize, lang));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCoverDataUrl(reader.result);
        setError('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !client.trim() || !location.trim() || !summary.trim()) {
      setError(t(UI.addModal.errRequired, lang));
      return;
    }
    if (techStack.length === 0) {
      setError(t(UI.addModal.errTech, lang));
      return;
    }

    const parsedValue = valueInput.trim() ? Number(valueInput.replace(/,/g, '')) : null;
    const numericValue = parsedValue !== null && Number.isFinite(parsedValue) && parsedValue >= 0 ? parsedValue : null;
    const yearMatch = period.match(/\b(19|20)\d{2}\b/);
    const year = yearMatch ? Number(yearMatch[0]) : 2026;
    const deliverables = deliverablesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const project: Project = {
      id: editingProject?.id ?? `custom-${Date.now()}`,
      code: editingProject?.code ?? `SGEC-C-${String(Date.now()).slice(-4)}`,
      title: { en: title.trim(), pt: title.trim() },
      industry,
      workType: {
        en: INDUSTRIES.find((i) => i.id === industry)?.label.en ?? 'Civil Works',
        pt: INDUSTRIES.find((i) => i.id === industry)?.label.pt ?? 'Construção Civil',
      },
      client: { en: client.trim(), pt: client.trim() },
      funder: funder.trim() ? { en: funder.trim(), pt: funder.trim() } : undefined,
      province,
      location: { en: location.trim(), pt: location.trim() },
      contractValueMt: numericValue,
      period: { en: period.trim() || '2026', pt: period.trim() || '2026' },
      year,
      status,
      licenseRef: licenseRef.trim() || undefined,
      sourceRef: { en: 'Added via Portfolio Manager', pt: 'Adicionado no Gestor de Portfólio' },
      summary: { en: summary.trim(), pt: summary.trim() },
      deliverables: { en: deliverables, pt: deliverables },
      techStack,
      coverImage: coverDataUrl,
      plateVariant: industry === 'energy-electrical' ? 'electrical' : 'hydraulics',
      gallery: coverDataUrl
        ? [
            {
              src: coverDataUrl,
              category:
                industry === 'healthcare'
                  ? 'health-facility'
                  : industry === 'water-sanitation' || industry === 'education'
                    ? 'sanitation'
                    : 'civil-drainage',
              caption: { en: title.trim(), pt: title.trim() },
            },
          ]
        : [],
      isUserCreated: true,
    };

    onSave(project);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[92vh] bg-white rounded-[28px] overflow-y-auto shadow-[0_32px_90px_rgba(0,0,0,0.35)] animate-surface-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/85 backdrop-blur-xl border-b border-black/[0.08] px-6 py-4 flex items-start justify-between gap-4">
          <div>
            <h2 id="add-project-title" className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">
              {editingProject ? t(UI.addModal.titleEdit, lang) : t(UI.addModal.titleAdd, lang)}
            </h2>
            <p className="mt-1 text-[13px] text-[#424245]">{t(UI.addModal.subtitle, lang)}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(UI.modal.close, lang)}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED] active:scale-95 transition-[background-color,transform] duration-150"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div
              role="alert"
              className="px-4 py-3 text-sm font-medium text-red-800 bg-red-50 border border-red-200 rounded-2xl"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-[13px] font-semibold text-[#424245] mb-1.5">
                {t(UI.addModal.fieldTitle, lang)} *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full h-11 px-3.5 text-[15px] border border-[#D2D2D7] focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl text-[#1D1D1F]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#424245] mb-1.5">
                {t(UI.addModal.fieldClient, lang)} *
              </label>
              <input
                type="text"
                required
                value={client}
                onChange={(e) => setClient(e.target.value)}
                className="w-full h-11 px-3.5 text-[15px] border border-[#D2D2D7] focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl text-[#1D1D1F]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#424245] mb-1.5">
                {t(UI.addModal.fieldFunder, lang)}
              </label>
              <input
                type="text"
                value={funder}
                onChange={(e) => setFunder(e.target.value)}
                className="w-full h-11 px-3.5 text-[15px] border border-[#D2D2D7] focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl text-[#1D1D1F]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#424245] mb-1.5">
                {t(UI.addModal.fieldIndustry, lang)}
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value as IndustryId)}
                className="w-full h-11 px-3.5 text-[15px] border border-[#D2D2D7] focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl text-[#1D1D1F] bg-white"
              >
                {INDUSTRIES.map((ind) => (
                  <option key={ind.id} value={ind.id}>
                    {t(ind.label, lang)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#424245] mb-1.5">
                {t(UI.addModal.fieldStatus, lang)}
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                className="w-full h-11 px-3.5 text-[15px] border border-[#D2D2D7] focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl text-[#1D1D1F] bg-white"
              >
                <option value="completed">{statusLabel('completed', lang)}</option>
                <option value="in-progress">{statusLabel('in-progress', lang)}</option>
              </select>
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#424245] mb-1.5">
                {t(UI.addModal.fieldProvince, lang)}
              </label>
              <select
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                className="w-full h-11 px-3.5 text-[15px] border border-[#D2D2D7] focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl text-[#1D1D1F] bg-white"
              >
                {MOZAMBIQUE_PROVINCES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#424245] mb-1.5">
                {t(UI.addModal.fieldLocation, lang)} *
              </label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Boane District, Maputo"
                className="w-full h-11 px-3.5 text-[15px] border border-[#D2D2D7] focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl text-[#1D1D1F]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#424245] mb-1.5">
                {t(UI.addModal.fieldValue, lang)}
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={valueInput}
                onChange={(e) => setValueInput(e.target.value)}
                placeholder="e.g. 4500000"
                className="w-full h-11 px-3.5 text-[15px] tabular-nums border border-[#D2D2D7] focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl text-[#1D1D1F]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[13px] font-semibold text-[#424245] mb-1.5">
                  {t(UI.addModal.fieldPeriod, lang)}
                </label>
                <input
                  type="text"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="w-full h-11 px-3.5 text-[15px] border border-[#D2D2D7] focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl text-[#1D1D1F]"
                />
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-[#424245] mb-1.5">
                  {t(UI.addModal.fieldLicense, lang)}
                </label>
                <input
                  type="text"
                  value={licenseRef}
                  onChange={(e) => setLicenseRef(e.target.value)}
                  className="w-full h-11 px-3.5 text-[15px] tabular-nums border border-[#D2D2D7] focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl text-[#1D1D1F]"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[13px] font-semibold text-[#424245] mb-1.5">
                {t(UI.addModal.fieldSummary, lang)} *
              </label>
              <textarea
                rows={3}
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full p-3.5 text-[15px] leading-[1.55] border border-[#D2D2D7] focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-2xl text-[#1D1D1F]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[13px] font-semibold text-[#424245] mb-1.5">
                {t(UI.addModal.fieldDeliverables, lang)}
              </label>
              <textarea
                rows={3}
                value={deliverablesText}
                onChange={(e) => setDeliverablesText(e.target.value)}
                className="w-full p-3.5 text-[15px] leading-[1.55] border border-[#D2D2D7] focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-2xl text-[#1D1D1F]"
              />
            </div>

            <div className="sm:col-span-2">
              <p className="text-[13px] font-semibold text-[#424245] mb-2">
                {t(UI.addModal.fieldTech, lang)} *
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TECH_STACKS.map((tech) => {
                  const selected = techStack.includes(tech.id);
                  return (
                    <button
                      key={tech.id}
                      type="button"
                      onClick={() => toggleTech(tech.id)}
                      aria-pressed={selected}
                      className={`px-3.5 py-1.5 text-[13px] font-medium rounded-full active:scale-95 transition-[background-color,color,transform] duration-150 ease-fluid ${
                        selected
                          ? 'bg-[#0071E3] text-white'
                          : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED]'
                      }`}
                    >
                      {t(tech.label, lang)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[13px] font-semibold text-[#424245] mb-1.5">
                {t(UI.addModal.fieldCover, lang)}
              </label>
              <label className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium text-[#1D1D1F] bg-[#F5F5F7] hover:bg-[#E8E8ED] rounded-full cursor-pointer transition-colors">
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>
                  {coverDataUrl
                    ? lang === 'en'
                      ? 'Replace image'
                      : 'Substituir imagem'
                    : lang === 'en'
                      ? 'Choose image file'
                      : 'Escolher imagem'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
              {coverDataUrl && (
                <div className="mt-2 flex items-center gap-3">
                  <img
                    src={coverDataUrl}
                    alt="Selected preview"
                    className="w-20 h-14 object-cover rounded-xl border border-[#D2D2D7]"
                  />
                  <button
                    type="button"
                    onClick={() => setCoverDataUrl(undefined)}
                    className="text-[13px] text-red-600 hover:underline"
                  >
                    {t(UI.modal.delete, lang)}
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-black/[0.08] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-[#1D1D1F] bg-[#F5F5F7] hover:bg-[#E8E8ED] rounded-full"
            >
              {t(UI.modal.cancel, lang)}
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] active:scale-95 rounded-full transition-[background-color,transform] duration-150 ease-fluid"
            >
              {t(UI.addModal.save, lang)}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
