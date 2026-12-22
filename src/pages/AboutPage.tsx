import type { Lang } from '../types';
import { BOARD_MEMBERS } from '../data/peopleAndOrg';
import { tr } from '../data/translations';
import { resolveText } from '../utils/siteLogic';
import { Reveal } from '../components/Reveal';
import {
  CtaBand,
  DifferentiatorsSection,
  PartnersSection,
  PressMediaSection,
  ResilientImage,
} from '../components/SharedSections';

interface AboutPageProps {
  lang: Lang;
  onNavigate: (hash: string) => void;
  onOpenInquiry: () => void;
}

export function AboutPage({ lang, onNavigate, onOpenInquiry }: AboutPageProps) {
  const tierLabel = (tier: 'chair' | 'honorable' | 'advisor') => {
    if (tier === 'chair') return tr('board.tierChair', lang);
    if (tier === 'honorable') return tr('board.tierHonorable', lang);
    return tr('board.tierAdvisor', lang);
  };

  return (
    <div>
      {/* Hero Banner matched to sglc.sg/about */}
      <section className="sglc-hero-bg text-white min-h-[420px] flex items-center">
        <div className="max-w-[1320px] w-full mx-auto px-5 sm:px-8 py-20">
          <Reveal variant="slide" immediate delayMs={40}>
            <h1 className="font-display font-medium tracking-[-0.02em] leading-[1.06] text-[clamp(2.25rem,4.4vw,3.9rem)] max-w-[780px]">
              {tr('aboutHero.title', lang)}
            </h1>
          </Reveal>
          <Reveal variant="fade" immediate delayMs={150}>
            <p className="mt-4 text-[13px] font-medium tracking-[0.18em] uppercase text-white/85">
              {tr('aboutHero.kicker', lang)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Center Intro Band */}
      <section className="bg-[#182241] text-white py-20 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid lg:grid-cols-[340px_1fr] gap-12 lg:gap-16 items-center">
          <div className="w-full max-w-[340px] aspect-square overflow-hidden bg-[#101a33]">
            <ResilientImage
              src="/assets/sglc/about.jpg"
              alt="Stamford Global Leadership Center"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="max-w-[740px]">
            <h2 className="font-display text-3xl sm:text-[42px] font-semibold leading-[1.15] tracking-tight text-white">
              {tr('about.title', lang)}
            </h2>
            <p className="mt-6 text-[15.5px] leading-[1.82] text-white/85">
              {tr('about.lead', lang)}
            </p>
            <p className="mt-4 text-[15px] leading-[1.82] text-white/78">
              {tr('about.body', lang)}
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-[240px_1fr_290px] gap-10 lg:gap-14 items-start">
            <Reveal variant="scale" className="w-full max-w-[240px]">
              <div className="w-full aspect-[3/4] overflow-hidden bg-[#101a33]">
                <ResilientImage
                  src="/assets/sglc/vision.jpg"
                  alt="SGLC Vision"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <div className="space-y-14 lg:space-y-16 pt-1">
              <Reveal variant="slide">
                <h2 className="font-display text-4xl sm:text-[54px] font-normal tracking-[-0.025em] leading-[1.08] text-[#182241]">
                  {tr('vision.title', lang)}
                </h2>
                <p className="mt-5 text-[15.5px] leading-[1.78] text-[#2a3850] max-w-[600px]">
                  {tr('vision.text', lang)}
                </p>
              </Reveal>

              <Reveal variant="slide" delayMs={100}>
                <h2 className="font-display text-4xl sm:text-[54px] font-normal tracking-[-0.025em] leading-[1.08] text-[#182241]">
                  {tr('mission.title', lang)}
                </h2>
                <p className="mt-5 text-[15.5px] leading-[1.78] text-[#2a3850] max-w-[600px]">
                  {tr('mission.text', lang)}
                </p>
              </Reveal>
            </div>

            <Reveal variant="scale" delayMs={140} className="w-full max-w-[290px] lg:mt-40 lg:justify-self-end">
              <div className="w-full aspect-[4/5] overflow-hidden bg-[#101a33]">
                <ResilientImage
                  src="/assets/sglc/mission.jpg"
                  alt="Singapore skyline"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Detailed Advisory Board Biographies */}
      <section className="sglc-texture-bg text-white py-20 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <h2 className="font-display text-3xl sm:text-[44px] font-semibold tracking-tight text-white">
              {tr('board.title', lang)}
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-white/80">
              {tr('board.lead', lang)}
            </p>
          </div>

          <div className="space-y-12">
            {BOARD_MEMBERS.map((member, idx) => (
              <Reveal key={member.id} variant="slide">
                <article
                  className={`flex flex-col md:flex-row items-start gap-7 md:gap-10 ${
                    idx > 0 ? 'pt-12 border-t border-white/15' : ''
                  }`}
                >
                  <div className="w-40 sm:w-48 aspect-[3/4] overflow-hidden shrink-0 sglc-portrait-frame">
                    <ResilientImage
                      src={member.image}
                      alt={member.name}
                      fallbackTitle={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                <div className="min-w-0 max-w-3xl">
                  <p className="text-[12.5px] text-white/70">
                    {resolveText(member.honorific, lang)}
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span>{tierLabel(member.tier)}</span>
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-white mt-1">
                    {member.name}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] text-[#cbd8ee] font-medium leading-relaxed">
                    {resolveText(member.role, lang)}
                  </p>
                  <div className="mt-4 space-y-3 text-[14.5px] leading-[1.78] text-white/82">
                    {(member.bio[lang] || member.bio.en).map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Founder & CEO */}
      <section className="bg-[#182241] text-white py-20 sm:py-24 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-3xl sm:text-[42px] font-semibold tracking-tight text-white mb-12">
            {tr('founder.title', lang)}
          </h2>
          <Reveal variant="slide">
          <div className="flex flex-col md:flex-row items-start gap-10 lg:gap-14 max-w-4xl">
            <div className="w-52 sm:w-60 aspect-[3/4] overflow-hidden shrink-0 sglc-portrait-frame">
              <ResilientImage
                src="/assets/sglc/founder.jpg"
                alt="Ms. Tran Tue Tri"
                fallbackTitle="Tran Tue Tri"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <p className="text-[13.5px] text-white/75">{tr('founder.honorific', lang)}</p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-0.5">
                {tr('founder.name', lang)}
              </h3>
              <p className="text-[15px] font-medium text-[#cbd8ee] mt-1">
                {tr('founder.role', lang)}
              </p>
              <p className="mt-5 text-[15px] leading-[1.82] text-white/88">
                {tr('founder.summary', lang)}
              </p>
              <p className="mt-3.5 text-[15px] leading-[1.82] text-white/80">
                {tr('founder.bioExtra', lang)}
              </p>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      <DifferentiatorsSection lang={lang} />
      <PressMediaSection lang={lang} />
      <PartnersSection lang={lang} academicHeading />
      <CtaBand lang={lang} onOpenInquiry={onOpenInquiry} onNavigate={onNavigate} />
    </div>
  );
}
