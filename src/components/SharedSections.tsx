import { useState } from 'react';
import { ArrowUpRight, Landmark } from 'lucide-react';
import type { Lang, PostItem } from '../types';
import { DIFFERENTIATORS, MEDIA_MENTIONS, PARTNERS } from '../data/peopleAndOrg';
import { tr } from '../data/translations';
import { resolveText } from '../utils/siteLogic';
import { Reveal } from './Reveal';

export function ResilientImage({
  src,
  alt,
  className,
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#182241] to-[#174a85] text-white/90 p-6 text-center ${className || ''}`}
      >
        <Landmark className="w-7 h-7 mb-2 opacity-75" />
        {fallbackTitle && <span className="text-xs font-medium leading-snug">{fallbackTitle}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function EditorialPostCover({ post, lang, className = '' }: { post: PostItem; lang: Lang; className?: string }) {
  if (post.image) {
    return (
      <ResilientImage
        src={post.image}
        alt={resolveText(post.title, lang)}
        fallbackTitle={resolveText(post.title, lang)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full flex flex-col justify-between p-6 sm:p-7 bg-gradient-to-br from-[#101a33] via-[#182241] to-[#174a85] text-white ${className}`}
    >
      <div className="flex items-center justify-between text-[12px] text-white/75">
        <span>{post.coverTag ? resolveText(post.coverTag, lang) : 'SGLC Research Briefing'}</span>
        <span className="tabular-nums">2025–2026</span>
      </div>
      <div className="my-4">
        <div className="grid grid-cols-7 items-end gap-1.5 h-16 opacity-80" aria-hidden="true">
          {[32, 48, 42, 68, 56, 88, 76].map((h, idx) => (
            <div
              key={idx}
              className="rounded-t-xs bg-white/25 border-t border-white/60"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
      <div className="font-display text-sm sm:text-base font-medium leading-snug text-white/95 line-clamp-2">
        {resolveText(post.title, lang)}
      </div>
    </div>
  );
}

export function DifferentiatorsSection({ lang }: { lang: Lang }) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-10">
        <Reveal variant="slide" className="mb-12 sm:mb-14 max-w-2xl">
          <p className="text-[12.5px] font-medium tracking-[0.14em] uppercase text-[#174a85] mb-3">
            {tr('diff.eyebrow', lang)}
          </p>
          <h2 className="font-display text-3xl sm:text-[44px] font-medium tracking-tight text-[#182241]">
            {tr('diff.title', lang)}
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {DIFFERENTIATORS.map((item, idx) => (
            <Reveal key={item.num} variant="slide" delayMs={(idx % 3) * 60}>
              <article className="border-t-2 border-[#182241] pt-5">
                <p className="font-display text-[13px] font-medium text-[#4a5a72] tabular-nums mb-2">
                  {item.num}.
                </p>
                <h3 className="font-display text-[19px] font-semibold text-[#182241] mb-2.5">
                  {resolveText(item.title, lang)}
                </h3>
                <p className="text-[15px] leading-[1.72] text-[#4a5a72]">
                  {resolveText(item.desc, lang)}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Official sglc.sg Press & Media band: dark blue texture, giant heading, crisp white rule */
export function PressMediaSection({ lang }: { lang: Lang }) {
  return (
    <section className="sglc-texture-bg text-white py-20 sm:py-28">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <Reveal variant="slide">
          <h2 className="font-display text-4xl sm:text-[58px] lg:text-[64px] font-medium tracking-[-0.02em] text-white mb-6">
            {tr('press.title', lang)}
          </h2>
          <div className="h-px bg-white/75 mb-10" />
        </Reveal>
        <ul className="grid md:grid-cols-2 gap-x-14 gap-y-5">
          {MEDIA_MENTIONS.map((item, idx) => (
            <li key={idx} className="border-b border-white/20 pb-4">
              <Reveal variant="fade" delayMs={(idx % 4) * 45}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 text-[16px] leading-[1.55] text-white hover:text-white/80 transition-colors duration-150"
                >
                  <span>
                    <span className="underline underline-offset-4 decoration-white/60 group-hover:decoration-white">
                      {item.label}
                    </span>
                    <span className="text-white/75"> ({item.source})</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 mt-1.5 text-white/70 group-hover:text-white transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Official sglc.sg Partners band: borderless clean logos directly on crisp white */
export function PartnersSection({ lang, academicHeading = false }: { lang: Lang; academicHeading?: boolean }) {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <Reveal variant="slide">
          <h2 className="font-display text-4xl sm:text-[54px] font-medium tracking-[-0.02em] text-[#182241] text-center mb-14">
            {tr(academicHeading ? 'partners.academicTitle' : 'partners.title', lang)}
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-10 items-center">
          {PARTNERS.map((partner, idx) => (
            <Reveal
              key={partner.id}
              variant="fade"
              delayMs={(idx % 6) * 40}
              className="flex items-center justify-center h-20 px-2"
            >
              <ResilientImage
                src={partner.logo}
                alt={partner.name}
                fallbackTitle={partner.name}
                className="max-h-14 sm:max-h-16 w-auto max-w-full object-contain"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({
  lang,
  onOpenInquiry,
  onNavigate,
}: {
  lang: Lang;
  onOpenInquiry: () => void;
  onNavigate: (hash: string) => void;
}) {
  return (
    <section className="sglc-texture-alt-bg text-white py-20 sm:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 text-center">
        <Reveal variant="slide">
          <h2 className="font-display text-3xl sm:text-[52px] font-medium tracking-[-0.02em] max-w-3xl mx-auto">
            {tr('cta.title', lang)}
          </h2>
          <p className="mt-4 text-[16.5px] leading-relaxed text-white/88 max-w-2xl mx-auto">
            {tr('cta.sub', lang)}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="sglc-btn-official-solid px-8 py-4 text-[15.5px] font-normal cursor-pointer"
            >
              {tr('cta.enroll', lang)}
            </button>
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/contact');
              }}
              className="sglc-btn-official-outline px-8 py-4 text-[15.5px] font-normal"
            >
              {tr('nav.contact', lang)}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

