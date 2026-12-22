import type {
  InquiryRecord,
  Lang,
  LocalizedText,
  ParsedRoute,
  PostCategory,
  PostItem,
  ProgramCategory,
  ProgramItem,
} from '../types';

export function normalizeLang(raw: string | null | undefined): Lang {
  if (raw === 'zh' || raw === 'vi' || raw === 'en') {
    return raw;
  }
  return 'en';
}

export function resolveText(text: LocalizedText | undefined, lang: Lang): string {
  if (!text) return '';
  return text[lang] || text.en || '';
}

export function formatLocalizedDate(isoDate: string, lang: Lang): string {
  const dt = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(dt.getTime())) return isoDate;
  const locale = lang === 'zh' ? 'zh-CN' : lang === 'vi' ? 'vi-VN' : 'en-SG';
  return dt.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function parseRoute(hash: string): ParsedRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned || cleaned === 'home') {
    return { route: 'home' };
  }
  const [segment, param] = cleaned.split('/');
  switch (segment) {
    case 'about':
      return { route: 'about' };
    case 'programs':
      return { route: 'programs' };
    case 'faculty':
      return { route: 'faculty' };
    case 'insights':
      if (param) return { route: 'article', param };
      return { route: 'insights' };
    case 'contact':
      return { route: 'contact' };
    case 'join':
      return { route: 'join' };
    case 'admin':
      return { route: 'admin' };
    case 'legal':
      return { route: 'legal', param: param === 'privacy' ? 'privacy' : 'terms' };
    default:
      return { route: 'home' };
  }
}

export function filterPrograms(
  programs: ProgramItem[],
  category: ProgramCategory,
  query = '',
): ProgramItem[] {
  const q = query.trim().toLowerCase();
  return programs.filter((program) => {
    const matchesCat = category === 'all' || program.category === category;
    if (!matchesCat) return false;
    if (!q) return true;
    const haystack = [
      program.title.en,
      program.title.zh,
      program.title.vi,
      program.summary.en,
      program.summary.zh,
      program.summary.vi,
      program.audience.en,
      program.audience.zh,
      program.audience.vi,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function filterPosts(posts: PostItem[], category: PostCategory): PostItem[] {
  if (category === 'all') return posts;
  return posts.filter((post) => post.type === category);
}

export function getAdjacentPosts(
  posts: PostItem[],
  currentId: string,
): { prev: PostItem | null; next: PostItem | null } {
  const idx = posts.findIndex((p) => p.id === currentId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? posts[idx - 1] : null,
    next: idx < posts.length - 1 ? posts[idx + 1] : null,
  };
}

export interface ValidationInput {
  name: string;
  email: string;
  message?: string;
  consent?: boolean;
  requireMessage?: boolean;
  requireConsent?: boolean;
}

export type ValidationFieldError = 'name' | 'email' | 'message' | 'consent';

export function validateInquiryForm(input: ValidationInput): ValidationFieldError[] {
  const errors: ValidationFieldError[] = [];
  if (input.name.trim().length < 2) {
    errors.push('name');
  }
  const emailTrimmed = input.email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(emailTrimmed)) {
    errors.push('email');
  }
  if (input.requireMessage && (!input.message || input.message.trim().length < 8)) {
    errors.push('message');
  }
  if (input.requireConsent && !input.consent) {
    errors.push('consent');
  }
  return errors;
}

export function createInquiryRecord(
  kind: InquiryRecord['kind'],
  data: Omit<InquiryRecord, 'id' | 'kind' | 'createdAt'>,
): InquiryRecord {
  return {
    id: `inq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    kind,
    ...data,
    name: data.name.trim(),
    email: data.email.trim(),
    company: data.company.trim(),
    phone: data.phone.trim(),
    message: data.message.trim(),
    createdAt: new Date().toISOString(),
  };
}

export function buildMailtoHref(email: string, subject: string, body: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function sanitizeExternalUrl(raw: string | null | undefined): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}
