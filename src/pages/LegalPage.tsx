import type { Lang } from '../types';
import { LEGAL_CONTENT } from '../data/faqsAndLegal';
import { tr } from '../data/translations';
import { resolveText } from '../utils/siteLogic';

interface LegalPageProps {
  tab: 'terms' | 'privacy';
  lang: Lang;
  onNavigate: (hash: string) => void;
}

export function LegalPage({ tab, lang, onNavigate }: LegalPageProps) {
  const isPrivacy = tab === 'privacy';
  const title = isPrivacy ? LEGAL_CONTENT.privacyTitle : LEGAL_CONTENT.termsTitle;
  const updated = isPrivacy ? LEGAL_CONTENT.privacyUpdated : LEGAL_CONTENT.termsUpdated;
  const sections = isPrivacy ? LEGAL_CONTENT.privacySections : LEGAL_CONTENT.termsSections;

  return (
    <div>
      <section className="sglc-hero-bg text-white min-h-[280px] flex items-center">
        <div className="max-w-[1040px] w-full mx-auto px-5 sm:px-8 py-14">
          <p className="text-[12.5px] font-medium tracking-[0.16em] uppercase text-white/78 mb-3">
            {tr('legal.eyebrow', lang)}
          </p>
          <h1 className="font-display font-semibold tracking-[-0.02em] text-[clamp(2rem,4vw,3.25rem)]">
            {resolveText(title, lang)}
          </h1>
          <p className="mt-2.5 text-[14px] text-white/75">{resolveText(updated, lang)}</p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8">
          <div className="inline-flex items-center gap-1.5 bg-[#f2f5fa] p-1 rounded-lg mb-12" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={!isPrivacy}
              onClick={() => onNavigate('#/legal/terms')}
              className={`px-4 py-2 text-[13px] font-medium rounded-md transition-colors cursor-pointer ${
                !isPrivacy ? 'bg-white text-[#182241] shadow-xs' : 'text-[#4a5a72] hover:text-[#182241]'
              }`}
            >
              {tr('legal.termsTab', lang)}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isPrivacy}
              onClick={() => onNavigate('#/legal/privacy')}
              className={`px-4 py-2 text-[13px] font-medium rounded-md transition-colors cursor-pointer ${
                isPrivacy ? 'bg-white text-[#182241] shadow-xs' : 'text-[#4a5a72] hover:text-[#182241]'
              }`}
            >
              {tr('legal.privacyTab', lang)}
            </button>
          </div>

          <div className="space-y-10">
            {sections.map((section, idx) => (
              <div key={idx} className="border-b border-[#dfe6ef] pb-8 last:border-b-0">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#182241] mb-3">
                  {resolveText(section.heading, lang)}
                </h2>
                <p className="text-[15.5px] leading-[1.82] text-[#4a5a72]">
                  {resolveText(section.body, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
