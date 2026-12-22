import { useState } from 'react';
import { CheckCircle2, ChevronDown, Globe, Mail, MapPin } from 'lucide-react';
import type { InquiryRecord, Lang } from '../types';
import { FAQ_ITEMS } from '../data/faqsAndLegal';
import { OFFICIAL_EMAIL, OFFICIAL_LINKEDIN, tr } from '../data/translations';
import {
  buildMailtoHref,
  createInquiryRecord,
  resolveText,
  validateInquiryForm,
  type ValidationFieldError,
} from '../utils/siteLogic';

interface ContactPageProps {
  lang: Lang;
  onSaveRecord: (record: InquiryRecord) => void;
  onOpenNetwork: () => void;
}

export function ContactPage({ lang, onSaveRecord, onOpenNetwork }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<ValidationFieldError[]>([]);
  const [submitted, setSubmitted] = useState<InquiryRecord | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateInquiryForm({
      name,
      email,
      message,
      consent,
      requireMessage: true,
      requireConsent: true,
    });
    if (nextErrors.length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors([]);
    const record = createInquiryRecord('contact', {
      name,
      email,
      company,
      phone,
      message,
    });
    onSaveRecord(record);
    setSubmitted(record);
    setName('');
    setEmail('');
    setCompany('');
    setPhone('');
    setMessage('');
    setConsent(false);
  };

  return (
    <div>
      <section className="sglc-hero-bg text-white min-h-[340px] flex items-center">
        <div className="max-w-[1320px] w-full mx-auto px-5 sm:px-8 py-16">
          <p className="text-[12.5px] font-medium tracking-[0.16em] uppercase text-white/78 mb-3">
            {tr('contact.eyebrow', lang)}
          </p>
          <h1 className="font-display font-semibold tracking-[-0.025em] leading-[1.08] text-[clamp(2.25rem,4.4vw,3.75rem)]">
            {tr('contact.title', lang)}
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-white/85 max-w-2xl">
            {tr('contact.lead', lang)}
          </p>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid lg:grid-cols-[1fr_1.35fr] gap-12 lg:gap-16 items-start">
          {/* Official contact details */}
          <div className="space-y-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#182241]">
              {tr('contact.infoTitle', lang)}
            </h2>

            <div className="divide-y divide-[#dfe6ef] border-t border-b border-[#dfe6ef]">
              <div className="py-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#174a85] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13px] font-semibold text-[#182241]">{tr('contact.hubsLabel', lang)}</p>
                  <p className="text-[15px] text-[#4a5a72] mt-1">{tr('contact.hubsValue', lang)}</p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#174a85] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13px] font-semibold text-[#182241]">{tr('contact.emailLabel', lang)}</p>
                  <a
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="text-[15px] text-[#174a85] hover:underline mt-1 inline-block"
                  >
                    {OFFICIAL_EMAIL}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Globe className="w-5 h-5 text-[#174a85] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13px] font-semibold text-[#182241]">{tr('contact.linkedinLabel', lang)}</p>
                  <a
                    href={OFFICIAL_LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] text-[#174a85] hover:underline mt-1 inline-block"
                  >
                    Stamford Global Leadership Center
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenNetwork}
                className="px-6 py-3 rounded-full border border-[#182241] text-[#182241] text-[14px] font-semibold hover:bg-[#182241] hover:text-white transition-colors cursor-pointer"
              >
                {tr('programs.joinNetwork', lang)}
              </button>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="border border-[#dfe6ef] rounded-2xl p-7 sm:p-10 bg-white">
            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#e8eef7] text-[#174a85] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#182241]">
                  {tr('modal.successTitle', lang)}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#4a5a72] max-w-md mx-auto">
                  {tr('modal.successText', lang)}
                </p>
                <div className="pt-3 flex flex-wrap gap-3 justify-center">
                  <a
                    href={buildMailtoHref(
                      OFFICIAL_EMAIL,
                      `Website Inquiry from ${submitted.name}`,
                      `${submitted.message}\n\nName: ${submitted.name}\nEmail: ${submitted.email}\nOrganization: ${submitted.company || '-'}\nPhone: ${submitted.phone || '-'}`,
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
              <>
                <h2 className="font-display text-2xl font-semibold text-[#182241]">
                  {tr('contact.formTitle', lang)}
                </h2>
                <p className="mt-1.5 text-[14px] text-[#4a5a72]">
                  {tr('contact.formLead', lang)}
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                        {tr('contact.name', lang)} *
                      </label>
                      <input
                        id="contact-name"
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
                      <label htmlFor="contact-email" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                        {tr('contact.email', lang)} *
                      </label>
                      <input
                        id="contact-email"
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
                      <label htmlFor="contact-company" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                        {tr('contact.company', lang)}
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full rounded-lg border border-[#c9d4e4] px-3.5 py-2.5 text-[14.5px] text-[#182241] focus:border-[#174a85] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                        {tr('contact.phone', lang)}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-lg border border-[#c9d4e4] px-3.5 py-2.5 text-[14.5px] text-[#182241] focus:border-[#174a85] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                      {tr('contact.message', lang)} *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-[14.5px] text-[#182241] focus:outline-none ${
                        errors.includes('message')
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#c9d4e4] focus:border-[#174a85]'
                      }`}
                    />
                    {errors.includes('message') && (
                      <p className="mt-1 text-[12px] text-red-700">{tr('err.message', lang)}</p>
                    )}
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

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      type="submit"
                      className="px-7 py-3 rounded-full bg-[#182241] text-white text-[14px] font-semibold hover:bg-[#174a85] transition-colors cursor-pointer"
                    >
                      {tr('contact.send', lang)}
                    </button>
                    <a
                      href={`mailto:${OFFICIAL_EMAIL}`}
                      className="text-[13.5px] font-medium text-[#4a5a72] hover:text-[#182241] underline underline-offset-4"
                    >
                      {tr('contact.directMail', lang)}
                    </a>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FAQs Accordion */}
      <section className="bg-[#f5f7fb] py-20 sm:py-24 border-t border-[#dfe6ef]">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#182241]">
              {tr('contact.faqTitle', lang)}
            </h2>
            <p className="mt-3 text-[15px] text-[#4a5a72]">
              {tr('contact.faqLead', lang)}
            </p>
          </div>

          <div className="divide-y divide-[#d4dde9] border-t border-b border-[#d4dde9]">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full flex items-center justify-between gap-4 text-left font-display text-[17px] font-semibold text-[#182241] hover:text-[#174a85] transition-colors cursor-pointer"
                  >
                    <span>{resolveText(faq.question, lang)}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#4a5a72] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-[15px] leading-[1.78] text-[#4a5a72] pr-8">
                      {resolveText(faq.answer, lang)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
