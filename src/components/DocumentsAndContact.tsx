import { useState, type FormEvent } from 'react';
import { Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
import type { IndustryId, InquiryRecord, Language } from '../types';
import { ASSET_LOGO, INDUSTRIES, MOZAMBIQUE_PROVINCES, OFFICE_PROFILE } from '../data/sgecData';
import { UI, t } from '../i18n';
import { OfficeLocationMap } from './OfficeLocationMap';
import { ResilientImage } from './ResilientImage';

interface ContactProps {
  lang: Language;
  inquiries: InquiryRecord[];
  onSubmitInquiry: (record: InquiryRecord) => void;
}

export function ContactSection({ lang, inquiries, onSubmitInquiry }: ContactProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [industry, setIndustry] = useState<IndustryId>('water-sanitation');
  const [province, setProvince] = useState('Maputo');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [latestInquiry, setLatestInquiry] = useState<InquiryRecord | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const clearErrorOnChange = () => {
    if (error) setError('');
  };

  const handleCopyRef = async (refCode: string) => {
    try {
      await navigator.clipboard.writeText(refCode);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !organization.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setError(t(UI.contact.errFields, lang));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t(UI.contact.errEmail, lang));
      return;
    }
    if (!/^[+\d\s().-]{7,}$/.test(phone.trim())) {
      setError(t(UI.contact.errPhone, lang));
      return;
    }

    const reference = `SGEC-INQ-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const record: InquiryRecord = {
      id: `inq-${Date.now()}`,
      reference,
      name: name.trim(),
      organization: organization.trim(),
      email: email.trim(),
      phone: phone.trim(),
      industry,
      province,
      message: message.trim(),
      submittedAt: new Date().toISOString().slice(0, 10),
    };
    onSubmitInquiry(record);
    setLatestInquiry(record);
    setCopiedRef(false);
    setError('');
    setName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <section id="contact" data-nav-surface="light" className="py-20 lg:py-28 bg-white text-[#111318]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-5">
              <ResilientImage
                src={ASSET_LOGO}
                alt="SGEC — Sociedade de Gestão de Empreendimento e Consultoria, Lda"
                className="w-16 sm:w-[72px] h-auto object-contain shrink-0"
              />
              <div>
                <p className="font-display text-base font-bold text-[#111318]">SGEC, Lda</p>
                <p className="text-[13px] text-[#4B5563]">
                  Alvará 154/OP1/030Z/2024 · Cat. I, III, V, VI
                </p>
              </div>
            </div>
            <h2 className="font-display text-3xl sm:text-[42px] font-bold leading-[1.12] tracking-[-0.015em] text-[#111318]">
              {t(UI.contact.heading, lang)}
            </h2>
            <p className="mt-4 text-lg text-[#374151] leading-[1.6]">
              {t(UI.contact.subtitle, lang)}
            </p>

            {/* Official office card + interactive Google Map */}
            <div className="mt-7 bg-white border border-slate-200 rounded-[24px] shadow-[0_6px_24px_rgba(15,23,42,0.05)] overflow-hidden">
              <OfficeLocationMap lang={lang} />

              <div className="p-5 flex flex-col gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.06em] text-[#0071E3]">
                    {t(UI.office.heading, lang)}
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-[#111318] flex items-start gap-2 leading-snug">
                    <MapPin className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{OFFICE_PROFILE.streetAddress}</span>
                  </p>
                  <p className="mt-0.5 text-[13px] font-medium text-[#374151] pl-6">
                    {t(OFFICE_PROFILE.city, lang)}
                  </p>

                  <div className="mt-3 space-y-2 text-[13px]">
                    <a
                      href={`mailto:${OFFICE_PROFILE.email}`}
                      className="flex items-center gap-2 text-[#111318] hover:text-[#0071E3] font-medium transition-colors break-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#0071E3] shrink-0" aria-hidden="true" />
                      <span>{OFFICE_PROFILE.email}</span>
                    </a>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                      {OFFICE_PROFILE.phones.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          className="inline-flex items-center gap-2 text-[#111318] hover:text-[#0071E3] font-medium tabular-nums transition-colors whitespace-nowrap"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#0071E3] shrink-0" aria-hidden="true" />
                          <span>{item.label}</span>
                        </a>
                      ))}
                    </div>
                    <p className="text-xs text-[#4B5563] flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="tabular-nums">{t(OFFICE_PROFILE.hours, lang)}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <dl className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
              <div className="py-3.5 flex items-start justify-between gap-4">
                <dt className="text-sm text-[#4B5563]">
                  {lang === 'en' ? 'Contractor' : 'Empreiteiro'}
                </dt>
                <dd className="text-sm font-bold text-[#111318] text-right">SGEC, Lda</dd>
              </div>
              <div className="py-3.5 flex items-start justify-between gap-4">
                <dt className="text-sm text-[#4B5563]">{t(UI.modal.license, lang)}</dt>
                <dd className="text-sm tabular-nums font-bold text-[#111318] text-right">
                  154/OP1/030Z/2024
                </dd>
              </div>
              <div className="py-3.5 flex items-start justify-between gap-4">
                <dt className="text-sm text-[#4B5563]">
                  {lang === 'en' ? 'Classification' : 'Classificação'}
                </dt>
                <dd className="text-sm font-bold text-[#111318] text-right">
                  {lang === 'en' ? '7th Class · Cat. I, III, V & VI' : '7ª Classe · Cat. I, III, V e VI'}
                </dd>
              </div>
              <div className="py-3.5 flex items-start justify-between gap-4">
                <dt className="text-sm text-[#4B5563]">
                  {lang === 'en' ? 'Coverage' : 'Cobertura'}
                </dt>
                <dd className="text-sm font-bold text-[#111318] text-right">
                  {lang === 'en' ? 'Nationwide, Mozambique' : 'Todo o país, Moçambique'}
                </dd>
              </div>
            </dl>


            {inquiries.length > 0 && (
              <div className="mt-8">
                <h3 className="text-[13px] font-semibold text-[#4B5563]">
                  {t(UI.contact.recentHeading, lang)}
                </h3>
                <ul className="mt-3 divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                  {inquiries.slice(0, 3).map((inq) => (
                    <li key={inq.id} className="py-3 flex items-center justify-between gap-3">
                      <span className="tabular-nums font-bold text-[#111318]">
                        {inq.reference}
                      </span>
                      <span className="text-[#374151] truncate">{inq.organization}</span>
                      <span className="tabular-nums text-[#4B5563] shrink-0">
                        {inq.submittedAt}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            {latestInquiry ? (
              <div className="p-8 bg-white border border-slate-200 shadow-[0_8px_30px_rgba(15,23,42,0.06)] rounded-[26px] animate-surface-enter">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0071E3] text-white">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#111318]">
                  {t(UI.contact.successTitle, lang)}
                </h3>
                <p className="mt-2.5 text-base text-[#374151] leading-[1.6]">
                  {t(UI.contact.successBody, lang)}{' '}
                  <strong className="tabular-nums text-[#111318]">{latestInquiry.reference}</strong>.
                </p>
                <p className="mt-2 text-sm text-[#4B5563]">{t(UI.contact.successNote, lang)}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${OFFICE_PROFILE.email}?subject=${encodeURIComponent(
                      `Proposal Inquiry ${latestInquiry.reference} — ${latestInquiry.organization}`
                    )}&body=${encodeURIComponent(
                      `Reference: ${latestInquiry.reference}\nName: ${latestInquiry.name}\nOrganization: ${latestInquiry.organization}\nEmail: ${latestInquiry.email}\nPhone: ${latestInquiry.phone}\nProvince: ${latestInquiry.province}\n\nScope:\n${latestInquiry.message}`
                    )}`}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-white bg-[#0071E3] hover:bg-[#0A84FF] active:scale-95 rounded-full transition-[background-color,transform] duration-150 ease-fluid"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{t(UI.office.emailBrief, lang)}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyRef(latestInquiry.reference)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-[#111318] bg-[#EEF1F6] hover:bg-[#DFE4EC] active:scale-95 rounded-full transition-[background-color,transform] duration-150 ease-fluid"
                  >
                    {copiedRef ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Reference copied' : 'Referência copiada'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Copy reference' : 'Copiar referência'}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLatestInquiry(null)}
                    className="px-5 py-2.5 text-sm font-medium text-[#4B5563] hover:text-[#111318] rounded-full transition-colors"
                  >
                    {t(UI.contact.newInquiry, lang)}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 sm:p-8 bg-white border border-slate-200 shadow-[0_8px_30px_rgba(15,23,42,0.06)] rounded-[26px] space-y-5"
              >
                {error && (
                  <div
                    role="alert"
                    className="px-4 py-3 text-sm font-medium text-red-800 bg-red-50 border border-red-200 rounded-2xl"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inq-name" className="block text-[13px] font-semibold text-[#374151] mb-1.5">
                      {t(UI.contact.name, lang)} *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        clearErrorOnChange();
                      }}
                      className="w-full h-11 px-3.5 text-[15px] bg-[#EEF1F6] focus:bg-white text-[#111318] border border-slate-300/80 focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl transition-[background-color,border-color,box-shadow] duration-150"
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-org" className="block text-[13px] font-semibold text-[#374151] mb-1.5">
                      {t(UI.contact.organization, lang)} *
                    </label>
                    <input
                      id="inq-org"
                      type="text"
                      required
                      value={organization}
                      onChange={(e) => {
                        setOrganization(e.target.value);
                        clearErrorOnChange();
                      }}
                      className="w-full h-11 px-3.5 text-[15px] bg-[#EEF1F6] focus:bg-white text-[#111318] border border-slate-300/80 focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl transition-[background-color,border-color,box-shadow] duration-150"
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-email" className="block text-[13px] font-semibold text-[#374151] mb-1.5">
                      {t(UI.contact.email, lang)} *
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearErrorOnChange();
                      }}
                      className="w-full h-11 px-3.5 text-[15px] bg-[#EEF1F6] focus:bg-white text-[#111318] border border-slate-300/80 focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl transition-[background-color,border-color,box-shadow] duration-150"
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-phone" className="block text-[13px] font-semibold text-[#374151] mb-1.5">
                      {t(UI.contact.phone, lang)} *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        clearErrorOnChange();
                      }}
                      placeholder="+258 84 000 0000"
                      className="w-full h-11 px-3.5 text-[15px] bg-[#EEF1F6] focus:bg-white text-[#111318] placeholder:text-[#6B7280] border border-slate-300/80 focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl transition-[background-color,border-color,box-shadow] duration-150"
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-industry" className="block text-[13px] font-semibold text-[#374151] mb-1.5">
                      {t(UI.contact.industry, lang)}
                    </label>
                    <select
                      id="inq-industry"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value as IndustryId)}
                      className="w-full h-11 px-3.5 text-[15px] bg-[#EEF1F6] focus:bg-white text-[#111318] border border-slate-300/80 focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl transition-[background-color,border-color,box-shadow] duration-150"
                    >
                      {INDUSTRIES.map((ind) => (
                        <option key={ind.id} value={ind.id}>
                          {t(ind.label, lang)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="inq-province" className="block text-[13px] font-semibold text-[#374151] mb-1.5">
                      {t(UI.contact.province, lang)}
                    </label>
                    <select
                      id="inq-province"
                      value={province}
                      onChange={(e) => setProvince(e.target.value)}
                      className="w-full h-11 px-3.5 text-[15px] bg-[#EEF1F6] focus:bg-white text-[#111318] border border-slate-300/80 focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-xl transition-[background-color,border-color,box-shadow] duration-150"
                    >
                      {MOZAMBIQUE_PROVINCES.map((prov) => (
                        <option key={prov} value={prov}>
                          {prov}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="inq-message" className="block text-[13px] font-semibold text-[#374151] mb-1.5">
                    {t(UI.contact.message, lang)} *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      clearErrorOnChange();
                    }}
                    className="w-full p-3.5 text-[15px] leading-[1.55] bg-[#EEF1F6] focus:bg-white text-[#111318] border border-slate-300/80 focus:border-[#0071E3] focus:ring-4 focus:ring-[#0071E3]/15 focus:outline-none rounded-2xl transition-[background-color,border-color,box-shadow] duration-150"
                  />
                </div>

                <p className="text-[13px] text-[#4B5563] leading-[1.5]">
                  {t(UI.contact.formHint, lang)}
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-[#0071E3] hover:bg-[#0A84FF] active:scale-[0.97] rounded-full transition-[background-color,transform] duration-150 ease-fluid"
                >
                  {t(UI.contact.submit, lang)}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
