import { useState, type FormEvent } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
} from 'lucide-react';
import {
  CONTACT_INFO,
  EVIDENCE_ARCHIVE,
  PORTFOLIO_URLS,
  UI_COPY,
  type Lang,
} from '../data/dossierData';
import { SafeImage } from './SafeImage';

interface ContactArchiveSectionProps {
  lang: Lang;
}

export function ContactArchiveSection({ lang }: ContactArchiveSectionProps) {
  const [copiedField, setCopiedField] = useState<'wechat' | 'email' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleCopy = async (value: string, field: 'wechat' | 'email') => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = value;
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((curr) => (curr === field ? null : curr));
      }, 2000);
    } catch {
      setCopiedField(field);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = senderName.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setFormError(
        lang === 'zh'
          ? '请先填写您的称呼与面谈/沟通说明。'
          : 'Please enter your name and interview details.'
      );
      setFormSubmitted(false);
      return;
    }

    setFormError('');
    const subject = encodeURIComponent(
      lang === 'zh'
        ? `【面谈邀请】品牌创意与整合营销沟通 — ${trimmedName}${senderOrg.trim() ? `（${senderOrg.trim()}）` : ''}`
        : `[Interview Inquiry] Brand & Creative Marketing — ${trimmedName}${senderOrg.trim() ? ` (${senderOrg.trim()})` : ''}`
    );
    const body = encodeURIComponent(
      `${lang === 'zh' ? '称呼' : 'Name'}: ${trimmedName}\n` +
        `${lang === 'zh' ? '公司/团队' : 'Team / Org'}: ${senderOrg.trim() || '-'}\n\n` +
        `${trimmedMessage}\n`
    );

    const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    window.location.href = mailtoHref;
    setFormSubmitted(true);
  };

  return (
    <section
      id="archive"
      className="bg-[#F1EFEA] pt-16 pb-12 sm:pt-24 sm:pb-16"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Part 1: Archival Evidence Catalog Index */}
        <div>
          <div className="flex flex-wrap items-center justify-end gap-4 border-b border-[#DFDDD6] pb-4">
            <a
              href={PORTFOLIO_URLS.home}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 border-b border-[#1D3B66]/40 pb-0.5 text-xs font-semibold text-[#1D3B66] transition-colors duration-150 hover:border-[#0C0D10] hover:text-[#0C0D10] whitespace-nowrap shrink-0"
            >
              <span>
                {lang === 'zh'
                  ? '打开完整作品集首页'
                  : 'Visit Full Portfolio Homepage'}
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EVIDENCE_ARCHIVE.map((entry, idx) => (
              <a
                key={entry.url}
                href={entry.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between border border-[#DFDDD6] bg-[#F9F8F5] transition-colors duration-150 hover:border-[#1D3B66]"
              >
                <div>
                  <SafeImage
                    src={entry.previewImage}
                    alt={entry.title[lang]}
                    fallbackTag={entry.title.en}
                    tone="dark"
                    containerClassName="aspect-[16/9] w-full"
                    className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                      entry.imagePosition === 'top' ? 'object-top' : 'object-center'
                    }`}
                  />
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-wider text-[#1D3B66] tabular-nums">
                        ACC. 0{idx + 1}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#5A5955] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D3B66]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold text-[#0C0D10]">
                      {entry.title[lang]}
                    </h3>
                  </div>
                </div>

                <div className="border-t border-[#EAE8E1] px-4 py-2.5 font-mono text-[11px] text-[#5A5955]">
                  {entry.countNote[lang]}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Part 2: Obsidian Studio Contact Panel (Bookending the MeltKit Screening Room) */}
        <div
          id="contact"
          className="mt-16 overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#0B0B0D] text-[#F4F4F4] shadow-[0_28px_60px_-24px_rgba(12,13,16,0.45)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Quick One-Tap Contact Channels */}
            <div className="flex flex-col justify-between border-b border-white/[0.08] p-6 sm:p-9 lg:col-span-6 lg:border-r lg:border-b-0">
              <div>
                <p className="font-mono text-xs tracking-wider text-white/50">
                  {UI_COPY.sections.contactKicker[lang]}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.2] tracking-tight text-white sm:text-[34px]">
                  {UI_COPY.sections.contactTitle[lang]}
                </h2>
                <p className="mt-3.5 text-sm leading-[1.8] text-white/60">
                  {UI_COPY.sections.contactSubtitle[lang]}
                </p>
              </div>

              <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {/* Phone */}
                <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-white/45">
                      {lang === 'zh' ? '移动电话' : 'MOBILE PHONE'}
                    </p>
                    <p className="mt-1 font-mono text-sm font-medium text-white tabular-nums">
                      {CONTACT_INFO.phone}
                    </p>
                  </div>
                  <a
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.04] px-4 text-xs font-medium text-white transition-colors duration-150 hover:border-white/40 hover:bg-white/[0.12] whitespace-nowrap shrink-0"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'zh' ? '直接拨号' : 'Call'}</span>
                  </a>
                </div>

                {/* WeChat */}
                <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-white/45">
                      {lang === 'zh' ? '微信号' : 'WECHAT ID'}
                    </p>
                    <p className="mt-1 font-mono text-sm font-medium text-white tabular-nums">
                      {CONTACT_INFO.wechat}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_INFO.wechat, 'wechat')}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.04] px-4 text-xs font-medium text-white transition-colors duration-150 hover:border-white/40 hover:bg-white/[0.12] whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'wechat' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'zh' ? '已复制' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{lang === 'zh' ? '复制微信号' : 'Copy ID'}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Email */}
                <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-wider text-white/45">
                      {lang === 'zh' ? '电子邮箱' : 'EMAIL ADDRESS'}
                    </p>
                    <p className="mt-1 truncate font-mono text-sm font-medium text-white">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.04] px-3.5 text-xs font-medium text-white transition-colors duration-150 hover:border-white/40 hover:bg-white/[0.12] whitespace-nowrap shrink-0"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{lang === 'zh' ? '已复制' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{lang === 'zh' ? '复制' : 'Copy'}</span>
                        </>
                      )}
                    </button>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#F4F4F4] px-4 text-xs font-semibold text-[#0B0B0D] transition-colors duration-150 hover:bg-[#DFDFDF] whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'zh' ? '发信' : 'Email'}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Architectural Interview Inquiry Form */}
            <div className="p-6 sm:p-9 lg:col-span-6">
              <h3 className="font-serif text-xl font-medium text-white">
                {lang === 'zh'
                  ? '发送面谈邀请 / 合作沟通留言'
                  : 'Send Interview or Collaboration Inquiry'}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/55">
                {lang === 'zh'
                  ? '填写后将自动生成预填好主题与正文的邮件，唤起本地邮件应用由您确认发送。'
                  : 'Generates a pre-filled email in your default mail client for quick confirmation.'}
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="recruiter-name"
                      className="block font-mono text-[11px] tracking-wide text-white/70"
                    >
                      {lang === 'zh' ? '您的称呼 *' : 'YOUR NAME *'}
                    </label>
                    <input
                      id="recruiter-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={
                        lang === 'zh'
                          ? '如：张先生 / 品牌与市场招聘团队'
                          : 'e.g. Alex / Brand & Talent Team'
                      }
                      className="mt-2 h-11 w-full rounded-[14px] border border-white/[0.1] bg-[#16161A] px-3.5 text-sm text-white placeholder:text-white/35 focus:border-white/40 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="recruiter-org"
                      className="block font-mono text-[11px] tracking-wide text-white/70"
                    >
                      {lang === 'zh'
                        ? '公司 / 团队（选填）'
                        : 'COMPANY / TEAM (OPTIONAL)'}
                    </label>
                    <input
                      id="recruiter-org"
                      type="text"
                      value={senderOrg}
                      onChange={(e) => setSenderOrg(e.target.value)}
                      placeholder={
                        lang === 'zh'
                          ? '如：全球品牌营销部 / 市场创意中心'
                          : 'e.g. Global Brand & Creative Marketing'
                      }
                      className="mt-2 h-11 w-full rounded-[14px] border border-white/[0.1] bg-[#16161A] px-3.5 text-sm text-white placeholder:text-white/35 focus:border-white/40 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="recruiter-msg"
                    className="block font-mono text-[11px] tracking-wide text-white/70"
                  >
                    {lang === 'zh'
                      ? '面谈时间或想进一步了解的案例 *'
                      : 'INTERVIEW SLOT OR TOPICS *'}
                  </label>
                  <textarea
                    id="recruiter-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === 'zh'
                        ? '请填写建议面谈时间、形式（线上/线下）或希望重点沟通的项目细节…'
                        : 'Share suggested time, format, or specific campaigns to walk through...'
                    }
                    className="mt-2 w-full rounded-[14px] border border-white/[0.1] bg-[#16161A] p-3.5 text-sm text-white placeholder:text-white/35 focus:border-white/40 focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#FCA5A5]">
                    {formError}
                  </p>
                )}
                {formSubmitted && (
                  <p className="text-xs font-medium text-white/75">
                    {lang === 'zh'
                      ? '已尝试唤起邮件客户端；若未自动打开，请点击左侧「复制」按钮直接发送至 2464686132@qq.com。'
                      : 'Mail client opened. If it did not launch, copy 2464686132@qq.com directly from the left panel.'}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#F4F4F4] px-6 py-2.5 text-sm font-semibold text-[#0B0B0D] transition-colors duration-150 hover:bg-[#DFDFDF] sm:w-auto"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'zh'
                      ? '通过邮件发送邀约'
                      : 'Compose Interview Email'}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Quiet Editorial Colophon Footer */}
        <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#DFDDD6] pt-6 text-xs text-[#5A5955]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-serif text-sm font-semibold text-[#0C0D10]">
              Aurora · 黄友情
            </span>
            <span aria-hidden="true">·</span>
            <span>{CONTACT_INFO.location[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>
              {lang === 'zh'
                ? '消费科技品牌与产品营销创意作品集'
                : 'Consumer Tech Brand & Creative Marketing Portfolio'}
            </span>
          </div>

          <a
            href="#top"
            className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[#0C0D10] transition-colors duration-150 hover:text-[#1D3B66] whitespace-nowrap shrink-0"
          >
            <span>{lang === 'zh' ? '返回顶部' : 'Back to Top'}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </section>
  );
}
