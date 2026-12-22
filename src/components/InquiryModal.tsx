import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, X } from 'lucide-react';
import type { InquiryRecord, Lang } from '../types';
import { FLAGSHIP_PROGRAMS } from '../data/programs';
import { OFFICIAL_EMAIL, tr } from '../data/translations';
import {
  buildMailtoHref,
  createInquiryRecord,
  resolveText,
  validateInquiryForm,
  type ValidationFieldError,
} from '../utils/siteLogic';

export type ModalKind = 'program' | 'network' | null;

interface InquiryModalProps {
  kind: ModalKind;
  lang: Lang;
  initialProgramId?: string;
  onClose: () => void;
  onSaveRecord: (record: InquiryRecord) => void;
}

export function InquiryModal({
  kind,
  lang,
  initialProgramId,
  onClose,
  onSaveRecord,
}: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [programId, setProgramId] = useState(initialProgramId || FLAGSHIP_PROGRAMS[0].id);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationFieldError[]>([]);
  const [submitted, setSubmitted] = useState<InquiryRecord | null>(null);

  useEffect(() => {
    if (kind) {
      setProgramId(initialProgramId || FLAGSHIP_PROGRAMS[0].id);
      setErrors([]);
      setSubmitted(null);
    }
  }, [kind, initialProgramId]);

  useEffect(() => {
    if (!kind) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [kind, onClose]);

  if (!kind) return null;

  const isProgram = kind === 'program';
  const selectedProgram = FLAGSHIP_PROGRAMS.find((p) => p.id === programId) || FLAGSHIP_PROGRAMS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fieldErrors = validateInquiryForm({
      name,
      email,
      message,
      requireMessage: false,
      requireConsent: false,
    });
    if (fieldErrors.length > 0) {
      setErrors(fieldErrors);
      return;
    }
    setErrors([]);
    const record = createInquiryRecord(isProgram ? 'program' : 'network', {
      name,
      email,
      company,
      phone,
      programId: isProgram ? programId : undefined,
      message,
    });
    onSaveRecord(record);
    setSubmitted(record);
  };

  const mailtoSubject = isProgram
    ? selectedProgram.officialMailSubject
    : 'Join the SGLC Network';
  const mailtoBody = isProgram
    ? `Dear SGLC Team,\n\nI am interested in "${selectedProgram.title.en}".\nName: ${submitted?.name || name}\nOrganization: ${submitted?.company || company || '-'}\nPhone: ${submitted?.phone || phone || '-'}\n\n${submitted?.message || message || 'Please share the program brochure and upcoming cohort details.'}\n\nBest regards,`
    : `Dear SGLC Team,\n\nI would like to join the SGLC Network.\nName: ${submitted?.name || name}\nOrganization: ${submitted?.company || company || '-'}\n\nBest regards,`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101a33]/75 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sglc-modal-title"
    >
      <div
        className="w-full max-w-[540px] max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-[#dfe6ef] p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={tr('modal.close', lang)}
          className="absolute top-5 right-5 w-9 h-9 rounded-full inline-flex items-center justify-center text-[#4a5a72] hover:bg-[#e8eef7] hover:text-[#182241] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-4 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#e8eef7] text-[#174a85] mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 id="sglc-modal-title" className="font-display text-2xl font-semibold text-[#182241]">
              {tr('modal.successTitle', lang)}
            </h2>
            <p className="text-[14.5px] leading-relaxed text-[#4a5a72] max-w-md mx-auto">
              {tr('modal.successText', lang)}
            </p>
            <div className="pt-3 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={buildMailtoHref(OFFICIAL_EMAIL, mailtoSubject, mailtoBody)}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#182241] text-white text-[13.5px] font-semibold hover:bg-[#174a85] transition-colors"
              >
                <Mail className="w-4 h-4" />
                {tr('modal.openMail', lang)}
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-[#182241] text-[#182241] text-[13.5px] font-semibold hover:bg-[#f2f5fa] transition-colors cursor-pointer"
              >
                {tr('modal.close', lang)}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <h2 id="sglc-modal-title" className="font-display text-2xl font-semibold text-[#182241] pr-8">
              {tr(isProgram ? 'modal.programTitle' : 'modal.networkTitle', lang)}
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-[#4a5a72]">
              {tr(isProgram ? 'modal.programLead' : 'modal.networkLead', lang)}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {isProgram && (
                <div>
                  <label htmlFor="modal-program" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                    {tr('modal.programSelect', lang)}
                  </label>
                  <select
                    id="modal-program"
                    value={programId}
                    onChange={(e) => setProgramId(e.target.value)}
                    className="w-full rounded-lg border border-[#c9d4e4] px-3.5 py-2.5 text-[14px] text-[#182241] bg-white focus:border-[#174a85] focus:outline-none"
                  >
                    {FLAGSHIP_PROGRAMS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {resolveText(p.title, lang)}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-name" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                    {tr('contact.name', lang)} *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-[14px] text-[#182241] focus:outline-none ${
                      errors.includes('name')
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#c9d4e4] focus:border-[#174a85]'
                    }`}
                  />
                  {errors.includes('name') && (
                    <p className="mt-1 text-[12px] text-red-700">{tr('err.name', lang)}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="modal-email" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                    {tr('contact.email', lang)} *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-[14px] text-[#182241] focus:outline-none ${
                      errors.includes('email')
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#c9d4e4] focus:border-[#174a85]'
                    }`}
                  />
                  {errors.includes('email') && (
                    <p className="mt-1 text-[12px] text-red-700">{tr('err.email', lang)}</p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-company" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                    {tr('contact.company', lang)}
                  </label>
                  <input
                    id="modal-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full rounded-lg border border-[#c9d4e4] px-3.5 py-2.5 text-[14px] text-[#182241] focus:border-[#174a85] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="modal-phone" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                    {tr('contact.phone', lang)}
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-[#c9d4e4] px-3.5 py-2.5 text-[14px] text-[#182241] focus:border-[#174a85] focus:outline-none"
                  />
                </div>
              </div>

              {isProgram && (
                <div>
                  <label htmlFor="modal-message" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                    {tr('contact.message', lang)}
                  </label>
                  <textarea
                    id="modal-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-lg border border-[#c9d4e4] px-3.5 py-2.5 text-[14px] text-[#182241] focus:border-[#174a85] focus:outline-none"
                  />
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full text-[13.5px] font-semibold text-[#4a5a72] hover:text-[#182241] cursor-pointer"
                >
                  {tr('modal.close', lang)}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#182241] text-white text-[13.5px] font-semibold hover:bg-[#174a85] transition-colors cursor-pointer"
                >
                  {tr('modal.submit', lang)}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
