import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBoqEstimate,
  calculateCompensationProjection,
  calculateFinancialScenarios,
  calculateRiskScore,
  cosineSimilarity,
  rankBySimilarity,
  validateTeamHire,
} from './engineeringLogic';

test('calculateBoqEstimate computes accurate BDT totals and 100% stage split', () => {
  const result = calculateBoqEstimate({
    areaPerFloorSqft: 1200,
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

  assert.equal(result.totalAreaSqft, 2400);
  // 1750 + 680 + 210 + 320 + 145 = 3105 per sqft
  assert.equal(result.directConstructionCostBdt, 2400 * 3105);
  assert.equal(result.companyMarginBdt, Math.round(2400 * 3105 * 0.15));
  assert.equal(
    result.clientTotalQuoteBdt,
    result.directConstructionCostBdt + result.companyMarginBdt
  );
  const stageSum = result.paymentSchedule.reduce((acc, s) => acc + s.amountBdt, 0);
  assert.equal(stageSum, result.clientTotalQuoteBdt);
  assert.ok(result.materials.cementBags > 0);
  assert.ok(result.materials.msRodTons > 0);
});

test('calculateBoqEstimate respects disabled modules', () => {
  const interiorOnly = calculateBoqEstimate({
    areaPerFloorSqft: 1000,
    floors: 1,
    tier: 'economy',
    modules: {
      structure: false,
      interior: true,
      aluminumGlass: false,
      mep: false,
      ssMsGrill: false,
    },
    marginPercent: 10,
    sakibIncentivePercent: 5,
  });

  assert.equal(interiorOnly.directConstructionCostBdt, 420000);
  assert.equal(interiorOnly.materials.msRodTons, 0);
  assert.equal(interiorOnly.materials.tilesSqft, 880);
});

test('calculateCompensationProjection models Sakib growth from 15,000 BDT base', () => {
  const proj = calculateCompensationProjection({
    baseSalaryBdt: 15000,
    activeProjectsCount: 3,
    avgProjectValueBdt: 2000000,
    netMarginPercent: 15,
    sakibShareOfMarginPercent: 10,
    boqDesignFeeShareBdt: 8000,
  });

  assert.equal(proj.monthlyBaseBdt, 15000);
  // 3 * 2,000,000 / 6 = 1,000,000 monthly turnover; 15% margin = 150,000; 10% share = 15,000
  assert.equal(proj.monthlyProjectCommissionBdt, 15000);
  assert.equal(proj.totalMonthlyEarningsBdt, 38000);
});

test('cosineSimilarity and rankBySimilarity rank best match first', () => {
  assert.equal(Math.round(cosineSimilarity([1, 0], [1, 0]) * 1000), 1000);
  assert.equal(cosineSimilarity([1, 0], [0, 1]), 0);

  const ranked = rankBySimilarity(
    [0.9, 0.1],
    [
      {
        item: { id: 'a', category: 'Service', title: 'Soil Test', summary: 'Geotech' },
        embedding: [0.1, 0.9],
      },
      {
        item: { id: 'b', category: 'Service', title: 'BOQ & 3D', summary: 'Estimation' },
        embedding: [0.95, 0.05],
      },
    ],
    2
  );

  assert.equal(ranked[0].item.id, 'b');
  assert.ok(ranked[0].score > ranked[1].score);
});

test('validateTeamHire rejects blank or invalid entries', () => {
  assert.ok(
    validateTeamHire({
      name: '',
      role: 'Site Supervisor',
      department: 'Construction',
      monthlyBudgetBdt: 18000,
    }) !== null
  );
  assert.equal(
    validateTeamHire({
      name: 'Engr. Tariqul Islam',
      role: 'Junior Site Engineer',
      department: 'Construction',
      monthlyBudgetBdt: 16000,
    }),
    null
  );
});

test('calculateFinancialScenarios separates Revenue, Gross Profit, and Net Position', () => {
  const scenarios = calculateFinancialScenarios([
    {
      name: 'Scenario 1: Conservative',
      nameBn: 'রক্ষণশীল',
      monthlyRevenueBdt: 100000,
      grossMarginPercent: 15,
      monthlyOperatingExpenseBdt: 41000,
    },
    {
      name: 'Scenario 2: Moderate',
      nameBn: 'মধ্যম',
      monthlyRevenueBdt: 300000,
      grossMarginPercent: 18,
      monthlyOperatingExpenseBdt: 41000,
    },
    {
      name: 'Scenario 3: Growth',
      nameBn: 'প্রবৃদ্ধি',
      monthlyRevenueBdt: 500000,
      grossMarginPercent: 20,
      monthlyOperatingExpenseBdt: 41000,
    },
  ]);

  assert.equal(scenarios[0].grossProfitBdt, 15000);
  assert.equal(scenarios[0].netOperatingPositionBdt, -26000);
  assert.equal(scenarios[0].isSurplus, false);

  assert.equal(scenarios[1].grossProfitBdt, 54000);
  assert.equal(scenarios[1].netOperatingPositionBdt, 13000);
  assert.equal(scenarios[1].isSurplus, true);

  assert.equal(scenarios[2].grossProfitBdt, 100000);
  assert.equal(scenarios[2].netOperatingPositionBdt, 59000);
});

test('calculateRiskScore classifies 1-25 risk scores accurately', () => {
  assert.equal(calculateRiskScore(1, 3).level, 'Low');
  assert.equal(calculateRiskScore(2, 4).level, 'Moderate');
  assert.equal(calculateRiskScore(3, 4).level, 'High');
  assert.equal(calculateRiskScore(4, 5).level, 'Critical');
  assert.equal(calculateRiskScore(10, 10).score, 25);
});

