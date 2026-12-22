import { useMemo, useState } from 'react';
import { ArrowRight, Mail, Search } from 'lucide-react';
import type { Lang, ProgramCategory } from '../types';
import { CORE_LEARNER_GROUPS, FLAGSHIP_PROGRAMS } from '../data/programs';
import { OFFICIAL_EMAIL, OFFICIAL_LINKEDIN, tr } from '../data/translations';
import { buildMailtoHref, filterPrograms, resolveText } from '../utils/siteLogic';
import { Reveal } from '../components/Reveal';
import { ResilientImage } from '../components/SharedSections';

interface ProgramsPageProps {
  lang: Lang;
  onOpenInquiry: (programId?: string) => void;
  onOpenNetwork: () => void;
}

const FILTER_TABS: { id: ProgramCategory; key: string }[] = [
  { id: 'all', key: 'programs.filterAll' },
  { id: 'public', key: 'programs.filterPublic' },
  { id: 'ai-ceo', key: 'programs.filterAiCeo' },
  { id: 'masterclass', key: 'programs.filterMasterclass' },
];

export function ProgramsPage({ lang, onOpenInquiry, onOpenNetwork }: ProgramsPageProps) {
  const [category, setCategory] = useState<ProgramCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => filterPrograms(FLAGSHIP_PROGRAMS, category, query),
    [category, query],
  );

  const marqueePhrase = tr('programs.marquee', lang);

  return (
    <div>
      {/* Executive Banner matching official sglc.sg/programs */}
      <section className="sglc-programs-hero-bg text-white min-h-[420px] lg:min-h-[480px] flex items-end">
        <div className="max-w-[1320px] w-full mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <Reveal variant="fade" immediate delayMs={40}>
            <p className="text-[12.5px] font-medium tracking-[0.16em] uppercase text-white/80 mb-3">
              {tr('programs.eyebrow', lang)}
            </p>
          </Reveal>
          <Reveal variant="slide" immediate delayMs={100}>
            <h1 className="font-display font-medium tracking-[-0.02em] leading-[1.06] text-[clamp(2.4rem,4.8vw,4.15rem)]">
              {tr('programs.heroTitle', lang)}
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Subtle Navy Marquee Strip matched to sglc.sg/programs */}
      <div className="bg-[#182241] border-y border-white/10 py-3.5 overflow-hidden" aria-hidden="true">
        <div className="sglc-marquee-track text-white/80 font-display text-[13px] sm:text-[14px] tracking-[0.16em] uppercase">
          {Array.from({ length: 8 }).map((_, idx) => (
            <span key={idx} className="inline-flex items-center whitespace-nowrap">
              <span className="mx-6">{marqueePhrase}</span>
              <span className="text-white/40">*</span>
            </span>
          ))}
        </div>
      </div>

      {/* 8 Official Flagship Programs */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="font-display text-3xl sm:text-[44px] font-semibold tracking-tight text-[#182241]">
              {tr('programs.title', lang)}
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#4a5a72]">
              {tr('programs.lead', lang)}
            </p>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#dfe6ef]">
            <div className="flex flex-wrap items-center gap-1.5 bg-[#f2f5fa] p-1 rounded-lg" role="tablist" aria-label="Program categories">
              {FILTER_TABS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(tab.id)}
                    className={`px-4 py-2 text-[13px] font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-100 ${
                      active
                        ? 'bg-white text-[#182241] shadow-xs'
                        : 'text-[#4a5a72] hover:text-[#182241]'
                    }`}
                  >
                    {tr(tab.key, lang)}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#4a5a72] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tr('programs.searchPlaceholder', lang)}
                aria-label={tr('programs.searchPlaceholder', lang)}
                className="w-full rounded-lg border border-[#c9d4e4] pl-10 pr-4 py-2 text-[14px] text-[#182241] bg-white focus:border-[#174a85] focus:outline-none"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 text-center border border-[#dfe6ef] rounded-xl bg-[#f8fafd]">
              <p className="text-[15px] text-[#4a5a72] mb-4">{tr('programs.empty', lang)}</p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setQuery('');
                }}
                className="px-5 py-2.5 rounded-full border border-[#182241] text-[13.5px] font-semibold text-[#182241] hover:bg-[#182241] hover:text-white transition-colors cursor-pointer"
              >
                {tr('programs.resetFilter', lang)}
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {filtered.map((program) => (
                <article
                  key={program.id}
                  className="flex flex-col border border-[#dfe6ef] rounded-xl p-7 sm:p-8 bg-white hover:border-[#174a85]/45 transition-colors"
                >
                  <p className="font-display text-[13px] font-medium text-[#174a85] tabular-nums mb-3">
                    {program.code}.
                    <span aria-hidden="true" className="mx-2 text-[#9aa8be]">·</span>
                    <span className="text-[#4a5a72]">{resolveText(program.location, lang)}</span>
                  </p>
                  <h3 className="font-display text-xl sm:text-[22px] font-semibold leading-snug text-[#182241]">
                    {resolveText(program.title, lang)}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.72] text-[#4a5a72]">
                    {resolveText(program.summary, lang)}
                  </p>

                  <ul className="mt-5 space-y-1.5 text-[13.5px] text-[#2a3850]">
                    {(program.highlights[lang] || program.highlights.en).map((h, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#174a85] font-semibold leading-5" aria-hidden="true">–</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-[#e8eef7] text-[12.5px] text-[#4a5a72] space-y-1">
                    <p>
                      <span className="font-semibold text-[#182241]">{tr('programs.audienceLabel', lang)}:</span>{' '}
                      {resolveText(program.audience, lang)}
                    </p>
                    <p>
                      <span className="font-semibold text-[#182241]">{tr('programs.durationLabel', lang)}:</span>{' '}
                      {resolveText(program.duration, lang)}
                      <span aria-hidden="true" className="mx-2">·</span>
                      <span className="font-semibold text-[#182241]">{tr('programs.formatLabel', lang)}:</span>{' '}
                      {resolveText(program.format, lang)}
                    </p>
                  </div>

                  <div className="mt-6 pt-2 flex flex-wrap items-center gap-3 mt-auto">
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(program.id)}
                      className="sglc-btn-official-navy inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>{tr('programs.requestDetails', lang)}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <a
                      href={buildMailtoHref(
                        OFFICIAL_EMAIL,
                        program.officialMailSubject,
                        `Dear SGLC Team,\n\nI am interested in learning more about "${program.title.en}". Please share the brochure and upcoming cohort dates.\n\nBest regards,`,
                      )}
                      aria-label={`Email inquiry for ${program.title.en}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-[#4a5a72] hover:text-[#182241] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Who Should Attend — Core Learner Groups */}
      <section className="bg-[#f5f7fb] py-20 sm:py-24 border-t border-[#dfe6ef]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          <div className="overflow-hidden rounded-xl min-h-[300px] bg-[#182241]">
            <ResilientImage
              src="/assets/sglc/programs_learners.jpg"
              alt="Future-Ready Asian Global Leaders"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#182241]">
              {tr('programs.whoTitle', lang)}
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.78] text-[#4a5a72]">
              {tr('programs.whoLead', lang)}
            </p>

            <h3 className="mt-8 font-display text-[15px] font-semibold tracking-wide uppercase text-[#174a85]">
              {tr('programs.coreGroups', lang)}
            </h3>

            <ul className="mt-4 divide-y divide-[#dfe6ef] border-t border-b border-[#dfe6ef]">
              {CORE_LEARNER_GROUPS.map((group, idx) => (
                <li key={idx} className="py-4">
                  <p className="font-display text-[16px] font-semibold text-[#182241]">
                    {resolveText(group.title, lang)}
                  </p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#4a5a72]">
                    {resolveText(group.desc, lang)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Become a global-ready leader band */}
      <section className="bg-[#182241] text-white py-20 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
            <img
              src="/assets/sglc/sglc_flower.png"
              alt=""
              aria-hidden="true"
              className="w-16 h-16 sm:w-20 sm:h-20 object-contain opacity-95 shrink-0"
            />
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                {tr('programs.becomeTitle', lang)}
              </h2>
              <p className="mt-2.5 text-[16px] text-white/80">
                {tr('programs.becomeSub', lang)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onOpenInquiry()}
              className="sglc-btn-official-solid px-7 py-3.5 text-[14.5px] font-normal cursor-pointer whitespace-nowrap"
            >
              {tr('programs.requestDetails', lang)}
            </button>
            <button
              type="button"
              onClick={onOpenNetwork}
              className="sglc-btn-official-outline px-7 py-3.5 text-[14.5px] font-normal cursor-pointer whitespace-nowrap"
            >
              {tr('programs.joinNetwork', lang)}
            </button>
          </div>
        </div>
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 mt-6 text-center md:text-right">
          <a
            href={OFFICIAL_LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] text-white/70 hover:text-white underline underline-offset-4"
          >
            LinkedIn · Stamford Global Leadership Center
          </a>
        </div>
      </section>
    </div>
  );
}
