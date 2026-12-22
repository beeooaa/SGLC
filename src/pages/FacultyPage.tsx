import type { Lang } from '../types';
import { FACULTY_MEMBERS } from '../data/peopleAndOrg';
import { tr } from '../data/translations';
import { resolveText } from '../utils/siteLogic';
import { Reveal } from '../components/Reveal';
import {
  CtaBand,
  DifferentiatorsSection,
  PartnersSection,
  ResilientImage,
} from '../components/SharedSections';

interface FacultyPageProps {
  lang: Lang;
  onNavigate: (hash: string) => void;
  onOpenInquiry: () => void;
}

export function FacultyPage({ lang, onNavigate, onOpenInquiry }: FacultyPageProps) {
  return (
    <div>
      {/* Hero Banner strictly matched to live sglc.sg/our-faculty-and-practitioners (504px desktop) */}
      <section className="sglc-hero-bg text-white min-h-[400px] lg:min-h-[504px] flex items-center">
        <div className="max-w-[1360px] w-full mx-auto px-5 sm:px-8 py-20">
          <Reveal variant="slide" immediate delayMs={40}>
            <h1 className="font-display font-medium tracking-[-0.02em] leading-[1.06] text-[clamp(2.35rem,4.7vw,4.24rem)] max-w-[860px] text-white">
              {tr('aboutHero.title', lang)}
            </h1>
          </Reveal>
          <Reveal variant="fade" immediate delayMs={150}>
            <p className="mt-4 text-[14px] sm:text-[16px] font-normal tracking-[0.06em] uppercase text-white/92">
              {tr('aboutHero.kicker', lang)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Editorial Faculty Listing matched to live sglc.sg spacing, portraits, dividers & Manrope type */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
          <Reveal variant="slide" className="text-center max-w-5xl mx-auto mb-16 sm:mb-20">
            <h2 className="font-display text-4xl sm:text-[52px] lg:text-[56px] font-normal tracking-[-0.025em] leading-[1.1] text-[#182241]">
              {tr('faculty.title', lang)}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4a5a72] max-w-xl mx-auto text-balance">
              {tr('faculty.lead', lang)}
            </p>
          </Reveal>

          <div>
            {FACULTY_MEMBERS.map((member, idx) => (
              <div
                key={member.id}
                className={
                  idx > 0
                    ? 'border-t border-[#182241] pt-14 sm:pt-18 pb-14 sm:pb-18'
                    : 'pb-14 sm:pb-18'
                }
              >
                <Reveal variant="slide">
                  <article className="grid md:grid-cols-[240px_1fr] lg:grid-cols-[273px_1fr] gap-8 md:gap-12 lg:gap-20 items-start">
                    <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-[240px] md:h-[240px] lg:w-[273px] lg:h-[273px] rounded-full overflow-hidden shrink-0 bg-[#f2f4f8] md:mt-10 mx-auto md:mx-0">
                      <ResilientImage
                        src={member.image}
                        alt={member.name}
                        fallbackTitle={member.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="min-w-0 max-w-[780px]">
                      <p className="text-[15px] font-normal leading-snug text-[#182241]">
                        {resolveText(member.honorific, lang)}
                      </p>
                      <h3 className="font-display text-[17px] sm:text-[18px] font-semibold leading-snug text-[#182241] mt-0.5">
                        {member.name}
                      </h3>
                      <p className="text-[15.5px] italic font-normal text-[#182241] mt-0.5">
                        {resolveText(member.title, lang)}
                      </p>

                      <p className="mt-5 text-[15px] font-normal leading-[1.6] text-[#182241]">
                        {resolveText(member.position, lang)}
                      </p>

                      <p className="mt-1 text-[15px] leading-[1.6] text-[#2a3850]">
                        {resolveText(member.expertise, lang)}
                      </p>

                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block mt-1.5 text-[15px] font-normal text-[#182241] hover:text-[#174a85] underline underline-offset-4 transition-colors duration-100"
                        >
                          {tr('faculty.linkedin', lang)}
                        </a>
                      )}

                      <div className="mt-5 space-y-4 text-[15px] leading-[1.7] text-[#223048]">
                        {(member.bio[lang] || member.bio.en).map((para, pIdx) => (
                          <p key={pIdx}>{para}</p>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DifferentiatorsSection lang={lang} />
      <PartnersSection lang={lang} academicHeading />
      <CtaBand lang={lang} onOpenInquiry={onOpenInquiry} onNavigate={onNavigate} />
    </div>
  );
}
