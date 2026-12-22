import { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import type { InquiryRecord, Lang } from '../types';
import { OFFICIAL_EMAIL, tr } from '../data/translations';
import {
  buildMailtoHref,
  createInquiryRecord,
  validateInquiryForm,
  type ValidationFieldError,
} from '../utils/siteLogic';

interface JoinPageProps {
  lang: Lang;
  notificationEmail: string;
  onSaveRecord: (record: InquiryRecord) => void;
}

export function JoinPage({ lang, notificationEmail, onSaveRecord }: JoinPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<ValidationFieldError[]>([]);
  const [submitted, setSubmitted] = useState<InquiryRecord | null>(null);

  const contactEmail = notificationEmail || OFFICIAL_EMAIL;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateInquiryForm({
      name,
      email,
      consent,
      requireConsent: true,
    });
    if (nextErrors.length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors([]);
    const record = createInquiryRecord('network', {
      name,
      email,
      company,
      phone,
      message: 'Joined the SGLC Network',
    });
    onSaveRecord(record);
    setSubmitted(record);
    setName('');
    setEmail('');
    setCompany('');
    setPhone('');
    setConsent(false);
  };

  return (
    <div>
      <section className="sglc-hero-bg text-white min-h-[340px] flex items-center">
        <div className="max-w-[1360px] w-full mx-auto px-5 sm:px-8 py-16">
          <p className="text-[12.5px] font-medium tracking-[0.16em] uppercase text-white/78 mb-3">
            {tr('join.eyebrow', lang)}
          </p>
          <h1 className="font-display font-semibold tracking-[-0.025em] leading-[1.08] text-[clamp(2.25rem,4.4vw,3.75rem)]">
            {tr('join.title', lang)}
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-white/85 max-w-2xl">
            {tr('join.lead', lang)}
          </p>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-[740px] mx-auto px-5 sm:px-8">
          <div className="border border-[#dfe6ef] rounded-2xl p-7 sm:p-10 bg-white">
            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#e8eef7] text-[#174a85] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#182241]">
                  {tr('modal.successTitle', lang)}
                </h2>
                <p className="text-[15px] leading-relaxed text-[#4a5a72] max-w-md mx-auto">
                  {tr('modal.successText', lang)}
                </p>
                <div className="pt-3 flex flex-wrap gap-3 justify-center">
                  <a
                    href={buildMailtoHref(
                      contactEmail,
                      `SGLC Network Request from ${submitted.name}`,
                      `Name: ${submitted.name}\nEmail: ${submitted.email}\nOrganization: ${submitted.company || '-'}\nPhone: ${submitted.phone || '-'}`,
                    )}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#182241] text-white text-[13.5px] font-semibold hover:bg-[#174a85] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    {tr('modal.openMail', lang)}
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="px-6 py-2.5 rounded-full border border-[#182241] text-[#182241] text-[13.5px] font-semibold hover:bg-[#f2f5fa] transition-colors cursor-pointer"
                  >
                    {tr('contact.sendAnother', lang)}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="join-name" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                      {tr('contact.name', lang)} *
                    </label>
                    <input
                      id="join-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-[14.5px] text-[#182241] focus:outline-none ${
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
                    <label htmlFor="join-email" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                      {tr('contact.email', lang)} *
                    </label>
                    <input
                      id="join-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-[14.5px] text-[#182241] focus:outline-none ${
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
                    <label htmlFor="join-company" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                      {tr('contact.company', lang)}
                    </label>
                    <input
                      id="join-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full rounded-lg border border-[#c9d4e4] px-3.5 py-2.5 text-[14.5px] text-[#182241] focus:border-[#174a85] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="join-phone" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                      {tr('contact.phone', lang)}
                    </label>
                    <input
                      id="join-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-lg border border-[#c9d4e4] px-3.5 py-2.5 text-[14.5px] text-[#182241] focus:border-[#174a85] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-start gap-2.5 text-[13.5px] text-[#4a5a72] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 rounded border-[#c9d4e4]"
                    />
                    <span>{tr('contact.consent', lang)}</span>
                  </label>
                  {errors.includes('consent') && (
                    <p className="mt-1 text-[12px] text-red-700">{tr('err.consent', lang)}</p>
                  )}
                </div>

                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    className="sglc-btn-official-navy px-7 py-3 text-[14.5px] font-normal cursor-pointer"
                  >
                    {tr('modal.submit', lang)}
                  </button>
                  <p className="text-[12.5px] text-[#4a5a72]">{tr('join.note', lang)}</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
