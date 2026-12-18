export type FinishTier = 'economy' | 'standard' | 'luxury';

export interface BoqModules {
  structure: boolean;
  interior: boolean;
  aluminumGlass: boolean;
  mep: boolean;
  ssMsGrill: boolean;
}

export interface BoqInput {
  areaPerFloorSqft: number;
  floors: number;
  tier: FinishTier;
  modules: BoqModules;
  marginPercent: number;
  sakibIncentivePercent: number;
}

export interface BoqLineItem {
  id: string;
  label: string;
  labelBn: string;
  ratePerSqft: number;
  subtotalBdt: number;
  enabled: boolean;
}

export interface BoqStagePayment {
  stage: string;
  stageBn: string;
  percent: number;
  amountBdt: number;
}

export interface MaterialQuantities {
  cementBags: number;
  msRodTons: number;
  bricksCount: number;
  sandCft: number;
  tilesSqft: number;
}

export interface BoqResult {
  totalAreaSqft: number;
  directConstructionCostBdt: number;
  companyMarginBdt: number;
  clientTotalQuoteBdt: number;
  sakibBonusBdt: number;
  ratePerSqftFinal: number;
  lineItems: BoqLineItem[];
  materials: MaterialQuantities;
  paymentSchedule: BoqStagePayment[];
}

const TIER_RATES: Record<
  FinishTier,
  {
    structure: number;
    interior: number;
    aluminumGlass: number;
    mep: number;
    ssMsGrill: number;
  }
> = {
  economy: {
    structure: 1450,
    interior: 420,
    aluminumGlass: 140,
    mep: 230,
    ssMsGrill: 95,
  },
  standard: {
    structure: 1750,
    interior: 680,
    aluminumGlass: 210,
    mep: 320,
    ssMsGrill: 145,
  },
  luxury: {
    structure: 2150,
    interior: 1150,
    aluminumGlass: 340,
    mep: 480,
    ssMsGrill: 220,
  },
};

