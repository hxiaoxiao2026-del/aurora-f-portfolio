import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import type { Lang } from '../data/dossierData';

interface CreativeRoiSchematicProps {
  lang: Lang;
  onSelectCase: (caseId: string) => void;
}

interface FlowStage {
  id: string;
  step: string;
  caseId: string;
  title: { zh: string; en: string };
  metric: { zh: string; en: string };
  input: { zh: string; en: string };
  mechanism: { zh: string; en: string };
  output: { zh: string; en: string };
}

const FLOW_STAGES: FlowStage[] = [
  {
    id: 'stage-visual',
    step: '01',
    caseId: '70mai-a810-m800',
    title: { zh: '卖点转译与全球视觉', en: 'Messaging & Global Visuals' },
    metric: { zh: '11 款 S 级 · 103 张 KV', en: '11 S-Tier · 103 KVs' },
    input: {
      zh: '4K / 双摄 / 传感参数高度同质化，难撑旗舰溢价',
      en: 'Commoditized 4K/sensor specs unable to defend flagship pricing',
    },
    mechanism: {
      zh: '5 秒利益点切割 + 发布会巨幕/东南亚欧洲 OOH 统一规范 + 大师跨界',
      en: '5s value split + flagship keynote & SEA/EU OOH standards + creator films',
    },
    output: {
      zh: 'A810 摄影合作 6,000万+ PV · M800《云南》400万+ PV',
      en: '60M+ PV (A810) & 4M+ PV (M800) co-branded reach',
    },
  },
  {
    id: 'stage-delivery',
    step: '02',
    caseId: 'xiaomi-bw500',
    title: { zh: '供应商风控与资产复用', en: 'Vendor Failover & Reuse' },
    metric: { zh: '300万+ · 10+ 供应商', en: '3M+ Budget · 10+ Vendors' },
    input: {
      zh: '4 品并发、上市前移 1 个月、双旗舰仅 1.3× 旧款预算',
      en: '4 concurrent SKUs, 1-month pull-in & 1.3x twin-flagship budget cap',
    },
    mechanism: {
      zh: '模块化 3D 分层复用 + 高优先级供应商熔断换商 + 直连小米审核',
      en: 'Modular 3D reuse + circuit-breaker Tier-1 vendor switch + direct audit QA',
    },
    output: {
      zh: '门铃 4/4Pro 提前 1 月双发 · BW500 国内与 Global 一次过审',
      en: 'Doorbell 4/4Pro shipped 1 mo early · BW500 CN+Global first-pass sign-off',
    },
  },
  {
    id: 'stage-roi',
    step: '03',
    caseId: '70mai-a810-m800',
    title: { zh: '六维复盘与转化归因', en: 'Post-Mortem & ROI Loop' },
    metric: { zh: '京东转化 +269.85%', en: '+269.85% JD Lift' },
    input: {
      zh: '网盘外链验证难、海外实测双录预期差、双口径报价混杂',
      en: 'Cloud-link proof friction, dual-cam expectation gap & split SKU quotes',
    },
    mechanism: {
      zh: '「能演示 vs 能承诺」六维复盘 + 透明规格卡 + Meltwater 舆情月度归因',
      en: '6-dim friction audit + transparent bundle cards + Meltwater monthly SOV',
    },
    output: {
      zh: 'A810 Pro 首月京东 5.03%（+269.85%）、天猫 2.76%（+115.63%）、跳出 -18.20%',
      en: 'A810 Pro launch JD 5.03% (+269.85%), Tmall 2.76% (+115.63%), bounce -18.20%',
    },
  },
];

