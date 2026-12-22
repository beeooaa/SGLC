export type Lang = 'en' | 'zh' | 'vi';

export type LocalizedText = {
  en: string;
  zh: string;
  vi: string;
};

export type RouteId =
  | 'home'
  | 'about'
  | 'programs'
  | 'faculty'
  | 'insights'
  | 'article'
  | 'contact'
  | 'join'
  | 'admin'
  | 'legal';

export interface ParsedRoute {
  route: RouteId;
  param?: string;
}

export interface SiteSettings {
  notificationEmail: string;
  whatsappUrl: string;
  zaloUrl: string;
}

export type ProgramCategory = 'all' | 'public' | 'ai-ceo' | 'masterclass';

export interface ProgramItem {
  id: string;
  code: string;
  category: Exclude<ProgramCategory, 'all'>;
  title: LocalizedText;
  summary: LocalizedText;
  audience: LocalizedText;
  duration: LocalizedText;
  format: LocalizedText;
  location: LocalizedText;
  highlights: {
    en: string[];
    zh: string[];
    vi: string[];
  };
  officialMailSubject: string;
}

export interface BoardMember {
  id: string;
  name: string;
  honorific: LocalizedText;
  role: LocalizedText;
  tier: 'chair' | 'honorable' | 'advisor';
  image: string;
  bio: {
    en: string[];
    zh: string[];
    vi: string[];
  };
}

export interface FacultyMember {
  id: string;
  name: string;
  honorific: LocalizedText;
  title: LocalizedText;
  position: LocalizedText;
  expertise: LocalizedText;
  image: string;
  linkedin?: string;
  bio: {
    en: string[];
    zh: string[];
    vi: string[];
  };
}

export interface MediaMention {
  label: string;
  source: string;
  url: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  logo: string;
}

export type PostCategory = 'all' | 'news' | 'event' | 'research';

export interface PostItem {
  id: string;
  type: Exclude<PostCategory, 'all'>;
  date: string;
  image: string;
  coverTag?: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  bodyEn: string[];
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface InquiryRecord {
  id: string;
  kind: 'contact' | 'program' | 'network';
  name: string;
  email: string;
  company: string;
  phone: string;
  programId?: string;
  message: string;
  createdAt: string;
}
