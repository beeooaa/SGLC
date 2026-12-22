import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Lang, RouteId } from '../types';
import { tr } from '../data/translations';

interface HeaderProps {
  lang: Lang;
  route: RouteId;
  scrolled: boolean;
  onLangChange: (lang: Lang) => void;
  onNavigate: (hash: string) => void;
}

const NAV_ITEMS: { id: RouteId; hash: string; key: string; shortKey?: string }[] = [
  { id: 'about', hash: '#/about', key: 'nav.about' },
  { id: 'programs', hash: '#/programs', key: 'nav.programs' },
  { id: 'faculty', hash: '#/faculty', key: 'nav.facultyFull', shortKey: 'nav.faculty' },
  { id: 'insights', hash: '#/insights', key: 'nav.insightsFull', shortKey: 'nav.insights' },
  { id: 'contact', hash: '#/contact', key: 'nav.contact' },
];

const LANG_OPTIONS: { code: Lang; label: string; aria: string }[] = [
  { code: 'zh', label: '中', aria: '切换语言至中文' },
  { code: 'en', label: 'EN', aria: 'Switch language to English' },
  { code: 'vi', label: 'VI', aria: 'Chuyển ngôn ngữ sang Tiếng Việt' },
];

export function Header({ lang, route, scrolled, onLangChange, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [route]);

  const activeNav = route === 'article' ? 'insights' : route;

  return (
    <header
      className={`sticky top-0 z-50 bg-[#182241] transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_8px_24px_rgba(10,20,45,0.22)]' : ''
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 h-[84px] lg:h-[99px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#/home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#/home');
          }}
          aria-label="Stamford Global Leadership Center home"
          style={{ animationDelay: '10ms' }}
          className="sglc-header-item flex items-center shrink-0 focus-visible:outline-white"
        >
          <img
            src="/assets/sglc/brand_logo.webp"
            alt="Stamford Global Leadership Center"
            referrerPolicy="no-referrer"
            className="h-12 sm:h-14 lg:h-[66px] w-auto object-contain"
          />
        </a>

        {/* Zone 2: Clean single-line navigation links matching sglc.sg */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-[14.5px] xl:text-[16px] font-normal text-white"
        >
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeNav === item.id;
            const showFull = item.shortKey ? (
              <>
                <span className="hidden xl:inline">{tr(item.key, lang)}</span>
                <span className="xl:hidden">{tr(item.shortKey, lang)}</span>
              </>
            ) : (
              tr(item.key, lang)
            );
            return (
              <a
                key={item.id}
                href={item.hash}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.hash);
                }}
                aria-current={isActive ? 'page' : undefined}
                style={{ animationDelay: `${20 + idx * 12}ms` }}
                className={`sglc-header-item relative py-1 whitespace-nowrap shrink-0 transition-opacity duration-150 ${
                  isActive
                    ? 'opacity-100 after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-white'
                    : 'opacity-95 hover:opacity-75'
                }`}
              >
                {showFull}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Unboxed 中 EN VI language switcher + Official 2px outline pill CTA */}
        <div
          style={{ animationDelay: '85ms' }}
          className="sglc-header-item flex items-center gap-3 sm:gap-6 shrink-0"
        >
          <div
            role="group"
            aria-label="Language"
            className="flex items-center gap-2 sm:gap-2.5 text-[13px] font-medium tracking-wide"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLangChange(opt.code)}
                  aria-label={opt.aria}
                  aria-pressed={active}
                  className={`py-1 px-0.5 whitespace-nowrap shrink-0 cursor-pointer border-b transition-colors duration-100 ${
                    active
                      ? 'text-white border-white'
                      : 'text-white/60 border-transparent hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <a
            href="#/programs"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/programs');
            }}
            className="sglc-btn-official-outline hidden sm:inline-flex items-center justify-center px-7 py-3.5 text-[15px] xl:text-[16px] font-normal whitespace-nowrap shrink-0"
          >
            {tr('nav.explore', lang)}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#101a33] border-t border-white/10 px-5 py-4"
        >
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={item.hash}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.hash);
                    setMenuOpen(false);
                  }}
                  className={`py-3.5 text-[15px] font-medium ${
                    isActive ? 'text-white' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {tr(item.key, lang)}
                </a>
              );
            })}
          </div>
          <div className="pt-4">
            <a
              href="#/programs"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/programs');
                setMenuOpen(false);
              }}
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-full border border-white/80 text-[14px] font-semibold text-white hover:bg-white hover:text-[#182241] transition-colors"
            >
              {tr('nav.explore', lang)}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
