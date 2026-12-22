import { useCallback, useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import type { InquiryRecord, Lang, SiteSettings } from './types';
import { OFFICIAL_EMAIL, tr } from './data/translations';
import { normalizeLang, parseRoute, sanitizeExternalUrl } from './utils/siteLogic';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { InquiryModal, type ModalKind } from './components/InquiryModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { FacultyPage } from './pages/FacultyPage';
import { ArticlePage, InsightsPage } from './pages/InsightsPage';
import { ContactPage } from './pages/ContactPage';
import { JoinPage } from './pages/JoinPage';
import { AdminPage } from './pages/AdminPage';
import { LegalPage } from './pages/LegalPage';

const LANG_STORAGE_KEY = 'sglc-lang';
const RECORDS_STORAGE_KEY = 'sglc-inquiries';
const SETTINGS_STORAGE_KEY = 'sglc-settings';

const DEFAULT_SETTINGS: SiteSettings = {
  notificationEmail: OFFICIAL_EMAIL,
  whatsappUrl: '',
  zaloUrl: '',
};

function readStoredRecords(): InquiryRecord[] {
  try {
    const raw = window.localStorage.getItem(RECORDS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readStoredSettings(): SiteSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<SiteSettings>;
    return {
      notificationEmail:
        typeof parsed.notificationEmail === 'string' && parsed.notificationEmail.trim()
          ? parsed.notificationEmail.trim()
          : OFFICIAL_EMAIL,
      whatsappUrl: sanitizeExternalUrl(parsed.whatsappUrl),
      zaloUrl: sanitizeExternalUrl(parsed.zaloUrl),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return normalizeLang(window.localStorage.getItem(LANG_STORAGE_KEY));
    } catch {
      return 'en';
    }
  });

  const [hash, setHash] = useState<string>(() => window.location.hash || '#/home');
  const [modalKind, setModalKind] = useState<ModalKind>(null);
  const [modalProgramId, setModalProgramId] = useState<string | undefined>(undefined);
  const [records, setRecords] = useState<InquiryRecord[]>(() => readStoredRecords());
  const [settings, setSettings] = useState<SiteSettings>(() => readStoredSettings());
  const [scrolled, setScrolled] = useState(false);
  const [toastMsg, setToastMsg] = useState<string>('');
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg('');
    }, 3600);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota errors
    }
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      setHash(window.location.hash || '#/home');
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY || window.pageYOffset || 0;
      setScrolled(y > 24);
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, [hash]);

  const handleNavigate = useCallback((nextHash: string) => {
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setHash(nextHash);
  }, []);

  const handleOpenInquiry = useCallback((programId?: string) => {
    setModalProgramId(programId);
    setModalKind('program');
  }, []);

  const handleOpenNetwork = useCallback(() => {
    setModalProgramId(undefined);
    setModalKind('network');
  }, []);

  const handleSaveRecord = useCallback((record: InquiryRecord) => {
    setRecords((prev) => {
      const next = [record, ...prev].slice(0, 50);
      try {
        window.localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handleClearRecords = useCallback(() => {
    setRecords([]);
    try {
      window.localStorage.removeItem(RECORDS_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSaveSettings = useCallback((next: SiteSettings) => {
    setSettings(next);
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const parsed = parseRoute(hash);
  const routeKey = `${parsed.route}:${parsed.param || ''}`;
  const safeWhatsappUrl = sanitizeExternalUrl(settings.whatsappUrl);
  const safeZaloUrl = sanitizeExternalUrl(settings.zaloUrl);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#182241]">
      <Header
        lang={lang}
        route={parsed.route}
        scrolled={scrolled}
        onLangChange={setLang}
        onNavigate={handleNavigate}
      />

      <main key={routeKey} className="sglc-page-enter flex-1">
        {parsed.route === 'home' && (
          <HomePage
            lang={lang}
            onNavigate={handleNavigate}
            onOpenInquiry={handleOpenInquiry}
          />
        )}
        {parsed.route === 'about' && (
          <AboutPage
            lang={lang}
            onNavigate={handleNavigate}
            onOpenInquiry={() => handleOpenInquiry()}
          />
        )}
        {parsed.route === 'programs' && (
          <ProgramsPage
            lang={lang}
            onOpenInquiry={handleOpenInquiry}
            onOpenNetwork={handleOpenNetwork}
          />
        )}
        {parsed.route === 'faculty' && (
          <FacultyPage
            lang={lang}
            onNavigate={handleNavigate}
            onOpenInquiry={() => handleOpenInquiry()}
          />
        )}
        {parsed.route === 'insights' && (
          <InsightsPage
            lang={lang}
            onNavigate={handleNavigate}
            onOpenInquiry={() => handleOpenInquiry()}
          />
        )}
        {parsed.route === 'article' && (
          <ArticlePage
            articleId={parsed.param || 'real-1'}
            lang={lang}
            onNavigate={handleNavigate}
            onOpenInquiry={() => handleOpenInquiry()}
          />
        )}
        {parsed.route === 'contact' && (
          <ContactPage
            lang={lang}
            onSaveRecord={handleSaveRecord}
            onOpenNetwork={handleOpenNetwork}
          />
        )}
        {parsed.route === 'join' && (
          <JoinPage
            lang={lang}
            notificationEmail={settings.notificationEmail}
            onSaveRecord={handleSaveRecord}
          />
        )}
        {parsed.route === 'admin' && (
          <AdminPage
            lang={lang}
            records={records}
            settings={settings}
            onClearRecords={handleClearRecords}
            onSaveSettings={handleSaveSettings}
            onNavigate={handleNavigate}
          />
        )}
        {parsed.route === 'legal' && (
          <LegalPage
            tab={parsed.param === 'privacy' ? 'privacy' : 'terms'}
            lang={lang}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />

      {/* Floating chat actions styled to match SGLC navy & white theme */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
        {safeZaloUrl && (
          <a
            href={safeZaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Zalo"
            className="w-12 h-12 rounded-full bg-[#182241] text-white border-2 border-white/90 font-display text-lg font-medium shadow-[0_8px_24px_rgba(16,26,51,0.28)] hover:bg-white hover:text-[#182241] hover:border-[#182241] transition-colors duration-100 flex items-center justify-center"
          >
            Z
          </a>
        )}
        {safeWhatsappUrl ? (
          <a
            href={safeWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="w-12 h-12 rounded-full bg-[#182241] text-white border-2 border-white/90 shadow-[0_8px_24px_rgba(16,26,51,0.28)] hover:bg-white hover:text-[#182241] hover:border-[#182241] transition-colors duration-100 flex items-center justify-center"
          >
            <MessageCircle className="w-5 h-5 stroke-[1.75]" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              showToast(tr('chat.waUnconfigured', lang));
              handleOpenInquiry();
            }}
            aria-label="WhatsApp"
            className="w-12 h-12 rounded-full bg-[#182241] text-white border-2 border-white/90 shadow-[0_8px_24px_rgba(16,26,51,0.28)] hover:bg-white hover:text-[#182241] hover:border-[#182241] transition-colors duration-100 flex items-center justify-center cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 stroke-[1.75]" />
          </button>
        )}
      </div>

      {/* Non-blocking status toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#101a33] text-white text-[13.5px] font-medium shadow-xl transition-opacity duration-200 max-w-[90vw] text-center ${
          toastMsg ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {toastMsg}
      </div>

      <InquiryModal
        kind={modalKind}
        lang={lang}
        initialProgramId={modalProgramId}
        onClose={() => setModalKind(null)}
        onSaveRecord={handleSaveRecord}
      />
    </div>
  );
}