export function calculateBoqEstimate(input: BoqInput): BoqResult {
  const safeArea = Math.max(200, Math.min(50000, Math.round(input.areaPerFloorSqft || 0)));
  const safeFloors = Math.max(1, Math.min(25, Math.round(input.floors || 1)));
  const totalAreaSqft = safeArea * safeFloors;

  const rates = TIER_RATES[input.tier];

  const lineDefs: Array<{
    id: keyof BoqModules;
    label: string;
    labelBn: string;
    rate: number;
  }> = [
    {
      id: 'structure',
      label: 'Civil Structure, Foundation & Supervision',
      labelBn: 'সিভিল স্ট্রাকচার, ফাউন্ডেশন ও সুপারভিশন',
      rate: rates.structure,
    },
    {
      id: 'interior',
      label: 'Tiles, Marble, Plaster, Paint & Interior',
      labelBn: 'টাইলস, মার্বেল, প্লাস্টার, পেইন্ট ও ইন্টেরিয়র',
      rate: rates.interior,
    },
    {
      id: 'aluminumGlass',
      label: 'Aluminium Profile & Safety Glass Facade',
      labelBn: 'অ্যালুমিনিয়াম প্রোফাইল ও সেফটি গ্লাস',
      rate: rates.aluminumGlass,
    },
    {
      id: 'mep',
      label: 'Electrical, Smart Home & Plumbing',
      labelBn: 'ইলেকট্রিক্যাল, স্মার্ট হোম ও প্লাম্বিং',
      rate: rates.mep,
    },
    {
      id: 'ssMsGrill',
      label: 'SS & MS Grill, Staircase & Balcony Railing',
      labelBn: 'এসএস, এমএস গ্রিল ও সিঁড়ির রেলিং',
      rate: rates.ssMsGrill,
    },
  ];

  const lineItems: BoqLineItem[] = lineDefs.map((def) => {
    const enabled = Boolean(input.modules[def.id]);
    const subtotalBdt = enabled ? totalAreaSqft * def.rate : 0;
    return {
      id: def.id,
      label: def.label,
      labelBn: def.labelBn,
      ratePerSqft: def.rate,
      subtotalBdt,
      enabled,
    };
  });

  const directConstructionCostBdt = lineItems.reduce((sum, item) => sum + item.subtotalBdt, 0);
  const safeMarginPct = Math.max(0, Math.min(40, input.marginPercent));
  const safeIncentivePct = Math.max(0, Math.min(25, input.sakibIncentivePercent));

  const companyMarginBdt = Math.round(directConstructionCostBdt * (safeMarginPct / 100));
  const clientTotalQuoteBdt = directConstructionCostBdt + companyMarginBdt;
  const sakibBonusBdt = Math.round(companyMarginBdt * (safeIncentivePct / 100));
  const ratePerSqftFinal =
    totalAreaSqft > 0 ? Math.round(clientTotalQuoteBdt / totalAreaSqft) : 0;

  const structureFactor = input.modules.structure ? 1 : 0;
  const interiorFactor = input.modules.interior ? 1 : 0;

  const materials: MaterialQuantities = {
    cementBags: Math.round(totalAreaSqft * (0.42 * structureFactor + 0.08 * interiorFactor)),
    msRodTons: Number((totalAreaSqft * 0.0042 * structureFactor).toFixed(2)),
    bricksCount: Math.round(totalAreaSqft * 18 * structureFactor),
    sandCft: Math.round(totalAreaSqft * (1.85 * structureFactor + 0.35 * interiorFactor)),
    tilesSqft: Math.round(totalAreaSqft * 0.88 * interiorFactor),
  };

  const paymentSchedule: BoqStagePayment[] = [
    {
      stage: '01. Mobilization, Survey & BOQ Sign-off',
      stageBn: 'প্রাথমিক সাইট মবিলাইজেশন ও BOQ অনুমোদন',
      percent: 25,
      amountBdt: Math.round(clientTotalQuoteBdt * 0.25),
    },
    {
      stage: '02. Structural & Slab Casting Milestone',
      stageBn: 'স্ট্রাকচারাল ও ছাদ ঢালাই ধাপ',
      percent: 30,
      amountBdt: Math.round(clientTotalQuoteBdt * 0.3),
    },
    {
      stage: '03. Masonry, MEP, Grill & Aluminum Fit-out',
      stageBn: 'গাঁথুনি, ইলেকট্রিক্যাল, গ্রিল ও অ্যালুমিনিয়াম কাজ',
      percent: 25,
      amountBdt: Math.round(clientTotalQuoteBdt * 0.25),
    },
    {
      stage: '04. Tiles, Paint, Interior & Final Handover',
      stageBn: 'টাইলস, পেইন্ট, ইন্টেরিয়র ও চূড়ান্ত হস্তান্তর',
      percent: 20,
      amountBdt:
        clientTotalQuoteBdt -
        Math.round(clientTotalQuoteBdt * 0.25) -
        Math.round(clientTotalQuoteBdt * 0.3) -
        Math.round(clientTotalQuoteBdt * 0.25),
    },
  ];

  return {
    totalAreaSqft,
    directConstructionCostBdt,
    companyMarginBdt,
    clientTotalQuoteBdt,
    sakibBonusBdt,
    ratePerSqftFinal,
    lineItems,
    materials,
    paymentSchedule,
  };
}

export interface CompensationPhaseInput {
  baseSalaryBdt: number;
  activeProjectsCount: number;
  avgProjectValueBdt: number;
  netMarginPercent: number;
  sakibShareOfMarginPercent: number;
  boqDesignFeeShareBdt: number;
}

export interface CompensationProjection {
  monthlyBaseBdt: number;
  monthlyProjectCommissionBdt: number;
  monthlyDesignIncentiveBdt: number;
  totalMonthlyEarningsBdt: number;
  annualizedEarningsBdt: number;
  companyMonthlyNetProfitBdt: number;
}

export function calculateCompensationProjection(
  input: CompensationPhaseInput
): CompensationProjection {
  const monthlyBaseBdt = Math.max(0, Math.round(input.baseSalaryBdt));
  const avgMonthlyProjectTurnover =
    Math.max(0, input.activeProjectsCount) * Math.max(0, input.avgProjectValueBdt) / 6;
  const grossCompanyMonthlyMargin =
    avgMonthlyProjectTurnover * (Math.max(0, input.netMarginPercent) / 100);
  const monthlyProjectCommissionBdt = Math.round(
    grossCompanyMonthlyMargin * (Math.max(0, input.sakibShareOfMarginPercent) / 100)
  );
  const monthlyDesignIncentiveBdt = Math.max(0, Math.round(input.boqDesignFeeShareBdt));
  const totalMonthlyEarningsBdt =
    monthlyBaseBdt + monthlyProjectCommissionBdt + monthlyDesignIncentiveBdt;
  const companyMonthlyNetProfitBdt = Math.max(
    0,
    Math.round(grossCompanyMonthlyMargin - monthlyProjectCommissionBdt)
  );

  return {
    monthlyBaseBdt,
    monthlyProjectCommissionBdt,
    monthlyDesignIncentiveBdt,
    totalMonthlyEarningsBdt,
    annualizedEarningsBdt: totalMonthlyEarningsBdt * 12,
    companyMonthlyNetProfitBdt,
  };
}

