import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {
  CONTACT_INFO,
  EVIDENCE_ARCHIVE,
  PORTFOLIO_URLS,
  type Lang,
} from '../data/dossierData';
import { SafeImage } from './SafeImage';

interface ContactArchiveSectionProps {
  lang: Lang;
}

export function ContactArchiveSection({ lang }: ContactArchiveSectionProps) {
  const [copiedField, setCopiedField] = useState<'wechat' | 'email' | null>(
    null
  );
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
        ? `【面谈邀请】创意经理 · 全球上市创意物料与创意生产管理 — ${trimmedName}${senderOrg.trim() ? `（${senderOrg.trim()}）` : ''}`
        : `[Interview Inquiry] Creative Manager · Global Launch Creatives & Production — ${trimmedName}${senderOrg.trim() ? ` (${senderOrg.trim()})` : ''}`
    );
    const body = encodeURIComponent(
      `${lang === 'zh' ? '称呼' : 'Name'}: ${trimmedName}\n` +
        `${lang === 'zh' ? '公司/团队' : 'Team / Org'}: ${senderOrg.trim() || '-'}\n\n` +
        `${trimmedMessage}\n`
    );

    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    setFormSubmitted(true);
  };

  return (
    <section
      id="archive"
      className="gallery-mist-footer border-t border-[#E6EDF6] pt-14 pb-12 sm:pt-20 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Part 1: Archival Evidence Catalog (Header text intentionally kept omitted per user instruction) */}
        <div>
          <div className="flex flex-wrap items-center justify-end gap-4 border-b border-[#DCE6F5] pb-4">
            <a
              href={PORTFOLIO_URLS.home}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white px-4 text-xs font-semibold text-[#1449B8] transition-colors duration-200 hover:border-[#1449B8] hover:bg-[#1449B8] hover:text-white active:scale-95 whitespace-nowrap shrink-0"
            >
              <span>
                {lang === 'zh'
                  ? '打开完整作品集首页'
                  : 'Visit Full Portfolio Homepage'}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EVIDENCE_ARCHIVE.map((entry, idx) => (
              <a
                key={entry.url}
                href={entry.url}
                target="_blank"
                rel="noopener noreferrer"
                className="gallery-card gallery-card-hover group flex flex-col justify-between overflow-hidden rounded-[24px] p-3.5"
              >
                <div>
                  <div
                    className={`overflow-hidden rounded-[16px] border border-[#E6EDF6] ${
                      entry.imageBgClass ?? 'bg-[#F7FAFF]'
                    }`}
                  >
                    <SafeImage
                      src={entry.previewImage}
                      alt={entry.title[lang]}
                      fallbackTag={entry.title.en}
                      tone="light"
                      containerClassName={`aspect-[16/9] w-full ${
                        entry.imageBgClass ?? ''
                      }`}
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                        entry.imageFit === 'contain'
                          ? 'object-contain object-center'
                          : `object-cover ${
                              entry.imagePosition === 'top'
                                ? 'object-top'
                                : 'object-center'
                            }`
                      }`}
                    />
                  </div>
                  <div className="px-1.5 pt-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] font-semibold text-[#D4830A] tabular-nums">
                        0{idx + 1}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#7D889B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1449B8]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-1 text-[14.5px] font-bold text-[#12151C]">
                      {entry.title[lang]}
                    </h3>
                  </div>
                </div>

                <div className="mt-3 border-t border-[#E6EDF6] px-1.5 pt-2.5 font-mono text-[11px] text-[#7D889B]">
                  {entry.countNote[lang]}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Part 2: Light Editorial Gallery Contact Stage */}
        <div
          id="contact"
          className="gallery-card mt-14 scroll-mt-[82px] overflow-hidden rounded-[32px] border-[#DCE6F5]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 6 Cols: Direct Contact Channels */}
            <div className="flex flex-col justify-between border-b border-[#E6EDF6] p-6 sm:p-10 lg:col-span-6 lg:border-r lg:border-b-0">
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[#1449B8] uppercase tabular-nums">
                  06 · DIRECT CONTACT
                </p>
                <h2 className="mt-2.5 text-[clamp(1.65rem,2.8vw,2.3rem)] font-extrabold leading-[1.2] tracking-[-0.03em] text-[#12151C]">
                  {lang === 'zh' ? (
                    <>
                      预约面谈：
                      <span className="text-[#D4830A]">全球上市物料与生产管理</span>
                    </>
                  ) : (
                    <>
                      Direct Inquiry:{' '}
                      <span className="text-[#D4830A]">Global Launch & Production</span>
                    </>
                  )}
                </h2>
                <p className="mt-3 text-[14.5px] leading-[1.74] text-[#525D70]">
                  {lang === 'zh'
                    ? '常驻上海（可出差、支持全球发布），英语可作工作语言。结案报告、供应商比价表、多轮验收评分表与投放数据原档均可按需提供，供面试前核验。'
                    : 'Based in Shanghai (open to travel & global launches; working English). Full post-mortems, vendor bid sheets, QA scorecards, and campaign data are available upon request.'}
                </p>
              </div>

              <div className="mt-8 divide-y divide-[#E6EDF6] border-y border-[#E6EDF6]">
                {/* Phone */}
                <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div>
                    <p className="font-mono text-[10.5px] font-semibold tracking-wider text-[#7D889B] uppercase">
                      {lang === 'zh' ? '移动电话' : 'MOBILE PHONE'}
                    </p>
                    <p className="mt-1 font-mono text-sm font-bold text-[#12151C] tabular-nums">
                      {CONTACT_INFO.phone}
                    </p>
                  </div>
                  <a
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F7FAFF] px-4 text-xs font-semibold text-[#1449B8] transition-colors duration-200 hover:border-[#1449B8] hover:bg-[#1449B8] hover:text-white active:scale-95 whitespace-nowrap shrink-0"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'zh' ? '直接拨号' : 'Call'}</span>
                  </a>
                </div>

                {/* WeChat */}
                <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div>
                    <p className="font-mono text-[10.5px] font-semibold tracking-wider text-[#7D889B] uppercase">
                      {lang === 'zh' ? '微信号' : 'WECHAT ID'}
                    </p>
                    <p className="mt-1 font-mono text-sm font-bold text-[#12151C] tabular-nums">
                      {CONTACT_INFO.wechat}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_INFO.wechat, 'wechat')}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F7FAFF] px-4 text-xs font-semibold text-[#1449B8] transition-colors duration-200 hover:border-[#1449B8] hover:bg-[#1449B8] hover:text-white active:scale-95 whitespace-nowrap shrink-0"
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
                    <p className="font-mono text-[10.5px] font-semibold tracking-wider text-[#7D889B] uppercase">
                      {lang === 'zh' ? '电子邮箱' : 'EMAIL ADDRESS'}
                    </p>
                    <p className="mt-1 truncate font-mono text-sm font-bold text-[#12151C]">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F7FAFF] px-3.5 text-xs font-semibold text-[#12151C] transition-colors duration-200 hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95 whitespace-nowrap shrink-0"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#1449B8]" aria-hidden="true" />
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
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#12151C] px-4 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#1449B8] active:scale-95 whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'zh' ? '发信' : 'Email'}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 6 Cols: Inquiry Form with Signature .tactile-capsule + .tactile-orb Submit */}
            <div className="bg-[#F7FAFF]/60 p-6 sm:p-10 lg:col-span-6">
              <h3 className="text-xl font-extrabold tracking-[-0.02em] text-[#12151C]">
                {lang === 'zh'
                  ? '发送面谈邀请 / 岗位沟通留言'
                  : 'Send Interview or Role Inquiry'}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#525D70]">
                {lang === 'zh'
                  ? '填写后将自动生成预填好主题与正文的邮件，唤起本地邮件应用由您确认发送。'
                  : 'Generates a pre-filled email in your default mail client for quick confirmation.'}
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="recruiter-name"
                      className="block font-mono text-[11px] font-semibold tracking-wide text-[#525D70]"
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
                      className="mt-1.5 h-11 w-full rounded-[14px] border border-[#DCE6F5] bg-white px-3.5 text-sm text-[#12151C] placeholder:text-[#7D889B] focus:border-[#1449B8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="recruiter-org"
                      className="block font-mono text-[11px] font-semibold tracking-wide text-[#525D70]"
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
                          ? '如：全球品牌营销部 / 创意中心'
                          : 'e.g. Global Brand & Creative Studio'
                      }
                      className="mt-1.5 h-11 w-full rounded-[14px] border border-[#DCE6F5] bg-white px-3.5 text-sm text-[#12151C] placeholder:text-[#7D889B] focus:border-[#1449B8] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="recruiter-msg"
                    className="block font-mono text-[11px] font-semibold tracking-wide text-[#525D70]"
                  >
                    {lang === 'zh'
                      ? '面谈时间或想进一步了解的物料/案例 *'
                      : 'INTERVIEW SLOT OR TOPICS *'}
                  </label>
                  <textarea
                    id="recruiter-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === 'zh'
                        ? '请填写建议面谈时间、形式（线上/线下）或希望重点沟通的上市创意案例…'
                        : 'Share suggested time, format, or specific launch campaigns to walk through...'
                    }
                    className="mt-1.5 w-full rounded-[14px] border border-[#DCE6F5] bg-white p-3.5 text-sm text-[#12151C] placeholder:text-[#7D889B] focus:border-[#1449B8] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-semibold text-[#DC2626]">
                    {formError}
                  </p>
                )}
                {formSubmitted && (
                  <p className="text-xs font-semibold text-[#1449B8]">
                    {lang === 'zh'
                      ? '已尝试唤起邮件客户端；若未自动打开，请点击左侧「复制」按钮直接发送至 2464686132@qq.com。'
                      : 'Mail client opened. If it did not launch, copy 2464686132@qq.com directly from the left panel.'}
                  </p>
                )}

                {/* Signature Glass-Ceramic Tactile Capsule Submit CTA (Site-Wide Core CTA #3) */}
                <button
                  type="submit"
                  className="tactile-capsule inline-flex min-h-[50px] w-full items-center justify-center gap-3 rounded-full py-1.5 pr-6 pl-2 text-sm font-bold text-[#12151C] sm:w-auto"
                >
                  <span className="tactile-orb flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white">
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    {lang === 'zh'
                      ? '通过邮件发送面谈邀约'
                      : 'Compose Interview Email'}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Quiet Editorial Colophon Footer */}
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE6F5] pt-6 text-xs text-[#525D70]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-bold text-[#12151C]">Aurora · 黄友情</span>
            <span aria-hidden="true" className="text-[#C8D8EE]">
              ·
            </span>
            <span>{CONTACT_INFO.location[lang]}</span>
            <span aria-hidden="true" className="text-[#C8D8EE]">
              ·
            </span>
            <span>
              {lang === 'zh'
                ? '应聘方向：创意经理 · 全球上市创意物料与创意生产管理'
                : 'Target Role: Creative Manager · Global Launch Creatives & Production Management'}
            </span>
          </div>

          <span className="font-mono text-[11px] text-[#7D889B] tabular-nums">
            LIGHT EDITORIAL GALLERY · 2026
          </span>
        </footer>
      </div>
    </section>
  );
}
