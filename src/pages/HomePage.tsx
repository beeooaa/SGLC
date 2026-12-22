import { ArrowRight } from 'lucide-react';
import type { Lang } from '../types';
import { BOARD_MEMBERS } from '../data/peopleAndOrg';
import { INSIGHT_POSTS } from '../data/posts';
import { tr } from '../data/translations';
import { formatLocalizedDate, resolveText } from '../utils/siteLogic';
import { Reveal } from '../components/Reveal';
import {
  CtaBand,
  DifferentiatorsSection,
  EditorialPostCover,
  PartnersSection,
  PressMediaSection,
  ResilientImage,
} from '../components/SharedSections';

interface HomePageProps {
  lang: Lang;
  onNavigate: (hash: string) => void;
  onOpenInquiry: (programId?: string) => void;
}

export function HomePage({ lang, onNavigate, onOpenInquiry }: HomePageProps) {
  const latestPosts = INSIGHT_POSTS.slice(0, 3);
  const boardRowTop = BOARD_MEMBERS.slice(0, 6);
  const boardRowBottom = BOARD_MEMBERS.slice(6, 11);

  return (
    <div>
      {/* 1. Hero strictly matched to live https://sglc.sg/ */}
      <section className="sglc-hero-bg text-white min-h-[620px] lg:min-h-[700px] flex items-center">
        <div className="max-w-[1360px] w-full mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="max-w-[1060px]">
            <Reveal variant="slide" immediate delayMs={40}>
              <h1 className="font-display font-medium tracking-[-0.02em] leading-[1.06] text-[clamp(2.4rem,4.7vw,4.24rem)] text-white">
                {tr('hero.titleLine1', lang)}
                <br />
                {tr('hero.titleLine2', lang)}
              </h1>
            </Reveal>
            <Reveal variant="fade" immediate delayMs={160}>
              <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.68] text-white/90 max-w-[540px]">
                {tr('hero.subtitle', lang)}
              </p>
            </Reveal>
            <Reveal variant="fade" immediate delayMs={260}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/about');
                  }}
                  className="sglc-btn-official-outline inline-flex items-center justify-center min-w-[260px] sm:min-w-[273px] h-[66px] sm:h-[69px] px-10 text-[16px] font-normal whitespace-nowrap"
                >
                  {tr('hero.discover', lang)}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. About Band (Solid #182241) */}
      <section className="bg-[#182241] text-white py-20 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid lg:grid-cols-[340px_1fr] gap-12 lg:gap-16 items-center">
          <Reveal variant="fade">
            <div className="w-full max-w-[340px] aspect-square overflow-hidden bg-[#101a33]">
              <ResilientImage
                src="/assets/sglc/about.jpg"
                alt="Stamford Global Leadership Center"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal variant="slide" delayMs={80} className="max-w-[740px]">
            <h2 className="font-display text-3xl sm:text-[44px] font-medium leading-[1.14] tracking-[-0.02em] text-white">
              {tr('about.title', lang)}
            </h2>
            <p className="mt-6 text-[15.5px] leading-[1.82] text-white/88">
              {tr('about.lead', lang)}
            </p>
            <p className="mt-4 text-[15px] leading-[1.82] text-white/80">
              {tr('about.body', lang)}
            </p>
            <div className="mt-8">
              <a
                href="#/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/about');
                }}
                className="inline-flex items-center gap-2 text-[15px] font-normal text-white hover:text-[#cbd8ee] underline underline-offset-4 transition-colors duration-100"
              >
                {tr('about.readMore', lang)}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Vision & Mission — Offset sharp zero-radius portrait editorial layout matching live sglc.sg */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-[240px_1fr_290px] gap-10 lg:gap-14 items-start">
            {/* Left sharp rectangular Vision image */}
            <Reveal variant="scale" className="w-full max-w-[240px]">
              <div className="w-full aspect-[3/4] overflow-hidden bg-[#101a33]">
                <ResilientImage
                  src="/assets/sglc/vision.jpg"
                  alt="SGLC Vision"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            {/* Center stacked Vision & Mission headings + copy */}
            <div className="space-y-14 lg:space-y-16 pt-1">
              <Reveal variant="slide">
                <h2 className="font-display text-4xl sm:text-[56px] font-normal tracking-[-0.025em] leading-[1.08] text-[#182241]">
                  {tr('vision.title', lang)}
                </h2>
                <p className="mt-5 text-[15.5px] leading-[1.78] text-[#2a3850] max-w-[600px]">
                  {tr('vision.text', lang)}
                </p>
              </Reveal>

              <Reveal variant="slide" delayMs={100}>
                <h2 className="font-display text-4xl sm:text-[56px] font-normal tracking-[-0.025em] leading-[1.08] text-[#182241]">
                  {tr('mission.title', lang)}
                </h2>
                <p className="mt-5 text-[15.5px] leading-[1.78] text-[#2a3850] max-w-[600px]">
                  {tr('mission.text', lang)}
                </p>
              </Reveal>
            </div>

            {/* Right offset sharp rectangular Mission image */}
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

      {/* 4. Advisory Board & Founder — Seamless textured blue band matching live sglc.sg */}
      <section className="sglc-texture-bg text-white py-20 sm:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <Reveal variant="slide" className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-[48px] font-normal tracking-[-0.02em] leading-[1.12] text-white">
                {tr('board.title', lang)}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/82">
                {tr('board.lead', lang)}
              </p>
            </div>
            <a
              href="#/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/about');
              }}
              className="inline-flex items-center gap-2 text-[14.5px] font-normal text-white hover:text-[#cbd8ee] underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-100"
            >
              {tr('board.viewAll', lang)}
              <ArrowRight className="w-4 h-4" />
            </a>
          </Reveal>

          {/* Row 1: 6 sharp rectangular studio portraits */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-10">
            {boardRowTop.map((member, idx) => (
              <Reveal key={member.id} variant="slide" delayMs={(idx % 6) * 55}>
                <article className="flex flex-col">
                  <div className="w-full aspect-[3/4] overflow-hidden sglc-portrait-frame">
                    <ResilientImage
                      src={member.image}
                      alt={member.name}
                      fallbackTitle={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-3 text-left">
                    <p className="text-[13.5px] leading-snug text-white/90">
                      {resolveText(member.honorific, lang)}
                    </p>
                    <h3 className="font-display text-[14.5px] font-semibold leading-snug text-white">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-[13.5px] leading-[1.48] text-white/85">
                      {resolveText(member.role, lang)}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Row 2: 5 sharp rectangular studio portraits centered */}
          <div className="mt-14 lg:mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-10 max-w-[1130px] mx-auto">
            {boardRowBottom.map((member, idx) => (
              <Reveal key={member.id} variant="slide" delayMs={(idx % 5) * 60}>
                <article className="flex flex-col">
                  <div className="w-full aspect-[3/4] overflow-hidden sglc-portrait-frame">
                    <ResilientImage
                      src={member.image}
                      alt={member.name}
                      fallbackTitle={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-3 text-left">
                    <p className="text-[13.5px] leading-snug text-white/90">
                      {resolveText(member.honorific, lang)}
                    </p>
                    <h3 className="font-display text-[14.5px] font-semibold leading-snug text-white">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-[13.5px] leading-[1.48] text-white/85">
                      {resolveText(member.role, lang)}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Founder & CEO — Centered sharp rectangular portrait directly below Advisory Board */}
          <div className="mt-24 sm:mt-28 flex flex-col items-center">
            <Reveal variant="fade">
              <h2 className="font-display text-3xl sm:text-[42px] font-normal tracking-[-0.02em] text-white text-center mb-10">
                {tr('founder.title', lang)}
              </h2>
            </Reveal>
            <Reveal variant="slide" delayMs={80} className="w-full max-w-[235px] sm:max-w-[250px]">
              <article className="flex flex-col">
                <div className="w-full aspect-[3/4] overflow-hidden sglc-portrait-frame">
                  <ResilientImage
                    src="/assets/sglc/founder.jpg"
                    alt="Ms. Tran Tue Tri"
                    fallbackTitle="Tran Tue Tri"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="mt-3.5 text-left">
                  <p className="text-[13.5px] text-white/90">{tr('founder.honorific', lang)}</p>
                  <h3 className="font-display text-[15.5px] font-semibold text-white leading-snug">
                    {tr('founder.name', lang)}
                  </h3>
                  <p className="text-[13.5px] text-white/88 mt-0.5">
                    {tr('founder.role', lang)}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-[1.55] text-white/84">
                    {tr('founder.summary', lang)}
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. What Makes Us Different */}
      <DifferentiatorsSection lang={lang} />

      {/* 6. Press & Media (Dark blue textured band matching live sglc.sg) */}
      <PressMediaSection lang={lang} />

      {/* 7. Partners (Borderless clean logos on crisp white matching live sglc.sg) */}
      <PartnersSection lang={lang} />

      {/* 8. Latest Insights Preview */}
      <section className="bg-white py-20 sm:py-24 border-t border-[#dfe6ef]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <Reveal variant="slide" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#174a85] mb-2">
                {tr('insights.eyebrow', lang)}
              </p>
              <h2 className="font-display text-3xl sm:text-[42px] font-normal tracking-[-0.02em] text-[#182241]">
                {tr('insights.title', lang)}
              </h2>
            </div>
            <a
              href="#/insights"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/insights');
              }}
              className="inline-flex items-center gap-1.5 text-[14.5px] font-normal text-[#182241] hover:text-[#174a85] underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-100"
            >
              {tr('insights.viewAll', lang)}
              <ArrowRight className="w-4 h-4" />
            </a>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8">
            {latestPosts.map((post, idx) => (
              <Reveal key={post.id} variant="slide" delayMs={idx * 70}>
                <article className="group flex flex-col">
                  <a
                    href={`#/insights/${post.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`#/insights/${post.id}`);
                    }}
                    className="block aspect-[16/10] overflow-hidden bg-[#f2f5fa] mb-4"
                  >
                    <EditorialPostCover
                      post={post}
                      lang={lang}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </a>
                  <p className="text-[12.5px] text-[#4a5a72] mb-2 tabular-nums">
                    <span>{tr(`insights.${post.type}`, lang)}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <time dateTime={post.date}>{formatLocalizedDate(post.date, lang)}</time>
                  </p>
                  <h3 className="font-display text-[17.5px] font-semibold leading-snug text-[#182241] group-hover:text-[#174a85] transition-colors">
                    <a
                      href={`#/insights/${post.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`#/insights/${post.id}`);
                      }}
                    >
                      {resolveText(post.title, lang)}
                    </a>
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#4a5a72] line-clamp-3">
                    {resolveText(post.excerpt, lang)}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA Band */}
      <CtaBand lang={lang} onOpenInquiry={() => onOpenInquiry()} onNavigate={onNavigate} />
    </div>
  );
}
