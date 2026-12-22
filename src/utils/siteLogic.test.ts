import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterPosts,
  filterPrograms,
  getAdjacentPosts,
  normalizeLang,
  parseRoute,
  resolveText,
  sanitizeExternalUrl,
  validateInquiryForm,
} from './siteLogic';
import type { PostItem, ProgramItem } from '../types';

const samplePrograms: ProgramItem[] = [
  {
    id: 'p1',
    code: '01',
    category: 'public',
    title: { en: 'Mayor Program', zh: '市长项目', vi: 'Chương trình Thị trưởng' },
    summary: { en: 'Urban governance', zh: '城市治理', vi: 'Quản trị đô thị' },
    audience: { en: 'Public leaders', zh: '政府领导', vi: 'Lãnh đạo công' },
    duration: { en: '5 days', zh: '5天', vi: '5 ngày' },
    format: { en: 'In person', zh: '线下', vi: 'Trực tiếp' },
    location: { en: 'Singapore', zh: '新加坡', vi: 'Singapore' },
    highlights: { en: [], zh: [], vi: [] },
    officialMailSubject: 'Inquiry',
  },
  {
    id: 'p2',
    code: '02',
    category: 'ai-ceo',
    title: { en: 'Global CEO AI', zh: '全球CEO AI转型', vi: 'CEO toàn cầu AI' },
    summary: { en: 'AI strategy', zh: 'AI战略', vi: 'Chiến lược AI' },
    audience: { en: 'CEOs', zh: 'CEO', vi: 'CEO' },
    duration: { en: '4 days', zh: '4天', vi: '4 ngày' },
    format: { en: 'Hybrid', zh: '混合', vi: 'Kết hợp' },
    location: { en: 'Singapore & Vietnam', zh: '新加坡与越南', vi: 'Singapore & Việt Nam' },
    highlights: { en: [], zh: [], vi: [] },
    officialMailSubject: 'Inquiry',
  },
];

const samplePosts: PostItem[] = [
  {
    id: 'a',
    type: 'news',
    date: '2026-09-23',
    image: '',
    title: { en: 'A', zh: 'A', vi: 'A' },
    excerpt: { en: 'A', zh: 'A', vi: 'A' },
    bodyEn: ['Body A'],
  },
  {
    id: 'b',
    type: 'event',
    date: '2026-09-23',
    image: '',
    title: { en: 'B', zh: 'B', vi: 'B' },
    excerpt: { en: 'B', zh: 'B', vi: 'B' },
    bodyEn: ['Body B'],
  },
  {
    id: 'c',
    type: 'research',
    date: '2026-05-27',
    image: '',
    title: { en: 'C', zh: 'C', vi: 'C' },
    excerpt: { en: 'C', zh: 'C', vi: 'C' },
    bodyEn: ['Body C'],
  },
];

test('normalizeLang handles supported and unknown values', () => {
  assert.equal(normalizeLang('en'), 'en');
  assert.equal(normalizeLang('zh'), 'zh');
  assert.equal(normalizeLang('vi'), 'vi');
  assert.equal(normalizeLang('fr'), 'en');
  assert.equal(normalizeLang(null), 'en');
});

test('resolveText returns localized value with English fallback', () => {
  const txt = { en: 'Hello', zh: '你好', vi: '' };
  assert.equal(resolveText(txt, 'zh'), '你好');
  assert.equal(resolveText(txt, 'vi'), 'Hello');
  assert.equal(resolveText(undefined, 'en'), '');
});

test('parseRoute resolves all top-level and nested hash routes', () => {
  assert.deepEqual(parseRoute(''), { route: 'home' });
  assert.deepEqual(parseRoute('#/about'), { route: 'about' });
  assert.deepEqual(parseRoute('#/programs'), { route: 'programs' });
  assert.deepEqual(parseRoute('#/faculty'), { route: 'faculty' });
  assert.deepEqual(parseRoute('#/insights'), { route: 'insights' });
  assert.deepEqual(parseRoute('#/insights/real-1'), { route: 'article', param: 'real-1' });
  assert.deepEqual(parseRoute('#/legal/privacy'), { route: 'legal', param: 'privacy' });
  assert.deepEqual(parseRoute('#/legal'), { route: 'legal', param: 'terms' });
  assert.deepEqual(parseRoute('#/join'), { route: 'join' });
  assert.deepEqual(parseRoute('#/admin'), { route: 'admin' });
  assert.deepEqual(parseRoute('#/unknown'), { route: 'home' });
});

test('sanitizeExternalUrl allows only http(s) URLs and clears invalid input', () => {
  assert.equal(sanitizeExternalUrl('https://wa.me/6512345678'), 'https://wa.me/6512345678');
  assert.equal(sanitizeExternalUrl('http://sglc.sg'), 'http://sglc.sg/');
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeExternalUrl('not-a-url'), '');
  assert.equal(sanitizeExternalUrl('   '), '');
});

test('filterPrograms filters by category and trilingual query', () => {
  assert.equal(filterPrograms(samplePrograms, 'all').length, 2);
  assert.equal(filterPrograms(samplePrograms, 'public').length, 1);
  assert.equal(filterPrograms(samplePrograms, 'all', '市长').length, 1);
  assert.equal(filterPrograms(samplePrograms, 'all', 'Chiến lược').length, 1);
  assert.equal(filterPrograms(samplePrograms, 'masterclass').length, 0);
});

test('filterPosts and getAdjacentPosts behave accurately', () => {
  assert.equal(filterPosts(samplePosts, 'all').length, 3);
  assert.equal(filterPosts(samplePosts, 'event').length, 1);
  assert.equal(getAdjacentPosts(samplePosts, 'a').prev, null);
  assert.equal(getAdjacentPosts(samplePosts, 'a').next?.id, 'b');
  assert.equal(getAdjacentPosts(samplePosts, 'b').prev?.id, 'a');
  assert.equal(getAdjacentPosts(samplePosts, 'c').next, null);
  assert.deepEqual(getAdjacentPosts(samplePosts, 'missing'), { prev: null, next: null });
});

test('validateInquiryForm catches missing and invalid fields', () => {
  assert.deepEqual(
    validateInquiryForm({
      name: 'A',
      email: 'bad-email',
      message: 'short',
      consent: false,
      requireMessage: true,
      requireConsent: true,
    }),
    ['name', 'email', 'message', 'consent'],
  );

  assert.deepEqual(
    validateInquiryForm({
      name: 'Tran Minh',
      email: 'minh@company.sg',
      message: 'Interested in the Vietnam Global CEO program.',
      consent: true,
      requireMessage: true,
      requireConsent: true,
    }),
    [],
  );
});
