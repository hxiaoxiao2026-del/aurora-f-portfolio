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
    tone: 'bg-[#8F5D24]',
  },
  {
    id: 'tmall',
    label: { zh: '天猫首月转化率（A810 Pro）', en: 'Tmall Launch Conversion (A810 Pro)' },
    value: '2.76%',
    delta: '+115.63%',
    baselineNote: { zh: '对比 M800 基线 1.28%', en: 'vs. M800 baseline 1.28%' },
    afterPct: 76,
    beforePct: 35,
    tone: 'bg-[#8F5D24]',
  },
  {
    id: 'bounce',
    label: { zh: '详情页跳出率下降（越低越佳）', en: 'PDP Bounce Rate Reduction' },
    value: '49.16%',
    delta: '-18.20%',
    baselineNote: { zh: '对比 M800 基线 60.10%', en: 'vs. M800 baseline 60.10%' },
    afterPct: 62,
    beforePct: 78,
    tone: 'bg-[#111110]',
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
    <div className="mt-9 border border-[#DCD7CC] bg-[#FAF9F6]">
      <div className="grid grid-cols-1 divide-y divide-[#DCD7CC] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left 7 Columns: Architectural Attribution Ledger */}
        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E3DA] pb-3.5">
              <span className="font-mono text-[11px] font-medium tracking-wider text-[#8F5D24]">
                {lang === 'zh'
                  ? '全链路归因图谱 · 从硬件卖点到商业 ROI'
                  : 'ATTRIBUTION LEDGER · SPEC TO COMMERCIAL ROI'}
              </span>
              <span className="font-mono text-[10px] text-[#68645C]">
                {lang === 'zh' ? '切换节点检视明细' : 'SELECT STAGE TO TRACE'}
              </span>
            </div>

            {/* 3 Connected Architectural Nodes */}
            <div className="mt-5 grid grid-cols-1 gap-px border border-[#DCD7CC] bg-[#DCD7CC] sm:grid-cols-3">
              {FLOW_STAGES.map((stage, idx) => {
                const isSelected = stage.id === activeStage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveId(stage.id)}
                    onMouseEnter={() => setActiveId(stage.id)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[90px] w-full flex-col justify-between p-3.5 text-left transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#121210] text-[#F6F4EF]'
                        : 'bg-[#F6F4EF] text-[#111110] hover:bg-[#ECE9E1]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          isSelected ? 'text-[#D4A362]' : 'text-[#8F5D24]'
                        }`}
                      >
                        STEP {stage.step}
                      </span>
                      {idx < FLOW_STAGES.length - 1 && (
                        <ArrowRight
                          className={`hidden h-3 w-3 sm:block ${
                            isSelected ? 'text-[#D4A362]' : 'text-[#68645C]'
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
                        isSelected ? 'text-[#B8B3A9]' : 'text-[#68645C]'
                      }`}
                    >
                      {stage.metric[lang]}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Node Trace Ledger */}
            <motion.div
              key={`${activeStage.id}-${lang}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 grid grid-cols-1 gap-4 border border-[#E7E3DA] bg-[#F6F4EF] p-4 text-xs leading-relaxed sm:grid-cols-3"
            >
              <div>
                <p className="font-mono text-[10px] tracking-wider text-[#68645C]">
                  {lang === 'zh' ? '01 初始痛点' : '01 FRICTION'}
                </p>
                <p className="mt-1.5 text-[#3E3C38]">{activeStage.input[lang]}</p>
              </div>
              <div className="border-t border-[#E7E3DA] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                <p className="font-mono text-[10px] tracking-wider text-[#68645C]">
                  {lang === 'zh' ? '02 操盘机制' : '02 MECHANISM'}
                </p>
                <p className="mt-1.5 text-[#111110]">
                  {activeStage.mechanism[lang]}
                </p>
              </div>
              <div className="border-t border-[#E7E3DA] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                <p className="font-mono text-[10px] tracking-wider text-[#8F5D24]">
                  {lang === 'zh' ? '03 核验结果' : '03 VERIFIED OUTCOME'}
                </p>
                <p className="mt-1.5 font-semibold text-[#111110]">
                  {activeStage.output[lang]}
                </p>
              </div>
            </motion.div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E7E3DA] pt-4 text-xs">
            <span className="text-[#68645C]">
              {lang === 'zh'
                ? '从卖点定义、供应交付到复盘增效的完整闭环'
                : 'Closed-loop craft from positioning and delivery to conversion ROI'}
            </span>
            <button
              type="button"
              onClick={() => onSelectCase(activeStage.caseId)}
              className="inline-flex min-h-[34px] items-center gap-1 border-b border-[#8F5D24]/50 pb-0.5 font-semibold text-[#111110] transition-colors duration-150 hover:border-[#8F5D24] hover:text-[#8F5D24]"
            >
              <span>
                {lang === 'zh' ? '展开对应战役案卷' : 'Open Linked Campaign'}
              </span>
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right 5 Columns: Audited Conversion Comparison Bars */}
        <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[#E7E3DA] pb-3.5">
              <span className="font-mono text-[11px] font-medium tracking-wider text-[#8F5D24]">
                {lang === 'zh'
                  ? '实测 ROI 对比 · A810 Pro 改版'
                  : 'AUDITED ROI · A810 PRO REDESIGN'}
              </span>
              <span className="font-mono text-[10px] text-[#68645C] tabular-nums">
                vs. M800
              </span>
            </div>

            <div className="mt-5 space-y-5">
              {ROI_BARS.map((bar) => (
                <div key={bar.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-[#111110]">
                      {bar.label[lang]}
                    </span>
                    <div className="flex items-baseline gap-2 font-mono tabular-nums">
                      <span className="text-sm font-bold text-[#111110]">
                        {bar.value}
                      </span>
                      <span className="text-[11px] font-semibold text-[#8F5D24]">
                        {bar.delta}
                      </span>
                    </div>
                  </div>

                  <div className="relative mt-2 h-2 w-full overflow-hidden bg-[#ECE9E1]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 bg-[#CFC9BC]"
                      style={{ width: `${bar.beforePct}%` }}
                    />
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{
                        duration: 0.65,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`absolute inset-y-0 left-0 origin-left ${bar.tone}`}
                      style={{ width: `${bar.afterPct}%` }}
                    />
                  </div>

                  <p className="mt-1 font-mono text-[10px] text-[#68645C] tabular-nums">
                    {bar.baselineNote[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-5 border-t border-[#E7E3DA] pt-3.5 font-mono text-[10px] leading-relaxed text-[#68645C]">
            {lang === 'zh'
              ? '数据说明：A810 Pro 详情页改版首月实测对比 M800 基线。'
              : 'Source: A810 Pro launch-month PDP results vs. M800 baseline.'}
          </p>
        </div>
      </div>
    </div>
  );
}
