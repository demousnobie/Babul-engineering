import { useState, type Dispatch, type SetStateAction } from 'react';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Loader2,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  formatBDT,
  type BoqInput,
  type BoqModules,
  type BoqResult,
  type FinishTier,
} from '../utils/engineeringLogic';
import type { Lang } from '../data/siteData';

interface CostEstimatorSectionProps {
  lang: Lang;
  boqInput: BoqInput;
  setBoqInput: Dispatch<SetStateAction<BoqInput>>;
  boqResult: BoqResult;
  onAttachEstimateToContact: () => void;
}

const TIER_SPECS: Array<{
  id: FinishTier;
  titleEn: string;
  titleBn: string;
  specEn: string;
  specBn: string;
}> = [
  {
    id: 'economy',
    titleEn: 'Essential Grade',
    titleBn: 'এসেনশিয়াল গ্রেড',
    specEn: '60-grade rebar, standard porcelain tiles, Thai aluminum & washable emulsion.',
    specBn: '৬০-গ্রেড রড, স্ট্যান্ডার্ড পোরসেলিন টাইলস, থাই অ্যালুমিনিয়াম ও ইমালশন পেইন্ট।',
  },
  {
    id: 'standard',
    titleEn: 'Signature Grade',
    titleBn: 'সিগনেচার গ্রেড',
    specEn: 'Mirror-polish tiles, heavy aluminum sections, SS 304 railings & concealed MEP.',
    specBn: 'মিরর-পলিশ টাইলস, হেভি অ্যালুমিনিয়াম, এসএস ৩০৪ রেলিং ও কনসিল্ড এমইপি।',
  },
  {
    id: 'luxury',
    titleEn: 'Architectural Luxury',
    titleBn: 'আর্কিটেকচারাল লাক্সারি',
    specEn: 'Italian marble/granite, thermal-break glazing, smart lighting & designer finishes.',
    specBn: 'ইতালীয় মার্বেল-গ্রানাইট, থার্মাল-ব্রেক গ্লাস, স্মার্ট লাইটিং ও প্রিমিয়াম ফিনিশ।',
  },
];

const MODULE_LABELS: Array<{
  key: keyof BoqModules;
  labelEn: string;
  labelBn: string;
}> = [
  { key: 'structure', labelEn: 'Civil Structure & Supervision', labelBn: 'সিভিল স্ট্রাকচার ও সুপারভিশন' },
  { key: 'interior', labelEn: 'Tiles, Marble, Paint & Interior', labelBn: 'টাইলস, মার্বেল, পেইন্ট ও ইন্টেরিয়র' },
  { key: 'aluminumGlass', labelEn: 'Aluminum & Tempered Glass', labelBn: 'অ্যালুমিনিয়াম ও সেফটি গ্লাস' },
  { key: 'mep', labelEn: 'Electrical, Smart Home & Plumbing', labelBn: 'ইলেকট্রিক্যাল ও প্লাম্বিং (MEP)' },
  { key: 'ssMsGrill', labelEn: 'SS 304 Railings & MS Fabrication', labelBn: 'এসএস রেলিং ও এমএস ফ্যাব্রিকেশন' },
];

type OutputTab = 'breakdown' | 'materials' | 'milestones' | 'advisor';

interface GroundingSource {
  uri: string;
  title?: string;
}

