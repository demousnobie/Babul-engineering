import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Calculator,
  FileSpreadsheet,
  TrendingUp,
  Trash2,
  UserPlus,
} from 'lucide-react';
import {
  ALL_17_ROLES_CATALOG,
  INITIAL_SETUP_BUDGET,
  SAKIB_SALARY_STAGES,
  STARTUP_MONTHLY_BUDGET,
  TEN_REVENUE_STREAMS,
  type TeamRole,
} from '../data/proposalData';
import {
  calculateCompensationProjection,
  calculateFinancialScenarios,
  formatBDT,
  validateTeamHire,
  type BoqInput,
  type BoqModules,
  type BoqResult,
  type FinishTier,
} from '../utils/engineeringLogic';

interface BoqAndTeamViewProps {
  boqInput: BoqInput;
  setBoqInput: (next: BoqInput) => void;
  boqResult: BoqResult;
  teamRoster: TeamRole[];
  onAddTeamMember: (member: TeamRole) => void;
  onRemoveTeamMember: (id: string) => void;
  onCycleRoleStatus: (id: string) => void;
  onSendBoqToAi: () => void;
  onSendBoqToDocs: () => void;
}

export function BoqAndTeamView({
  boqInput,
  setBoqInput,
  boqResult,
  teamRoster,
  onAddTeamMember,
  onRemoveTeamMember,
  onCycleRoleStatus,
  onSendBoqToAi,
  onSendBoqToDocs,
}: BoqAndTeamViewProps) {
  // Compensation simulator state
  const [activeProjects, setActiveProjects] = useState(3);
  const [avgProjectValue, setAvgProjectValue] = useState(2200000);
  const [netMarginPct, setNetMarginPct] = useState(15);
  const [sakibSharePct, setSakibSharePct] = useState(10);
  const [designFeeShare, setDesignFeeShare] = useState(8000);

  const compProjection = calculateCompensationProjection({
    baseSalaryBdt: 15000,
    activeProjectsCount: activeProjects,
    avgProjectValueBdt: avgProjectValue,
    netMarginPercent: netMarginPct,
    sakibShareOfMarginPercent: sakibSharePct,
    boqDesignFeeShareBdt: designFeeShare,
  });

  // Team Hiring Form state
  const [hireName, setHireName] = useState('');
  const [hireRole, setHireRole] = useState('');
  const [hireDept, setHireDept] = useState('Construction & Supervision');
  const [hireBudget, setHireBudget] = useState('14000');
  const [hireResponsibilities, setHireResponsibilities] = useState('');
  const [hireError, setHireError] = useState<string | null>(null);

  const totalSetupBudget = INITIAL_SETUP_BUDGET.reduce((sum, item) => sum + item.amountBdt, 0);
  const totalMonthlyBurn = STARTUP_MONTHLY_BUDGET.reduce((sum, item) => sum + item.monthlyBdt, 0);
  const totalRosterPayroll = teamRoster.reduce((sum, r) => sum + r.monthlyBudgetBdt, 0);

  const financialScenarios = calculateFinancialScenarios([
    {
      name: 'Scenario 01 · Conservative (প্রাথমিক ধীর গতি)',
      nameBn: 'মাসিক রেভিনিউ ৳১,০০,০০০ @ ১৫% গ্রস মার্জিন',
      monthlyRevenueBdt: 100000,
      grossMarginPercent: 15,
      monthlyOperatingExpenseBdt: totalMonthlyBurn,
    },
    {
      name: 'Scenario 02 · Moderate (বাস্তবসম্মত মধ্যম লক্ষ্য)',
      nameBn: 'মাসিক রেভিনিউ ৳৩,০০,০০০ @ ১৮% গ্রস মার্জিন',
      monthlyRevenueBdt: 300000,
      grossMarginPercent: 18,
      monthlyOperatingExpenseBdt: totalMonthlyBurn,
    },
    {
      name: 'Scenario 03 · Growth (সক্রিয় প্রবৃদ্ধি)',
      nameBn: 'মাসিক রেভিনিউ ৳৫,০০,০০০ @ ২০% গ্রস মার্জিন',
      monthlyRevenueBdt: 500000,
      grossMarginPercent: 20,
      monthlyOperatingExpenseBdt: totalMonthlyBurn,
    },
  ]);

  const handleToggleModule = (key: keyof BoqModules) => {
    setBoqInput({
      ...boqInput,
      modules: {
        ...boqInput.modules,
        [key]: !boqInput.modules[key],
      },
    });
  };

  const handleAddHire = (e: FormEvent) => {
    e.preventDefault();
    const numericBudget = Number(hireBudget);
    const error = validateTeamHire({
      name: hireName,
      role: hireRole,
      department: hireDept,
      monthlyBudgetBdt: numericBudget,
    });
    if (error) {
      setHireError(error);
      return;
    }

    setHireError(null);
    const newRole: TeamRole = {
      id: `custom-${Date.now()}`,
      title: hireRole.trim(),
      titleBn: hireRole.trim(),
      holder: hireName.trim(),
      department: hireDept,
      reportsTo: 'MD Sakib Miah → Founder & CEO',
      monthlyBudgetBdt: Math.round(numericBudget),
      status: 'Active',
      responsibilities: hireResponsibilities.trim()
        ? hireResponsibilities
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : ['Site execution & daily reporting under Operations Lead'],
      approvalAuthority: 'Reports under DOA · No Independent Pricing Authority',
    };
    onAddTeamMember(newRole);
    setHireName('');
    setHireRole('');
    setHireBudget('14000');
    setHireResponsibilities('');
  };

  return (
    <div className="space-y-14">
      {/* Interactive BOQ & Estimation Engine */}
      <section className="space-y-6">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-amber-700">
              Part 06 &amp; Service ০৮ · Engineering BOQ &amp; Financial Plan
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              ইন্টারেক্টিভ BOQ এস্টিমেটর, আর্থিক বাজেট ও টিম কাঠামো
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              বিল্ডিংয়ের এরিয়া, ফ্লোর সংখ্যা এবং স্পেসিফিকেশন দিয়ে তাৎক্ষণিক কস্টিং, ক্লায়েন্ট
              কোটেশন, মালামালের পরিমাণ, ৩টি ফিন্যান্সিয়াল সিনারিও এবং ১৭-পদের টিম রোস্টার দেখুন।
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 no-print">
            <button
              type="button"
              onClick={onSendBoqToAi}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span>Prepare Client Brief in Smart Desk</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onSendBoqToDocs}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export Quote to Google Doc</span>
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls Panel */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Calculator className="w-4 h-4 text-amber-700" aria-hidden="true" />
              <span>Project Parameters &amp; Margin Control</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="boq-area"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Area per Floor (sqft)
                </label>
                <input
                  id="boq-area"
                  type="number"
                  min={200}
                  max={50000}
                  value={boqInput.areaPerFloorSqft}
                  onChange={(e) =>
                    setBoqInput({
                      ...boqInput,
                      areaPerFloorSqft: Number(e.target.value) || 0,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-amber-600"
                />
              </div>

              <div>
                <label
                  htmlFor="boq-floors"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Number of Floors
                </label>
                <input
                  id="boq-floors"
                  type="number"
                  min={1}
                  max={25}
                  value={boqInput.floors}
                  onChange={(e) =>
                    setBoqInput({
                      ...boqInput,
                      floors: Number(e.target.value) || 1,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-amber-600"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-700 mb-1.5">
                Specification Tier
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-lg border border-slate-200">
                {(['economy', 'standard', 'luxury'] as FinishTier[]).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setBoqInput({ ...boqInput, tier })}
                    className={`py-1.5 px-2 text-xs font-medium rounded-md capitalize transition-colors cursor-pointer ${
                      boqInput.tier === tier
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-medium text-slate-700">
                Included Engineering Scopes
              </span>
              <div className="space-y-2 text-sm">
                {[
                  { key: 'structure', label: '03. Civil Structure & Supervision' },
                  { key: 'interior', label: '04. Tiles, Paint, Floor Grinding & Interior' },
                  { key: 'aluminumGlass', label: '05. Aluminium & Safety Glass' },
                  { key: 'mep', label: '06. Electrical & Plumbing' },
                  { key: 'ssMsGrill', label: '07. SS & MS Grill, Staircase Railing' },
                ].map((mod) => {
                  const k = mod.key as keyof BoqModules;
                  return (
                    <label
                      key={mod.key}
                      className="flex items-center gap-2.5 text-slate-700 cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={boqInput.modules[k]}
                        onChange={() => handleToggleModule(k)}
                        className="w-4 h-4 rounded border-slate-300 accent-amber-700"
                      />
                      <span>{mod.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              <div>
                <label
                  htmlFor="boq-margin"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Target Margin (%)
                </label>
                <input
                  id="boq-margin"
                  type="number"
                  min={0}
                  max={40}
                  value={boqInput.marginPercent}
                  onChange={(e) =>
                    setBoqInput({
                      ...boqInput,
                      marginPercent: Number(e.target.value) || 0,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-amber-600"
                />
              </div>

              <div>
                <label
                  htmlFor="boq-sakib-share"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Lead Bonus (% of Margin)
                </label>
                <input
                  id="boq-sakib-share"
                  type="number"
                  min={0}
                  max={25}
                  value={boqInput.sakibIncentivePercent}
                  onChange={(e) =>
                    setBoqInput({
                      ...boqInput,
                      sakibIncentivePercent: Number(e.target.value) || 0,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-amber-600"
                />
              </div>
            </div>
          </div>

          {/* Live BOQ Output Panel */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white border border-slate-200 rounded-xl p-5">
              <div>
                <div className="text-xs text-slate-500">Total Area</div>
                <div
                  data-testid="boq-total-area"
                  className="text-xl font-bold text-slate-900 font-mono tabular-nums mt-0.5"
                >
                  {boqResult.totalAreaSqft.toLocaleString('en-US')} sqft
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Client Quote</div>
                <div
                  data-testid="boq-client-quote"
                  className="text-xl font-bold text-slate-900 font-mono tabular-nums mt-0.5"
                >
                  {formatBDT(boqResult.clientTotalQuoteBdt)}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Gross Margin</div>
                <div className="text-xl font-bold text-emerald-700 font-mono tabular-nums mt-0.5">
                  {formatBDT(boqResult.companyMarginBdt)}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Performance Share</div>
                <div className="text-xl font-bold text-amber-800 font-mono tabular-nums mt-0.5">
                  {formatBDT(boqResult.sakibBonusBdt)}
                </div>
              </div>
            </div>

            {/* Line Items Table */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">BOQ Division</th>
                    <th className="py-3 px-4 text-right">Rate / sqft</th>
                    <th className="py-3 px-4 text-right">Subtotal (BDT)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {boqResult.lineItems.map((item) => (
                    <tr
                      key={item.id}
                      className={item.enabled ? '' : 'opacity-45 bg-slate-50/40'}
                    >
                      <td className="py-3 px-4">
                        <div className="font-medium text-slate-900">{item.label}</div>
                        <div className="text-xs text-slate-500">{item.labelBn}</div>
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700">
                        {formatBDT(item.ratePerSqft)}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                        {formatBDT(item.subtotalBdt)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50 font-semibold">
                    <td className="py-3 px-4 text-slate-900">
                      Direct Cost + {boqInput.marginPercent}% Margin (Rate:{' '}
                      {formatBDT(boqResult.ratePerSqftFinal)}/sqft)
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-600">
                      —
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-900">
                      {formatBDT(boqResult.clientTotalQuoteBdt)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Materials + 4-Stage Payment Split */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <h2 className="text-sm font-bold text-slate-900">
                  Estimated Core Material Quantities
                </h2>
                <dl className="space-y-2 text-xs">
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <dt className="text-slate-600">Portland / PCC Cement</dt>
                    <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                      {boqResult.materials.cementBags.toLocaleString('en-US')} Bags
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <dt className="text-slate-600">60-Grade MS Rod (Rebar)</dt>
                    <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                      {boqResult.materials.msRodTons} Tons
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <dt className="text-slate-600">1st Class Bricks</dt>
                    <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                      {boqResult.materials.bricksCount.toLocaleString('en-US')} Pcs
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <dt className="text-slate-600">Sylhet &amp; Local Sand</dt>
                    <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                      {boqResult.materials.sandCft.toLocaleString('en-US')} CFT
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-600">Floor &amp; Wall Tiles</dt>
                    <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                      {boqResult.materials.tilesSqft.toLocaleString('en-US')} Sqft
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <h2 className="text-sm font-bold text-slate-900">
                  Client Milestone Payment Schedule (25/30/25/20)
                </h2>
                <div className="space-y-2.5 text-xs">
                  {boqResult.paymentSchedule.map((p) => (
                    <div
                      key={p.stage}
                      className="flex items-start justify-between gap-2 border-b border-slate-100 pb-1.5 last:border-b-0 last:pb-0"
                    >
                      <div>
                        <div className="font-medium text-slate-800">{p.stageBn}</div>
                        <div className="text-slate-500 font-mono tabular-nums">{p.percent}%</div>
                      </div>
                      <div className="font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                        {formatBDT(p.amountBdt)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Part 06 · 3-Stage Financial & Budget Plan */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="text-xs font-medium text-amber-700">
              Part 06 · Setup Capital, Operating Budget &amp; Financial Scenarios
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              প্রাথমিক সেটআপ বাজেট ({formatBDT(totalSetupBudget)}), মাসিক ব্যয় ({formatBDT(totalMonthlyBurn)}) ও ৩টি আর্থিক সিনারিও
            </h2>
          </div>
          <span className="text-xs font-semibold text-slate-700">
            Accounting Rule: Revenue ≠ Gross Profit ≠ Net Profit
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Initial One-Time Setup Budget (৳1,30,000) */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-medium text-amber-700">One-Time Phased Setup</div>
                <h3 className="text-lg font-bold text-slate-900">
                  ১. প্রাথমিক লিন সেটআপ বাজেট (৯টি খাত)
                </h3>
              </div>
              <div className="font-mono font-bold text-lg text-slate-900 tabular-nums">
                {formatBDT(totalSetupBudget)}
              </div>
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              {INITIAL_SETUP_BUDGET.map((item) => (
                <div key={item.no} className="py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-slate-900">
                      {item.no}. {item.itemBn}
                    </div>
                    <div className="text-slate-500">{item.notes}</div>
                  </div>
                  <div className="font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                    {formatBDT(item.amountBdt)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Operating Budget (৳41,000) + 10 Revenue Streams */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-medium text-amber-700">Sample Monthly Expense</div>
                  <h3 className="text-lg font-bold text-slate-900">
                    ২. মাসিক অপারেটিং বাজেট (লিন মডেল)
                  </h3>
                </div>
                <div className="font-mono font-bold text-lg text-slate-900 tabular-nums">
                  {formatBDT(totalMonthlyBurn)}/mo
                </div>
              </div>
              <div className="divide-y divide-slate-100 text-xs">
                {STARTUP_MONTHLY_BUDGET.map((b) => (
                  <div key={b.category} className="py-2.5 flex items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold text-slate-900">{b.categoryBn}</div>
                      <div className="text-slate-500">{b.notes}</div>
                    </div>
                    <div className="font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                      {formatBDT(b.monthlyBdt)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="text-base font-bold text-slate-900">
                ১০টি আয়ের উৎস (Revenue Streams)
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                {TEN_REVENUE_STREAMS.map((rev) => (
                  <li key={rev} className="p-2 rounded bg-slate-50 border border-slate-100">
                    {rev}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 3 Financial Scenarios Table */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {financialScenarios.map((sc) => (
            <div
              key={sc.name}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
            >
              <div>
                <div className="text-xs font-mono font-semibold text-amber-800">{sc.name}</div>
                <div className="text-xs text-slate-500 mt-0.5">{sc.nameBn}</div>
              </div>
              <dl className="space-y-1.5 text-xs border-t border-slate-100 pt-3">
                <div className="flex justify-between">
                  <dt className="text-slate-600">Monthly Revenue</dt>
                  <dd className="font-mono font-semibold tabular-nums text-slate-900">
                    {formatBDT(sc.monthlyRevenueBdt)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">Gross Profit ({sc.grossMarginPercent}%)</dt>
                  <dd className="font-mono font-semibold tabular-nums text-slate-900">
                    {formatBDT(sc.grossProfitBdt)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">Monthly Ops Cost</dt>
                  <dd className="font-mono tabular-nums text-slate-600">
                    -{formatBDT(sc.monthlyOperatingExpenseBdt)}
                  </dd>
                </div>
                <div className="flex justify-between pt-1.5 border-t border-slate-100">
                  <dt className="font-semibold text-slate-900">Net Operating Position</dt>
                  <dd
                    className={`font-mono font-bold tabular-nums ${
                      sc.isSurplus ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {sc.netOperatingPositionBdt >= 0
                      ? `+${formatBDT(sc.netOperatingPositionBdt)}`
                      : `-${formatBDT(Math.abs(sc.netOperatingPositionBdt))}`}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* Part 06.5 & Part 13 · Salary Review Plan & Income Simulator */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-amber-700" aria-hidden="true" />
            <div>
              <div className="text-xs font-medium text-amber-700">
                Part 06.5 &amp; Part 13 · Performance-Linked Progression
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                স্যালারি রিভিউ ও ক্যারিয়ার উন্নয়ন ধাপ (৩০/৬০/৯০ দিন)
              </h2>
            </div>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {SAKIB_SALARY_STAGES.map((st) => (
              <div key={st.stage} className="py-3 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900">{st.stage}</span>
                  <span className="font-mono font-semibold text-amber-800">{st.period}</span>
                </div>
                <p className="text-slate-700">{st.focus}</p>
                <div className="text-slate-500">Basis: {st.reviewBasis}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div>
            <div className="text-xs font-medium text-amber-700">
              Project Performance Bonus Calculator
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              ৳১৫,০০০ বেস + প্রজেক্ট মার্জিন বোনাস সিমুলেটর
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label htmlFor="sim-projects" className="block font-medium text-slate-700 mb-1">
                Active Projects
              </label>
              <input
                id="sim-projects"
                type="number"
                min={0}
                max={20}
                value={activeProjects}
                onChange={(e) => setActiveProjects(Number(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-mono tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="sim-value" className="block font-medium text-slate-700 mb-1">
                Avg Project (BDT)
              </label>
              <input
                id="sim-value"
                type="number"
                step={100000}
                min={100000}
                value={avgProjectValue}
                onChange={(e) => setAvgProjectValue(Number(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-mono tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="sim-design-fee" className="block font-medium text-slate-700 mb-1">
                Monthly BOQ/3D Fee
              </label>
              <input
                id="sim-design-fee"
                type="number"
                step={1000}
                min={0}
                value={designFeeShare}
                onChange={(e) => setDesignFeeShare(Number(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-mono tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="sim-margin" className="block font-medium text-slate-700 mb-1">
                Net Margin (%)
              </label>
              <input
                id="sim-margin"
                type="number"
                min={1}
                max={40}
                value={netMarginPct}
                onChange={(e) => setNetMarginPct(Number(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-mono tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="sim-share" className="block font-medium text-slate-700 mb-1">
                Bonus Share (%)
              </label>
              <input
                id="sim-share"
                type="number"
                min={0}
                max={30}
                value={sakibSharePct}
                onChange={(e) => setSakibSharePct(Number(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-mono tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4">
            <div>
              <div className="text-[11px] text-slate-500">Fixed Base</div>
              <div className="text-sm font-bold font-mono tabular-nums text-slate-900">
                {formatBDT(compProjection.monthlyBaseBdt)}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500">Margin Share</div>
              <div className="text-sm font-bold font-mono tabular-nums text-amber-800">
                {formatBDT(compProjection.monthlyProjectCommissionBdt)}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500">Total Monthly</div>
              <div className="text-sm font-bold font-mono tabular-nums text-emerald-700">
                {formatBDT(compProjection.totalMonthlyEarningsBdt)}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500">Company Retained/mo</div>
              <div className="text-sm font-bold font-mono tabular-nums text-slate-900">
                {formatBDT(compProjection.companyMonthlyNetProfitBdt)}
              </div>
            </div>
          </div>

          {/* 17 Standard Organogram Roles Quick Directory */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="text-xs font-bold text-slate-900">
              দীর্ঘমেয়াদি ১৭-পদের পূর্ণাঙ্গ অর্গানোগ্রাম ডিরেক্টরি (Phased Scaling)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-slate-700">
              {ALL_17_ROLES_CATALOG.map((r) => (
                <div key={r} className="px-2 py-1 rounded bg-slate-50 border border-slate-100">
                  {r}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Organogram & Team Hiring Desk */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-amber-700">
              Part 03 · Active &amp; Planned Workforce Roster
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              পদবী, দায়িত্ব ও টিম রোস্টার (Allocated Payroll:{' '}
              <span className="font-mono tabular-nums">{formatBDT(totalRosterPayroll)}/mo</span>)
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            {teamRoster.length} Positions · Founder &amp; CEO Approval Policy Active
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-3" data-testid="team-roster-list">
            {teamRoster.map((role) => (
              <div
                key={role.id}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{role.titleBn}</h3>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5">
                      <span>{role.holder}</span>
                      <span aria-hidden="true">·</span>
                      <span>{role.department}</span>
                      <span aria-hidden="true">·</span>
                      <span>Reports to: {role.reportsTo}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onCycleRoleStatus(role.id)}
                      className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 text-xs font-medium text-slate-800 hover:bg-slate-100 cursor-pointer"
                      aria-label={`Change status for ${role.title}`}
                    >
                      {role.status}
                    </button>
                    <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                      {role.monthlyBudgetBdt > 0
                        ? `${formatBDT(role.monthlyBudgetBdt)}/mo`
                        : 'Owner'}
                    </span>
                    {role.id.startsWith('custom-') && (
                      <button
                        type="button"
                        onClick={() => onRemoveTeamMember(role.id)}
                        aria-label={`Remove ${role.holder}`}
                        className="p-1.5 text-slate-400 hover:text-red-700 rounded-md hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                  {role.responsibilities.map((resp) => (
                    <li key={resp}>{resp}</li>
                  ))}
                </ul>

                <div className="text-[11px] font-medium text-amber-800 pt-1">
                  Authority: {role.approvalAuthority}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleAddHire}
            className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4 no-print"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <UserPlus className="w-4 h-4 text-amber-700" aria-hidden="true" />
              <span>Add Staff or Trade Lead</span>
            </div>

            {hireError && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
              >
                {hireError}
              </div>
            )}

            <div>
              <label htmlFor="hire-name" className="block text-xs font-medium text-slate-700 mb-1">
                Person / Trade Lead Name
              </label>
              <input
                id="hire-name"
                type="text"
                value={hireName}
                onChange={(e) => setHireName(e.target.value)}
                placeholder="e.g., Md. Rafiqul Islam"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
            </div>

            <div>
              <label htmlFor="hire-role" className="block text-xs font-medium text-slate-700 mb-1">
                Designation / Trade
              </label>
              <input
                id="hire-role"
                type="text"
                value={hireRole}
                onChange={(e) => setHireRole(e.target.value)}
                placeholder="e.g., Senior Tiles & Marble Mistri Lead"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
            </div>

            <div>
              <label htmlFor="hire-dept" className="block text-xs font-medium text-slate-700 mb-1">
                Department
              </label>
              <select
                id="hire-dept"
                value={hireDept}
                onChange={(e) => setHireDept(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-600"
              >
                <option value="Construction & Supervision">Construction &amp; Supervision</option>
                <option value="Tiles, Paint & Interior">Tiles, Paint &amp; Interior</option>
                <option value="Aluminium & Glass">Aluminium &amp; Glass</option>
                <option value="Electrical & Plumbing">Electrical &amp; Plumbing</option>
                <option value="SS & MS Steel">SS &amp; MS Steel</option>
                <option value="Material Supply & Logistics">Material Supply &amp; Logistics</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="hire-budget"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Monthly Retainer / Wage Budget (BDT)
              </label>
              <input
                id="hire-budget"
                type="number"
                min={1000}
                value={hireBudget}
                onChange={(e) => setHireBudget(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
            </div>

            <div>
              <label
                htmlFor="hire-resp"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Responsibilities (comma-separated)
              </label>
              <textarea
                id="hire-resp"
                rows={2}
                value={hireResponsibilities}
                onChange={(e) => setHireResponsibilities(e.target.value)}
                placeholder="Floor grinding quality check, Daily site attendance"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Add to Babul Engineering Roster
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
