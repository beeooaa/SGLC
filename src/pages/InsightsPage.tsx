import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Lang, PostCategory } from '../types';
import { INSIGHT_POSTS } from '../data/posts';
import { tr } from '../data/translations';
import {
  filterPosts,
  formatLocalizedDate,
  getAdjacentPosts,
  resolveText,
} from '../utils/siteLogic';
import { Reveal } from '../components/Reveal';
import { CtaBand, EditorialPostCover, ResilientImage } from '../components/SharedSections';

interface InsightsPageProps {
  lang: Lang;
  onNavigate: (hash: string) => void;
  onOpenInquiry: () => void;
}

const POST_TABS: { id: PostCategory; key: string }[] = [
  { id: 'all', key: 'insights.all' },
  { id: 'news', key: 'insights.news' },
  { id: 'event', key: 'insights.event' },
  { id: 'research', key: 'insights.research' },
];

export function InsightsPage({ lang, onNavigate, onOpenInquiry }: InsightsPageProps) {
  const [filter, setFilter] = useState<PostCategory>('all');

  const visiblePosts = useMemo(() => filterPosts(INSIGHT_POSTS, filter), [filter]);

  return (
    <div>
      <section className="sglc-hero-bg text-white min-h-[340px] flex items-center">
        <div className="max-w-[1320px] w-full mx-auto px-5 sm:px-8 py-16">
          <Reveal variant="fade" immediate delayMs={40}>
            <p className="text-[12.5px] font-medium tracking-[0.16em] uppercase text-white/78 mb-3">
              {tr('insights.eyebrow', lang)}
            </p>
          </Reveal>
          <Reveal variant="slide" immediate delayMs={100}>
            <h1 className="font-display font-medium tracking-[-0.02em] leading-[1.06] text-[clamp(2.25rem,4.4vw,3.85rem)]">
              {tr('insights.title', lang)}
            </h1>
          </Reveal>
          <Reveal variant="fade" immediate delayMs={180}>
            <p className="mt-4 text-[16px] leading-relaxed text-white/85 max-w-2xl">
              {tr('insights.lead', lang)}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div
            role="tablist"
            aria-label="Filter articles"
            className="inline-flex flex-wrap items-center gap-1.5 bg-[#f2f5fa] p-1 rounded-lg mb-12"
          >
            {POST_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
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

          <div className="grid md:grid-cols-2 gap-x-10 gap-y-14">
            {visiblePosts.map((post, idx) => (
              <Reveal key={post.id} variant="slide" delayMs={(idx % 2) * 70}>
              <article className="group flex flex-col border-b border-[#dfe6ef] pb-10 h-full">
                <a
                  href={`#/insights/${post.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`#/insights/${post.id}`);
                  }}
                  className="block aspect-[16/10] overflow-hidden bg-[#f2f5fa] mb-5"
                >
                  <EditorialPostCover
                    post={post}
                    lang={lang}
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </a>

                <p className="text-[12.5px] text-[#4a5a72] mb-2.5 tabular-nums">
                  <span>{tr(`insights.${post.type}`, lang)}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <time dateTime={post.date}>{formatLocalizedDate(post.date, lang)}</time>
                </p>

                <h2 className="font-display text-xl sm:text-[23px] font-semibold leading-snug text-[#182241] group-hover:text-[#174a85] transition-colors">
                  <a
                    href={`#/insights/${post.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`#/insights/${post.id}`);
                    }}
                  >
                    {resolveText(post.title, lang)}
                  </a>
                </h2>

                <p className="mt-3 text-[14.5px] leading-relaxed text-[#4a5a72]">
                  {resolveText(post.excerpt, lang)}
                </p>

                <div className="mt-5 pt-1 mt-auto">
                  <a
                    href={`#/insights/${post.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`#/insights/${post.id}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#182241] hover:text-[#174a85] underline underline-offset-4"
                  >
                    <span>{tr('insights.readMore', lang)}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand lang={lang} onOpenInquiry={onOpenInquiry} onNavigate={onNavigate} />
    </div>
  );
}

interface ArticlePageProps {
  articleId: string;
  lang: Lang;
  onNavigate: (hash: string) => void;
  onOpenInquiry: () => void;
}

export function ArticlePage({ articleId, lang, onNavigate, onOpenInquiry }: ArticlePageProps) {
  const post = INSIGHT_POSTS.find((p) => p.id === articleId) || INSIGHT_POSTS[0];
  const { prev, next } = getAdjacentPosts(INSIGHT_POSTS, post.id);

  return (
    <div>
      <article className="bg-white">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-10">
          <a
            href="#/insights"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/insights');
            }}
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#174a85] hover:text-[#182241] mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{tr('insights.back', lang)}</span>
          </a>

          <p className="text-[13px] font-medium text-[#4a5a72] tabular-nums mb-3">
            <span>{tr(`insights.${post.type}`, lang)}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <time dateTime={post.date}>{formatLocalizedDate(post.date, lang)}</time>
          </p>

          <h1 className="font-display text-3xl sm:text-[42px] font-semibold tracking-tight leading-[1.15] text-[#182241]">
            {resolveText(post.title, lang)}
          </h1>

          <p className="mt-5 text-[17px] leading-[1.7] text-[#4a5a72]">
            {resolveText(post.excerpt, lang)}
          </p>
        </div>

        <div className="max-w-[1040px] mx-auto px-5 sm:px-8">
          <div className="aspect-[16/9] overflow-hidden bg-[#101a33] rounded-xl">
            <EditorialPostCover post={post} lang={lang} />
          </div>
        </div>

        <div className="max-w-[760px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          {lang !== 'en' && (
            <p className="mb-8 pb-4 border-b border-[#dfe6ef] text-[13px] text-[#4a5a72] italic">
              {tr('insights.originalNotice', lang)}
            </p>
          )}

          <div className="space-y-6 text-[16px] leading-[1.85] text-[#223048]">
            {post.bodyEn.map((block, idx) => {
              if (block.startsWith('__IMG__:')) {
                const imgSrc = block.slice(8);
                if (!imgSrc) return null;
                return (
                  <figure key={idx} className="my-8 overflow-hidden rounded-lg bg-[#f2f5fa]">
                    <ResilientImage
                      src={imgSrc}
                      alt={resolveText(post.title, lang)}
                      className="w-full h-auto object-cover"
                    />
                  </figure>
                );
              }
              const isShortHeading =
                block.length < 75 &&
                !block.endsWith('.') &&
                !block.endsWith(':') &&
                /^(Abstract|\d+\.\s|[A-Z][A-Za-z0-9\s–—,&'’()-]+)$/.test(block.trim());

              if (isShortHeading) {
                return (
                  <h2
                    key={idx}
                    className="font-display text-xl sm:text-2xl font-semibold text-[#182241] pt-4"
                  >
                    {block}
                  </h2>
                );
              }

              return (
                <p key={idx} className={idx === 0 ? 'text-[17.5px] leading-[1.8] text-[#182241]' : ''}>
                  {block}
                </p>
              );
            })}
          </div>

          {/* Prev / Next Navigation */}
          <nav
            aria-label="Article navigation"
            className="mt-14 pt-8 border-t border-[#dfe6ef] grid sm:grid-cols-2 gap-6"
          >
            <div>
              {prev && (
                <a
                  href={`#/insights/${prev.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`#/insights/${prev.id}`);
                  }}
                  className="group block"
                >
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#4a5a72] group-hover:text-[#174a85]">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    {tr('insights.prev', lang)}
                  </span>
                  <span className="block mt-1 font-display text-[15px] font-semibold text-[#182241] group-hover:text-[#174a85] leading-snug">
                    {resolveText(prev.title, lang)}
                  </span>
                </a>
              )}
            </div>

            <div className="sm:text-right">
              {next && (
                <a
                  href={`#/insights/${next.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`#/insights/${next.id}`);
                  }}
                  className="group block"
                >
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#4a5a72] group-hover:text-[#174a85]">
                    {tr('insights.next', lang)}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="block mt-1 font-display text-[15px] font-semibold text-[#182241] group-hover:text-[#174a85] leading-snug">
                    {resolveText(next.title, lang)}
                  </span>
                </a>
              )}
            </div>
          </nav>
        </div>
      </article>

      <CtaBand lang={lang} onOpenInquiry={onOpenInquiry} onNavigate={onNavigate} />
    </div>
  );
}