export function CostEstimatorSection({
  lang,
  boqInput,
  setBoqInput,
  boqResult,
  onAttachEstimateToContact,
}: CostEstimatorSectionProps) {
  const isBn = lang === 'bn';
  const [outputTab, setOutputTab] = useState<OutputTab>('breakdown');

  // Feasibility & Market Advisor Desk state
  const [advisorMode, setAdvisorMode] = useState<'estimation' | 'market' | 'strategy'>('estimation');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [sources, setSources] = useState<GroundingSource[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleToggleModule = (key: keyof BoqModules) => {
    setBoqInput((prev) => ({
      ...prev,
      modules: {
        ...prev.modules,
        [key]: !prev.modules[key],
      },
    }));
  };

  const handleResetEstimator = () => {
    setBoqInput({
      areaPerFloorSqft: 1500,
      floors: 2,
      tier: 'standard',
      modules: {
        structure: true,
        interior: true,
        aluminumGlass: true,
        mep: true,
        ssMsGrill: true,
      },
      marginPercent: 15,
      sakibIncentivePercent: 10,
    });
  };

  const handleAskAdvisor = async (presetPrompt?: string, modeOverride?: 'estimation' | 'market' | 'strategy') => {
    const queryText = (presetPrompt ?? question).trim();
    if (!queryText) return;

    const chosenMode = modeOverride ?? advisorMode;
    if (presetPrompt) setQuestion(presetPrompt);
    if (modeOverride) setAdvisorMode(modeOverride);

    setLoading(true);
    setErrorMsg('');

    try {
      const enabledScopes = boqResult.lineItems
        .filter((l) => l.enabled)
        .map((l) => l.label)
        .join(', ');

      const context = `Current Calculator Configuration:
- Area per floor: ${boqInput.areaPerFloorSqft} sqft
- Floors: ${boqInput.floors} (Total: ${boqResult.totalAreaSqft} sqft)
- Finish Grade: ${boqInput.tier}
- Selected Scopes: ${enabledScopes || 'None'}
- Indicative Turnkey Estimate: ${formatBDT(boqResult.clientTotalQuoteBdt)} (${formatBDT(boqResult.ratePerSqftFinal)}/sqft)`;

      const response = await fetch('/api/ai/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentType: chosenMode,
          prompt: queryText,
          context,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not retrieve engineering brief.');
      }

      setAnswer(data.text || '');
      setSources(Array.isArray(data.groundingSources) ? data.groundingSources : []);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to reach the engineering desk right now.'
      );
    } finally {
      setLoading(false);
    }
  };

  const activeScopeCount = Object.values(boqInput.modules).filter(Boolean).length;

  return (
    <section
      id="estimator"
      aria-labelledby="estimator-heading"
      className="py-16 border-t border-slate-200"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-amber-800 tracking-wide">
            {isBn ? '০৩. লাইভ প্রজেক্ট খরচ ও BOQ ক্যালকুলেটর' : '03. Interactive BOQ & Project Cost Estimator'}
          </p>
          <h2
            id="estimator-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
          >
            {isBn
              ? 'কাজ শুরুর আগেই জানুন আপনার নির্মাণ ও মালামালের পূর্ণাঙ্গ বাজেট'
              : 'Plan Your Construction Budget With Live Material & Stage Quantities'}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {isBn
              ? 'ফ্লোর এরিয়া, তলার সংখ্যা, ফিনিশিং গ্রেড এবং প্রয়োজনীয় বিভাগ নির্বাচন করুন—তাৎক্ষণিকভাবে মোট বাজেট, রড-সিমেন্টের পরিমাণ এবং পেমেন্ট শিডিউল দেখুন।'
              : 'Configure your floor area, stories, finish grade, and required engineering scopes to preview indicative Dhaka turnkey costs, core material quantities, and stage milestones.'}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 no-print">
          <button
            type="button"
            onClick={handleResetEstimator}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isBn ? 'রিসেট' : 'Reset Defaults'}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isBn ? 'প্রিন্ট সামারি' : 'Print Summary'}</span>
          </button>
        </div>
      </div>

      {/* Main 12-column Estimator Workspace */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Configuration Column */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-4">
              <label
                htmlFor="area-per-floor"
                className="text-sm font-semibold text-slate-900"
              >
                {isBn ? 'প্রতি ফ্লোরের আয়তন (বর্গফুট)' : 'Area Per Floor (Sqft)'}
              </label>
              <span className="font-mono text-sm font-bold tabular-nums text-amber-800">
                {boqInput.areaPerFloorSqft.toLocaleString('en-US')} sqft
              </span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <input
                id="area-per-floor"
                type="range"
                min={500}
                max={10000}
                step={50}
                value={boqInput.areaPerFloorSqft}
                onChange={(e) =>
                  setBoqInput((prev) => ({
                    ...prev,
                    areaPerFloorSqft: Number(e.target.value),
                  }))
                }
                className="flex-1 accent-amber-700 cursor-pointer"
              />
              <input
                type="number"
                aria-label="Area per floor in square feet"
                min={200}
                max={50000}
                value={boqInput.areaPerFloorSqft}
                onChange={(e) =>
                  setBoqInput((prev) => ({
                    ...prev,
                    areaPerFloorSqft: Math.max(200, Number(e.target.value) || 200),
                  }))
                }
                className="w-24 px-2.5 py-1.5 text-sm font-mono tabular-nums border border-slate-200 rounded-lg text-right focus:outline-2 focus:outline-amber-700"
              />
            </div>
          </div>

          <div className="pt-5 border-t border-slate-100">
            <div className="flex items-center justify-between gap-4">
              <label
                htmlFor="floor-count"
                className="text-sm font-semibold text-slate-900"
              >
                {isBn ? 'মোট তলার সংখ্যা' : 'Number of Floors'}
              </label>
              <span className="font-mono text-sm font-bold tabular-nums text-slate-900">
                {boqInput.floors} {isBn ? 'তলা' : boqInput.floors === 1 ? 'Floor' : 'Floors'}
              </span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <input
                id="floor-count"
                type="range"
                min={1}
                max={12}
                step={1}
                value={boqInput.floors}
                onChange={(e) =>
                  setBoqInput((prev) => ({
                    ...prev,
                    floors: Number(e.target.value),
                  }))
                }
                className="flex-1 accent-amber-700 cursor-pointer"
              />
              <div className="flex items-center gap-1">
                {[1, 2, 4, 6].map((presetFloor) => (
                  <button
                    key={presetFloor}
                    type="button"
                    onClick={() =>
                      setBoqInput((prev) => ({ ...prev, floors: presetFloor }))
                    }
                    className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-md border transition-colors cursor-pointer ${
                      boqInput.floors === presetFloor
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {presetFloor}F
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Finish Grade */}
          <div className="pt-5 border-t border-slate-100">
            <div className="text-sm font-semibold text-slate-900 mb-3">
              {isBn ? 'ফিনিশিং ও ম্যাটেরিয়াল গ্রেড' : 'Specification & Finish Grade'}
            </div>
            <div className="space-y-2.5">
              {TIER_SPECS.map((tier) => {
                const selected = boqInput.tier === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() =>
                      setBoqInput((prev) => ({ ...prev, tier: tier.id }))
                    }
                    className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-amber-50/60 border-amber-700'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900">
                        {isBn ? tier.titleBn : tier.titleEn}
                      </span>
                      {selected && (
                        <span className="text-xs font-semibold text-amber-800">
                          {isBn ? 'নির্বাচিত' : 'Selected'}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {isBn ? tier.specBn : tier.specEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scope Toggles */}
          <div className="pt-5 border-t border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-slate-900">
                {isBn ? 'অন্তর্ভুক্ত কাজের বিভাগসমূহ' : 'Included Engineering Scopes'}
              </span>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {activeScopeCount}/5
              </span>
            </div>
            <div className="space-y-2">
              {MODULE_LABELS.map((mod) => {
                const active = boqInput.modules[mod.key];
                return (
                  <button
                    key={mod.key}
                    type="button"
                    onClick={() => handleToggleModule(mod.key)}
                    aria-pressed={active}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-xs font-medium">
                      {isBn ? mod.labelBn : mod.labelEn}
                    </span>
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                        active
                          ? 'bg-amber-600 border-amber-500 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {active && <Check className="w-3 h-3" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Live Output & Feasibility Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Primary Summary Card */}
          <div className="bg-slate-900 text-white rounded-xl p-6 sm:p-8 border border-slate-800">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div>
                <div className="text-xs font-medium text-amber-300 tracking-wide">
                  {isBn
                    ? `আনুমানিক টার্নকি বাজেট · মোট ${boqResult.totalAreaSqft.toLocaleString('en-US')} বর্গফুট`
                    : `Indicative Turnkey Estimate · ${boqResult.totalAreaSqft.toLocaleString('en-US')} Total Sqft`}
                </div>
                <div className="mt-2 text-3xl sm:text-5xl font-bold font-mono tabular-nums tracking-tight text-white">
                  {formatBDT(boqResult.clientTotalQuoteBdt)}
                </div>
                <p className="mt-2 text-xs text-slate-300">
                  {isBn
                    ? 'নির্মাণ উপকরণ, দক্ষ শ্রম ও ইঞ্জিনিয়ারিং সুপারভিশনসহ প্রাক্কলিত ব্যয় (চূড়ান্ত BOQ সাইট ভিজিট ও ড্রয়িং অনুযায়ী)।'
                    : 'Includes materials, verified trade labor, and engineering supervision. Final BOQ is locked after site survey & working drawings.'}
                </p>
              </div>

              <div className="flex flex-col sm:items-end gap-1">
                <span className="text-xs text-slate-400">
                  {isBn ? 'গড় প্রতি বর্গফুট রেট' : 'Blended Rate / Sqft'}
                </span>
                <span className="text-2xl font-bold font-mono tabular-nums text-amber-300">
                  {formatBDT(boqResult.ratePerSqftFinal)}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-6 text-xs text-slate-300">
                <div>
                  <span className="text-slate-400">
                    {isBn ? 'সরাসরি নির্মাণ ও উপকরণ:' : 'Materials & Execution:'}
                  </span>{' '}
                  <span className="font-mono font-semibold tabular-nums text-white">
                    {formatBDT(boqResult.directConstructionCostBdt)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">
                    {isBn ? 'প্রকৌশল ও প্রজেক্ট ম্যানেজমেন্ট:' : 'Engineering & Supervision:'}
                  </span>{' '}
                  <span className="font-mono font-semibold tabular-nums text-white">
                    {formatBDT(boqResult.companyMarginBdt)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onAttachEstimateToContact}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-950 bg-amber-400 rounded-lg hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer no-print"
              >
                <span>
                  {isBn ? 'এই বাজেটসহ অফিশিয়াল কোটেশন নিন' : 'Request Official Quote With This BOQ'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Sub-Navigation Tabs inside Estimator */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div
              className="flex flex-wrap items-center gap-1 p-1.5 bg-slate-50 border-b border-slate-200 no-print"
              role="tablist"
              aria-label="BOQ Output Views"
            >
              {(
                [
                  { id: 'breakdown', en: 'Itemized Scope', bn: 'বিভাগভিত্তিক খরচ' },
                  { id: 'materials', en: 'Material Quantities', bn: 'রড-সিমেন্ট ও মালামাল' },
                  { id: 'milestones', en: 'Payment Milestones', bn: 'পেমেন্ট ধাপ' },
                  { id: 'advisor', en: 'Engineering & Rate Desk', bn: 'ইঞ্জিনিয়ারিং ও বাজারদর ডেস্ক' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={outputTab === tab.id}
                  onClick={() => setOutputTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    outputTab === tab.id
                      ? 'bg-white text-slate-900 shadow-xs border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isBn ? tab.bn : tab.en}
                </button>
              ))}
            </div>

            <div className="p-6">
              {outputTab === 'breakdown' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs text-slate-500">
                        <th className="py-2.5 pr-4 font-semibold">
                          {isBn ? 'কাজের বিভাগ' : 'Engineering Scope'}
                        </th>
                        <th className="py-2.5 px-4 font-semibold text-right">
                          {isBn ? 'রেট / বর্গফুট' : 'Rate / Sqft'}
                        </th>
                        <th className="py-2.5 pl-4 font-semibold text-right">
                          {isBn ? 'আনুমানিক ব্যয়' : 'Estimated Subtotal'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {boqResult.lineItems.map((line) => (
                        <tr
                          key={line.id}
                          className={line.enabled ? 'text-slate-900' : 'text-slate-400'}
                        >
                          <td className="py-3 pr-4 font-medium">
                            {isBn ? line.labelBn : line.label}
                          </td>
                          <td className="py-3 px-4 font-mono tabular-nums text-right">
                            {line.enabled ? formatBDT(line.ratePerSqft) : '—'}
                          </td>
                          <td className="py-3 pl-4 font-mono font-semibold tabular-nums text-right">
                            {line.enabled ? formatBDT(line.subtotalBdt) : isBn ? 'বাদ দেওয়া হয়েছে' : 'Excluded'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {outputTab === 'materials' && (
                <div>
                  <p className="text-xs text-slate-600 mb-4">
                    {isBn
                      ? 'নির্বাচিত সিভিল স্ট্রাকচার ও ইন্টেরিয়র স্কোপের ভিত্তিতে প্রধান নির্মাণ সামগ্রীর আনুমানিক চাহিদা:'
                      : 'Indicative primary material quantities based on your selected civil structure and interior finishing scope:'}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="text-xs text-slate-500">
                        {isBn ? 'সিমেন্ট (৫০ কেজি ব্যাগ)' : 'Cement (50kg Bags)'}
                      </div>
                      <div className="mt-1 text-xl font-bold font-mono tabular-nums text-slate-900">
                        {boqResult.materials.cementBags.toLocaleString('en-US')}
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="text-xs text-slate-500">
                        {isBn ? 'এমএস রড (৬০ গ্রেড টন)' : 'MS Rebar (Metric Tons)'}
                      </div>
                      <div className="mt-1 text-xl font-bold font-mono tabular-nums text-slate-900">
                        {boqResult.materials.msRodTons} T
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="text-xs text-slate-500">
                        {isBn ? '১ম শ্রেণির ইট (পিস)' : 'First-Class Bricks'}
                      </div>
                      <div className="mt-1 text-xl font-bold font-mono tabular-nums text-slate-900">
                        {boqResult.materials.bricksCount.toLocaleString('en-US')}
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="text-xs text-slate-500">
                        {isBn ? 'সিলেট ও লোকাল বালু' : 'Sand Volume (CFT)'}
                      </div>
                      <div className="mt-1 text-xl font-bold font-mono tabular-nums text-slate-900">
                        {boqResult.materials.sandCft.toLocaleString('en-US')} cft
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                      <div className="text-xs text-slate-500">
                        {isBn ? 'ফ্লোর ও ওয়াল টাইলস' : 'Tiles & Marble Area'}
                      </div>
                      <div className="mt-1 text-xl font-bold font-mono tabular-nums text-slate-900">
                        {boqResult.materials.tilesSqft.toLocaleString('en-US')} sqft
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {outputTab === 'milestones' && (
                <div className="space-y-3">
                  <p className="text-xs text-slate-600 mb-2">
                    {isBn
                      ? 'কাজের অগ্রগতি ও সাইট পরিদর্শনের সাথে সামঞ্জস্যপূর্ণ ৪-ধাপের স্বচ্ছ পেমেন্ট কাঠামো:'
                      : 'Transparent 4-stage milestone schedule tied directly to verified site progress:'}
                  </p>
                  {boqResult.paymentSchedule.map((stage) => (
                    <div
                      key={stage.stage}
                      className="flex flex-wrap items-center justify-between gap-4 p-3.5 bg-slate-50 border border-slate-200 rounded-lg"
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-900">
                          {isBn ? stage.stageBn : stage.stage}
                        </div>
                        <div className="text-xs font-mono text-slate-500 tabular-nums mt-0.5">
                          {stage.percent}% {isBn ? 'চুক্তিমূল্যের অংশ' : 'of Contract Value'}
                        </div>
                      </div>
                      <div className="text-base font-bold font-mono tabular-nums text-slate-900">
                        {formatBDT(stage.amountBdt)}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {outputTab === 'advisor' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-slate-600">
                      {isBn
                        ? 'ঢাকার বর্তমান নির্মাণ সামগ্রীর বাজারদর, রাজউক অনুমোদন অথবা আপনার প্রজেক্টের কারিগরি প্রশ্ন করুন।'
                        : 'Ask our civil engineering desk about Dhaka material rates, RAJUK approvals, soil tests, or your active BOQ configuration.'}
                    </p>
                    <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg border border-slate-200">
                      {(
                        [
                          { id: 'estimation', en: 'BOQ Brief', bn: 'BOQ বিশ্লেষণ' },
                          { id: 'market', en: 'Live Dhaka Rates', bn: 'বাজারদর' },
                          { id: 'strategy', en: 'RAJUK & Timeline', bn: 'রাজউক ও সময়' },
                        ] as const
                      ).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setAdvisorMode(m.id)}
                          className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                            advisorMode === m.id
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {isBn ? m.bn : m.en}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quick Topic Buttons */}
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleAskAdvisor(
                          isBn
                            ? 'ঢাকায় ৬০-গ্রেড রড, সিমেন্ট ও ইটের বর্তমান বাজারদর এবং আমার এই প্রজেক্টে সম্ভাব্য বাজেট সমন্বয় কীভাবে করা যাবে?'
                            : 'What are current Dhaka market rates for 60-grade MS rod, cement, and bricks, and how do they affect this estimate?',
                          'market'
                        )
                      }
                      className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                      {isBn ? 'ঢাকার রড-সিমেন্টের বর্তমান দর' : 'Dhaka Rebar & Cement Rates'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleAskAdvisor(
                          isBn
                            ? 'উত্তরা বা ঢাকায় প্ল্যান অনুমোদনের (RAJUK) জন্য কী কী কাগজপত্র ও সয়েল টেস্ট প্রয়োজন?'
                            : 'What documents, setback checks, and SPT soil tests are needed for RAJUK plan approval in Dhaka?',
                          'strategy'
                        )
                      }
                      className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                      {isBn ? 'রাজউক অনুমোদন ও সয়েল টেস্ট ধাপ' : 'RAJUK & Soil Test Checklist'}
                    </button>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleAskAdvisor();
                    }}
                    className="flex flex-col sm:flex-row gap-2"
                  >
                    <input
                      type="text"
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder={
                        isBn
                          ? 'প্রশ্ন লিখুন (যেমন: ৪ কাঠা জমিতে ৬ তলা ফাউন্ডেশন খরচ কেমন?)'
                          : 'Ask a technical or cost question (e.g. pile foundation vs mat for Uttara plot)...'
                      }
                      className="flex-1 px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-2 focus:outline-amber-700"
                    />
                    <button
                      type="submit"
                      disabled={loading || !question.trim()}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />}
                      <span>{loading ? (isBn ? 'প্রস্তুত হচ্ছে...' : 'Checking...') : isBn ? 'উত্তর জানুন' : 'Get Technical Brief'}</span>
                    </button>
                  </form>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-3.5 text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-lg"
                    >
                      {errorMsg}
                    </div>
                  )}

                  {answer && (
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3">
                      <div className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                        {answer}
                      </div>
                      {sources.length > 0 && (
                        <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-3 text-xs">
                          <span className="font-semibold text-slate-600">
                            {isBn ? 'তথ্যসূত্র:' : 'Sources:'}
                          </span>
                          {sources.slice(0, 4).map((src) => (
                            <a
                              key={src.uri}
                              href={src.uri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-amber-800 hover:underline"
                            >
                              <span className="truncate max-w-[200px]">
                                {src.title || src.uri}
                              </span>
                              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
