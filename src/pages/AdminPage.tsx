import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import type { InquiryRecord, Lang, SiteSettings } from '../types';
import { INSIGHT_POSTS } from '../data/posts';
import { tr } from '../data/translations';
import { formatLocalizedDate, resolveText, sanitizeExternalUrl } from '../utils/siteLogic';

interface AdminPageProps {
  lang: Lang;
  records: InquiryRecord[];
  settings: SiteSettings;
  onClearRecords: () => void;
  onSaveSettings: (next: SiteSettings) => void;
  onNavigate: (hash: string) => void;
}

type AdminTab = 'content' | 'records' | 'settings';

export function AdminPage({
  lang,
  records,
  settings,
  onClearRecords,
  onSaveSettings,
  onNavigate,
}: AdminPageProps) {
  const [tab, setTab] = useState<AdminTab>('content');
  const [email, setEmail] = useState(settings.notificationEmail);
  const [whatsapp, setWhatsapp] = useState(settings.whatsappUrl);
  const [zalo, setZalo] = useState(settings.zaloUrl);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg('');
    setErrorMsg('');

    const waRaw = whatsapp.trim();
    const waClean = sanitizeExternalUrl(waRaw);
    if (waRaw && !waClean) {
      setErrorMsg(tr('admin.invalidUrl', lang));
      return;
    }

    const zaloRaw = zalo.trim();
    const zaloClean = sanitizeExternalUrl(zaloRaw);
    if (zaloRaw && !zaloClean) {
      setErrorMsg(tr('admin.invalidUrl', lang));
      return;
    }

    onSaveSettings({
      notificationEmail: email.trim() || settings.notificationEmail,
      whatsappUrl: waClean,
      zaloUrl: zaloClean,
    });
    setStatusMsg(tr('admin.saved', lang));
  };

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#182241] mb-8">
          {tr('admin.title', lang)}
        </h1>

        <div className="grid lg:grid-cols-[240px_1fr] gap-8 items-start">
          <aside className="border border-[#dfe6ef] rounded-xl p-4 bg-[#f5f7fb]">
            <h2 className="font-display text-[14px] font-semibold text-[#182241] px-3 pb-3 mb-2 border-b border-[#dfe6ef]">
              {tr('admin.cms', lang)}
            </h2>
            <nav className="flex lg:flex-col gap-1" aria-label="Admin sections">
              {(['content', 'records', 'settings'] as AdminTab[]).map((key) => {
                const active = tab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTab(key)}
                    aria-current={active ? 'page' : undefined}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-[13.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#182241] text-white'
                        : 'text-[#4a5a72] hover:bg-white hover:text-[#182241]'
                    }`}
                  >
                    {tr(`admin.${key}`, lang)}
                    {key === 'records' && records.length > 0 && (
                      <span className="ml-2 text-[12px] opacity-80 tabular-nums">({records.length})</span>
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          <div className="border border-[#dfe6ef] rounded-xl p-6 sm:p-8 bg-white min-w-0">
            <div className="mb-6 rounded-lg bg-[#e8eef7] text-[#182241] px-4 py-3 text-[13px] font-medium">
              {tr('admin.banner', lang)}
            </div>

            {tab === 'content' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13.5px] border-collapse">
                  <thead>
                    <tr className="border-b border-[#dfe6ef] text-[#4a5a72]">
                      <th className="py-3 pr-4 font-semibold">{tr('admin.post', lang)}</th>
                      <th className="py-3 px-4 font-semibold whitespace-nowrap">{tr('admin.type', lang)}</th>
                      <th className="py-3 px-4 font-semibold whitespace-nowrap">{tr('admin.date', lang)}</th>
                      <th className="py-3 pl-4 font-semibold whitespace-nowrap">{tr('admin.status', lang)}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eef2f7]">
                    {INSIGHT_POSTS.map((post) => (
                      <tr key={post.id} className="hover:bg-[#f8fafd]">
                        <td className="py-3.5 pr-4 font-medium text-[#182241]">
                          <a
                            href={`#/insights/${post.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(`#/insights/${post.id}`);
                            }}
                            className="hover:text-[#174a85] hover:underline underline-offset-4"
                          >
                            {resolveText(post.title, lang)}
                          </a>
                        </td>
                        <td className="py-3.5 px-4 text-[#4a5a72] whitespace-nowrap">
                          {tr(`insights.${post.type}`, lang)}
                        </td>
                        <td className="py-3.5 px-4 text-[#4a5a72] whitespace-nowrap tabular-nums">
                          {formatLocalizedDate(post.date, lang)}
                        </td>
                        <td className="py-3.5 pl-4 text-[#174a85] font-medium whitespace-nowrap">
                          {tr('admin.published', lang)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'records' && (
              <div>
                {records.length === 0 ? (
                  <p className="text-[14.5px] text-[#4a5a72] py-8">{tr('admin.noRecords', lang)}</p>
                ) : (
                  <>
                    <div className="flex justify-end mb-4">
                      <button
                        type="button"
                        onClick={onClearRecords}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#c9d4e4] text-[12.5px] font-medium text-[#4a5a72] hover:text-red-700 hover:border-red-300 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        {tr('admin.clearRecords', lang)}
                      </button>
                    </div>
                    <div className="divide-y divide-[#dfe6ef] border-t border-b border-[#dfe6ef]">
                      {records.map((rec) => (
                        <article key={rec.id} className="py-4 space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-semibold text-[#182241] text-[14.5px]">
                              {rec.name}{' '}
                              <span className="font-normal text-[#4a5a72]">· {rec.email}</span>
                            </p>
                            <p className="text-[12px] text-[#4a5a72] tabular-nums">
                              {rec.kind} · {new Date(rec.createdAt).toLocaleString()}
                            </p>
                          </div>
                          {(rec.company || rec.phone || rec.programId) && (
                            <p className="text-[13px] text-[#4a5a72]">
                              {[rec.company, rec.phone, rec.programId].filter(Boolean).join(' · ')}
                            </p>
                          )}
                          {rec.message && (
                            <p className="text-[13.5px] text-[#223048] leading-relaxed">{rec.message}</p>
                          )}
                        </article>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {tab === 'settings' && (
              <form onSubmit={handleSave} className="max-w-[560px] space-y-5" noValidate>
                <p className="text-[14px] text-[#4a5a72] leading-relaxed">
                  {tr('admin.settingsLead', lang)}
                </p>

                <div>
                  <label htmlFor="admin-email" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                    {tr('admin.email', lang)}
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-[#c9d4e4] px-3.5 py-2.5 text-[14.5px] text-[#182241] focus:border-[#174a85] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="admin-wa" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                    {tr('admin.whatsapp', lang)}
                  </label>
                  <input
                    id="admin-wa"
                    type="url"
                    placeholder="https://wa.me/65..."
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full rounded-lg border border-[#c9d4e4] px-3.5 py-2.5 text-[14.5px] text-[#182241] focus:border-[#174a85] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="admin-zalo" className="block text-[13px] font-semibold text-[#182241] mb-1.5">
                    {tr('admin.zalo', lang)}
                  </label>
                  <input
                    id="admin-zalo"
                    type="url"
                    placeholder="https://zalo.me/..."
                    value={zalo}
                    onChange={(e) => setZalo(e.target.value)}
                    className="w-full rounded-lg border border-[#c9d4e4] px-3.5 py-2.5 text-[14.5px] text-[#182241] focus:border-[#174a85] focus:outline-none"
                  />
                </div>

                {errorMsg && <p className="text-[13px] text-red-700">{errorMsg}</p>}
                {statusMsg && <p className="text-[13px] text-[#174a85] font-medium">{statusMsg}</p>}

                <button
                  type="submit"
                  className="sglc-btn-official-navy px-7 py-2.5 text-[14.5px] font-normal cursor-pointer"
                >
                  {tr('admin.save', lang)}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