export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length === 0 || a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

export interface SearchableItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  embedding?: number[];
}

export interface RankedSearchItem<T extends SearchableItem> {
  item: T;
  score: number;
}

export function rankBySimilarity<T extends SearchableItem>(
  queryEmbedding: number[],
  items: Array<{ item: T; embedding: number[] }>,
  topK = 5
): RankedSearchItem<T>[] {
  return items
    .map(({ item, embedding }) => ({
      item,
      score: cosineSimilarity(queryEmbedding, embedding),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

export interface TeamHireDraft {
  name: string;
  role: string;
  department: string;
  monthlyBudgetBdt: number;
}

export function validateTeamHire(draft: TeamHireDraft): string | null {
  if (!draft.name.trim()) return 'Candidate or team lead name is required.';
  if (!draft.role.trim()) return 'Role or designation is required.';
  if (!draft.department.trim()) return 'Department is required.';
  if (!Number.isFinite(draft.monthlyBudgetBdt) || draft.monthlyBudgetBdt <= 0) {
    return 'Monthly compensation or wage budget must be greater than zero.';
  }
  return null;
}

export function formatBDT(amount: number): string {
  return `৳${Math.round(amount).toLocaleString('en-US')}`;
}

export interface FinancialScenarioInput {
  name: string;
  nameBn: string;
  monthlyRevenueBdt: number;
  grossMarginPercent: number;
  monthlyOperatingExpenseBdt: number;
}

export interface FinancialScenarioResult {
  name: string;
  nameBn: string;
  monthlyRevenueBdt: number;
  grossMarginPercent: number;
  grossProfitBdt: number;
  monthlyOperatingExpenseBdt: number;
  netOperatingPositionBdt: number;
  isSurplus: boolean;
}

export function calculateFinancialScenarios(
  scenarios: FinancialScenarioInput[]
): FinancialScenarioResult[] {
  return scenarios.map((s) => {
    const safeRevenue = Math.max(0, Math.round(s.monthlyRevenueBdt));
    const safeMargin = Math.max(0, Math.min(100, s.grossMarginPercent));
    const safeOps = Math.max(0, Math.round(s.monthlyOperatingExpenseBdt));
    const grossProfitBdt = Math.round(safeRevenue * (safeMargin / 100));
    const netOperatingPositionBdt = grossProfitBdt - safeOps;
    return {
      name: s.name,
      nameBn: s.nameBn,
      monthlyRevenueBdt: safeRevenue,
      grossMarginPercent: safeMargin,
      grossProfitBdt,
      monthlyOperatingExpenseBdt: safeOps,
      netOperatingPositionBdt,
      isSurplus: netOperatingPositionBdt >= 0,
    };
  });
}

export type RiskLevelLabel = 'Low' | 'Moderate' | 'High' | 'Critical';

export interface RiskScoreEvaluation {
  probability: number;
  impact: number;
  score: number;
  level: RiskLevelLabel;
  levelBn: string;
}

export function calculateRiskScore(probability: number, impact: number): RiskScoreEvaluation {
  const safeP = Math.max(1, Math.min(5, Math.round(probability || 1)));
  const safeI = Math.max(1, Math.min(5, Math.round(impact || 1)));
  const score = safeP * safeI;

  let level: RiskLevelLabel = 'Low';
  let levelBn = 'Low Risk (১–৪)';
  if (score >= 16) {
    level = 'Critical';
    levelBn = 'Critical Risk (১৬–২৫)';
  } else if (score >= 10) {
    level = 'High';
    levelBn = 'High Risk (১০–১৫)';
  } else if (score >= 5) {
    level = 'Moderate';
    levelBn = 'Moderate Risk (৫–৯)';
  }

  return {
    probability: safeP,
    impact: safeI,
    score,
    level,
    levelBn,
  };
}