const ROI_BARS = [
  {
    id: 'jd',
    label: { zh: '京东首月转化率（A810 Pro）', en: 'JD Launch Conversion (A810 Pro)' },
    value: '5.03%',
    delta: '+269.85%',
    baselineNote: { zh: '对比 M800 基线 1.36%', en: 'vs. M800 baseline 1.36%' },
    afterPct: 92,
    beforePct: 25,
    tone: 'bg-[#1D3B66]',
  },
  {
    id: 'tmall',
    label: { zh: '天猫首月转化率（A810 Pro）', en: 'Tmall Launch Conversion (A810 Pro)' },
    value: '2.76%',
    delta: '+115.63%',
    baselineNote: { zh: '对比 M800 基线 1.28%', en: 'vs. M800 baseline 1.28%' },
    afterPct: 76,
    beforePct: 35,
    tone: 'bg-[#1D3B66]',
  },
  {
    id: 'bounce',
    label: { zh: '详情页跳出率下降（越低越佳）', en: 'PDP Bounce Rate Reduction' },
    value: '49.16%',
    delta: '-18.20%',
    baselineNote: { zh: '对比 M800 基线 60.10%', en: 'vs. M800 baseline 60.10%' },
    afterPct: 62,
    beforePct: 78,
    tone: 'bg-[#0C0D10]',
  },
];

