import type { Lang } from '../types';
import { OFFICIAL_EMAIL, OFFICIAL_LINKEDIN, tr } from '../data/translations';

interface FooterProps {
  lang: Lang;
  onNavigate: (hash: string) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#182241] text-white">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 pt-10 pb-14">
        <div className="h-px bg-white/80 mb-10" />
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          <div className="space-y-5">
            <a
              href="#/home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/home');
              }}
              className="inline-block font-display text-[30px] sm:text-[34px] font-normal tracking-tight text-white hover:opacity-85 transition-opacity"
            >
              SGLC.SG
            </a>
            <div className="flex flex-col items-start gap-1.5 text-[14.5px] text-white/95">
              <a
                href="#/legal/terms"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/legal/terms');
                }}
                className="underline underline-offset-4 hover:text-white/75 transition-colors"
              >
                {tr('footer.terms', lang)}
              </a>
              <a
                href="#/legal/privacy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/legal/privacy');
                }}
                className="underline underline-offset-4 hover:text-white/75 transition-colors"
              >
                {tr('footer.privacy', lang)}
              </a>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1.5 text-[13.5px] text-white/75">
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/contact');
                  }}
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  {tr('footer.faq', lang)}
                </a>
                <span aria-hidden="true" className="text-white/30">·</span>
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  {OFFICIAL_EMAIL}
                </a>
                <span aria-hidden="true" className="text-white/30">·</span>
                <a
                  href={OFFICIAL_LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true" className="text-white/30">·</span>
                <a
                  href="#/admin"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/admin');
                  }}
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  {tr('footer.admin', lang)}
                </a>
              </div>
            </div>
          </div>

          <div className="md:text-right">
            <p className="font-display text-[30px] sm:text-[36px] font-normal leading-[1.15] tracking-tight text-white max-w-[360px] md:ml-auto">
              {tr('footer.rights', lang)}
            </p>
            <p className="mt-3 text-[13px] text-white/65">
              Singapore · Vietnam
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