export function CreativeRoiSchematic({
  lang,
  onSelectCase,
}: CreativeRoiSchematicProps) {
  const [activeId, setActiveId] = useState<string>(FLOW_STAGES[2].id);
  const activeStage =
    FLOW_STAGES.find((stage) => stage.id === activeId) ?? FLOW_STAGES[0];

  return (
    <div className="sunken-blueprint mt-8 p-2.5 sm:p-3">
      <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-12">
        {/* Left 7 Columns: Trakyo-Inspired Stepped Attribution Chain */}
        <div className="editorial-card-lift flex flex-col justify-between border border-[#DFDDD6] bg-[#F9F8F5] p-5 sm:p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE8E1] pb-3">
              <span className="font-mono text-[11px] font-medium tracking-wider text-[#1D3B66]">
                {lang === 'zh'
                  ? '全链路归因图谱 · 从硬件卖点到商业 ROI'
                  : 'ATTRIBUTION BLUEPRINT · SPEC TO COMMERCIAL ROI'}
              </span>
              <span className="font-mono text-[10px] text-[#5A5955]">
                {lang === 'zh' ? '点击节点切换链路明细' : 'SELECT STAGE TO TRACE'}
              </span>
            </div>

            {/* 3 Connected Interactive Nodes */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {FLOW_STAGES.map((stage, idx) => {
                const isSelected = stage.id === activeStage.id;
                return (
                  <div key={stage.id} className="relative flex items-stretch">
                    <button
                      type="button"
                      onClick={() => setActiveId(stage.id)}
                      onMouseEnter={() => setActiveId(stage.id)}
                      aria-pressed={isSelected}
                      className={`flex min-h-[86px] w-full flex-col justify-between border p-3 text-left transition-colors duration-150 ${
                        isSelected
                          ? 'border-[#1D3B66] bg-[#0C0D10] text-[#F9F8F5]'
                          : 'border-[#DFDDD6] bg-[#F1EFEA]/65 text-[#0C0D10] hover:border-[#1D3B66]/60 hover:bg-[#F9F8F5]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[10px] tabular-nums ${
                            isSelected ? 'text-[#C0D9E0]' : 'text-[#1D3B66]'
                          }`}
                        >
                          STEP {stage.step}
                        </span>
                        {idx < FLOW_STAGES.length - 1 && (
                          <ArrowRight
                            className={`hidden h-3 w-3 sm:block ${
                              isSelected ? 'text-[#C0D9E0]' : 'text-[#5A5955]'
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="mt-1.5 text-xs font-bold leading-snug">
                        {stage.title[lang]}
                      </p>
                      <p
                        className={`mt-1 font-mono text-[10px] tabular-nums ${
                          isSelected ? 'text-[#94A3B8]' : 'text-[#5A5955]'
                        }`}
                      >
                        {stage.metric[lang]}
                      </p>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Active Node Trace Ledger */}
            <motion.div
              key={`${activeStage.id}-${lang}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 grid grid-cols-1 gap-3 border border-[#DFDDD6] bg-[#F1EFEA]/60 p-4 text-xs leading-relaxed sm:grid-cols-3"
            >
              <div>
                <p className="font-mono text-[10px] tracking-wider text-[#5A5955]">
                  {lang === 'zh' ? '01 初始痛点' : '01 FRICTION'}
                </p>
                <p className="mt-1 text-[#35363A]">{activeStage.input[lang]}</p>
              </div>
              <div className="border-t border-[#DFDDD6] pt-2.5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3">
                <p className="font-mono text-[10px] tracking-wider text-[#5A5955]">
                  {lang === 'zh' ? '02 操盘机制' : '02 MECHANISM'}
                </p>
                <p className="mt-1 text-[#0C0D10]">
                  {activeStage.mechanism[lang]}
                </p>
              </div>
              <div className="border-t border-[#DFDDD6] pt-2.5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3">
                <p className="font-mono text-[10px] tracking-wider text-[#1D3B66]">
                  {lang === 'zh' ? '03 核验结果' : '03 VERIFIED OUTCOME'}
                </p>
                <p className="mt-1 font-semibold text-[#1D3B66]">
                  {activeStage.output[lang]}
                </p>
              </div>
            </motion.div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE8E1] pt-3 text-xs">
            <span className="text-[#5A5955]">
              {lang === 'zh'
                ? '从卖点定义、供应交付到复盘增效的完整商业闭环'
                : 'Closed-loop workflow from positioning and delivery to conversion ROI'}
            </span>
            <button
              type="button"
              onClick={() => onSelectCase(activeStage.caseId)}
              className="inline-flex min-h-[34px] items-center gap-1 font-semibold text-[#1D3B66] transition-colors duration-150 hover:text-[#0C0D10] hover:underline"
            >
              <span>
                {lang === 'zh' ? '展开对应战役案卷' : 'Open Linked Campaign'}
              </span>
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right 5 Columns: Trakyo-Inspired Segmented Commercial Proof Bars */}
        <div className="editorial-card-lift flex flex-col justify-between border border-[#DFDDD6] bg-[#F9F8F5] p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[#EAE8E1] pb-3">
              <span className="font-mono text-[11px] font-medium tracking-wider text-[#1D3B66]">
                {lang === 'zh'
                  ? '实测 ROI 对比 · A810 Pro 改版'
                  : 'AUDITED ROI · A810 PRO REDESIGN'}
              </span>
              <span className="font-mono text-[10px] text-[#5A5955] tabular-nums">
                vs. M800
              </span>
            </div>

            <div className="mt-4 space-y-4">
              {ROI_BARS.map((bar) => (
                <div key={bar.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-[#0C0D10]">
                      {bar.label[lang]}
                    </span>
                    <div className="flex items-baseline gap-2 font-mono tabular-nums">
                      <span className="text-sm font-bold text-[#0C0D10]">
                        {bar.value}
                      </span>
                      <span className="text-[11px] font-semibold text-[#1D3B66]">
                        {bar.delta}
                      </span>
                    </div>
                  </div>

                  {/* Dual-Layer Precision Comparison Rail */}
                  <div className="relative mt-2 h-2.5 w-full overflow-hidden bg-[#EAE8E1]">
                    {/* Baseline marker rail */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 bg-[#CFCBC2]"
                      style={{ width: `${bar.beforePct}%` }}
                    />
                    {/* Audited Outcome bar */}
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{
                        duration: 0.7,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`absolute inset-y-0 left-0 origin-left ${bar.tone}`}
                      style={{ width: `${bar.afterPct}%` }}
                    />
                  </div>

                  <p className="mt-1 font-mono text-[10px] text-[#5A5955] tabular-nums">
                    {bar.baselineNote[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-4 border-t border-[#EAE8E1] pt-3 font-mono text-[10px] leading-relaxed text-[#5A5955]">
            {lang === 'zh'
              ? '数据说明：A810 Pro 详情页改版首月实测对比 M800 基线。'
              : 'Source: A810 Pro launch-month PDP results vs. M800 baseline.'}
          </p>
        </div>
      </div>
    </div>
  );
}
