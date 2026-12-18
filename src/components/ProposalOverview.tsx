import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Lock,
  Mail,
  MapPin,
  Phone,
  Scale,
  ShieldAlert,
} from 'lucide-react';
import {
  APPROVAL_MATRIX,
  COMPANY_PROFILE,
  COMPANY_VALUES_AND_SLOGANS,
  COMPLIANCE_CHECKLIST,
  DECISION_LEVELS,
  DECISION_TRACKER_DEFAULTS,
  DOA_CLAUSES,
  EXECUTIVE_GOVERNANCE_TRIAD,
  FIRST_30_DAYS_PLAN,
  ORG_DEPARTMENTS,
  RBAC_TIERS,
  REPORTING_CADENCES,
  RISK_REGISTER,
  ROADMAP_PHASES,
  SAKIB_CHARTER,
  STRATEGIC_RECOMMENDATIONS,
  TEN_POINT_RESOLUTION,
  TWELVE_MONTH_GOALS,
  TWELVE_WEEK_GANTT,
} from '../data/proposalData';
import { calculateRiskScore, formatBDT } from '../utils/engineeringLogic';
import { ResilientImage } from './ResilientImage';

export interface ManagementDecisionState {
  statuses: Record<string, 'Pending Review' | 'Approved' | 'Deferred'>;
  initialInvestmentNote: string;
  currentStaffCount: string;
  legalDocsStatus: string;
  mdRemarks: string;
}

interface ProposalOverviewProps {
  onNavigate: (tab: 'services' | 'boq' | 'ai' | 'workspace') => void;
  onPrint: () => void;
  decisionState: ManagementDecisionState;
  onUpdateDecisionState: (next: ManagementDecisionState) => void;
}

export function ProposalOverview({
  onNavigate,
  onPrint,
  decisionState,
  onUpdateDecisionState,
}: ProposalOverviewProps) {
  const [simProb, setSimProb] = useState(3);
  const [simImpact, setSimImpact] = useState(4);
  const simulatedRisk = calculateRiskScore(simProb, simImpact);

  const handleDecisionChange = (
    id: string,
    status: 'Pending Review' | 'Approved' | 'Deferred'
  ) => {
    onUpdateDecisionState({
      ...decisionState,
      statuses: {
        ...decisionState.statuses,
        [id]: status,
      },
    });
  };

  const approvedCount = DECISION_TRACKER_DEFAULTS.filter(
    (d) => (decisionState.statuses[d.id] ?? d.defaultStatus) === 'Approved'
  ).length;

  return (
    <div className="space-y-16">
      {/* Executive Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-8">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-amber-700">
              <span>{COMPANY_PROFILE.since}</span>
              <span aria-hidden="true">·</span>
              <span>{COMPANY_PROFILE.tagline}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span className="w-full sm:w-auto text-slate-600 sm:text-amber-700">
                {COMPANY_PROFILE.pillars}
              </span>
            </div>

            <div className="space-y-2.5">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-slate-900 leading-tight">
                {COMPANY_PROFILE.nameBn} — বিজনেস ডেভেলপমেন্ট ও অপারেশনাল মাস্টার প্রপোজাল
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                {COMPANY_PROFILE.completeTagline}। ২০০৭ সালের অভিজ্ঞতাকে ভিত্তি করে একটি
                সুসংগঠিত ইঞ্জিনিয়ারিং, কনস্ট্রাকশন, ইন্টেরিয়র ও সাপ্লাই ম্যানেজমেন্ট কোম্পানি
                হিসেবে গড়ে তোলার পূর্ণাঙ্গ ২০-অধ্যায়ের ব্যবসায়িক ও অপারেশনাল রূপরেখা।
              </p>
              <p className="text-sm font-semibold text-amber-800 pt-1">
                আমাদের মূলমন্ত্র: {COMPANY_VALUES_AND_SLOGANS.coreSloganBn}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-sm text-slate-700">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-500">Hotline</div>
                  <div className="font-mono font-medium tabular-nums">
                    {COMPANY_PROFILE.hotline}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-500">Official E-mail</div>
                  <div className="font-medium break-all">{COMPANY_PROFILE.email}</div>
                </div>
              </div>
              <div className="sm:col-span-2 flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-500">Corporate Office</div>
                  <div className="text-slate-700">{COMPANY_PROFILE.office}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-6 mt-6 border-t border-slate-100 no-print">
            <button
              type="button"
              onClick={() => onNavigate('boq')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Budget, BOQ &amp; Team Plan</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>5 Divisions &amp; 12-Step SOP</span>
            </button>
            <button
              type="button"
              onClick={onPrint}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Print Executive Copy</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[280px]">
          <ResilientImage
            src={COMPANY_PROFILE.heroImage}
            alt="Architectural facade and urban building execution by Babul Engineering in Dhaka"
            fallbackTitle="Babul Engineering · Architecture & Construction"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Executive KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white border border-slate-200 rounded-xl p-6">
        <div className="space-y-1">
          <div className="text-xs text-slate-500">Business Architecture</div>
          <div className="text-2xl font-bold text-slate-900 tabular-nums">5 Divisions</div>
          <div className="text-xs text-slate-600">8 Core + 12 New Services</div>
        </div>
        <div className="space-y-1">
          <div className="text-xs text-slate-500">Governance Structure</div>
          <div className="text-2xl font-bold text-slate-900">3-Pillar Charter</div>
          <div className="text-xs text-slate-600">Founder · Chairman · Advisor Lead</div>
        </div>
        <div className="space-y-1">
          <div className="text-xs text-slate-500">Lean Setup Budget</div>
          <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
            {formatBDT(130000)}
          </div>
          <div className="text-xs text-slate-600">৳41,000/mo Sample Operating Cost</div>
        </div>
        <div className="space-y-1">
          <div className="text-xs text-slate-500">90-Day Sales Target</div>
          <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
            40 Leads · 2+ Deals
          </div>
          <div className="text-xs text-slate-600">25 / 30 / 25 / 20% Milestone Cashflow</div>
        </div>
      </section>

      {/* Executive Leadership, Guardianship & Shared Vision */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <div className="text-xs font-medium text-amber-700">
              Executive Leadership Charter · Our Plan &amp; Shared Dream
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              যৌথ নেতৃত্ব, অভিভাবকত্ব ও আমাদের স্বপ্ন — {COMPANY_PROFILE.nameEn}
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            Clear Ownership · Family Guardianship · Accountable Execution
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {EXECUTIVE_GOVERNANCE_TRIAD.map((member) => (
            <article
              key={member.id}
              className={`rounded-xl p-6 flex flex-col justify-between space-y-5 border ${
                member.id === 'founder-ceo'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : member.id === 'chairman'
                    ? 'bg-white text-slate-900 border-amber-700/40'
                    : 'bg-white text-slate-900 border-slate-200'
              }`}
            >
              <div className="space-y-3">
                <div
                  className={`text-xs font-mono font-semibold ${
                    member.id === 'founder-ceo' ? 'text-amber-300' : 'text-amber-800'
                  }`}
                >
                  {member.badge}
                </div>
                <div>
                  <h3
                    className={`text-xl font-bold ${
                      member.id === 'founder-ceo' ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {member.roleTitle}
                  </h3>
                  <div
                    className={`text-xs font-semibold mt-0.5 ${
                      member.id === 'founder-ceo' ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    {member.personLabel}
                  </div>
                  <div
                    className={`text-xs mt-0.5 ${
                      member.id === 'founder-ceo' ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {member.subtitle}
                  </div>
                </div>
                <ul
                  className={`space-y-2 text-xs leading-relaxed pt-2 border-t ${
                    member.id === 'founder-ceo'
                      ? 'border-slate-800 text-slate-200'
                      : 'border-slate-100 text-slate-700'
                  }`}
                >
                  {member.summaryPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span
                        className={`font-bold shrink-0 ${
                          member.id === 'founder-ceo' ? 'text-amber-300' : 'text-amber-700'
                        }`}
                      >
                        ·
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={`pt-3 border-t text-[11px] font-medium ${
                  member.id === 'founder-ceo'
                    ? 'border-slate-800 text-amber-200'
                    : 'border-slate-100 text-amber-900'
                }`}
              >
                {member.authorityTag}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Our Work Philosophy, Positive Ethics & Team Slogans */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <div className="text-xs font-medium text-amber-700">
              Company Culture, Positive Ethics &amp; Team Mottos
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              আমাদের কর্মদর্শন, বিশ্বাস ও দলীয় স্লোগান
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            Positive Work · Earning Trust · Collective Inspiration
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Core Philosophy & Company Slogan */}
          <div className="lg:col-span-5 bg-slate-900 text-white rounded-xl p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="text-xs font-medium text-amber-300">
                {COMPANY_VALUES_AND_SLOGANS.coreSloganSubEn}
              </div>
              <blockquote className="text-2xl font-bold text-white leading-snug">
                {COMPANY_VALUES_AND_SLOGANS.coreSloganBn}
              </blockquote>
              <p className="text-sm text-slate-300 leading-relaxed">
                {COMPANY_VALUES_AND_SLOGANS.ethicsStatement}
              </p>
            </div>

            <div className="divide-y divide-slate-800 border-t border-slate-800 pt-2">
              {COMPANY_VALUES_AND_SLOGANS.philosophyPillars.map((pillar) => (
                <div key={pillar.no} className="py-3 first:pt-3 last:pb-0 space-y-1">
                  <div className="text-xs font-semibold text-amber-300">
                    {pillar.no}. {pillar.titleBn}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{pillar.detailBn}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Marketing Team & Engineering/Workers Team Slogans */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between divide-y divide-slate-200">
            {COMPANY_VALUES_AND_SLOGANS.teamSlogans.map((team, idx) => (
              <div
                key={team.code}
                className={`${idx === 0 ? 'pb-6' : 'pt-6'} space-y-2.5 flex-1 flex flex-col justify-center`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-amber-800">
                    {team.code}. {team.teamNameBn}
                  </span>
                  <span className="text-slate-500">{team.teamRoleEn}</span>
                </div>
                <blockquote className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                  {team.sloganBn}
                </blockquote>
                <p className="text-sm text-slate-600 leading-relaxed">{team.commitmentBn}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Part 01 · Executive Summary & Author Charter */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
          <div className="flex items-start gap-4">
            <div className="w-20 h-20 rounded-lg overflow-hidden border border-slate-200 shrink-0">
              <ResilientImage
                src={COMPANY_PROFILE.sakibPortrait}
                alt="MD Sakib Miah, Advisor to Founder & CEO and Engineering & Operations Lead at Babul Engineering"
                fallbackTitle="MD Sakib Miah"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 space-y-0.5">
              <h2 className="text-lg font-bold text-slate-900 leading-snug">
                {SAKIB_CHARTER.titleLine1}
              </h2>
              <p className="text-xs font-semibold text-amber-800 leading-snug">
                {SAKIB_CHARTER.titleLine2}
              </p>
              <p className="text-xs font-semibold text-slate-800 leading-snug">
                {SAKIB_CHARTER.titleLine3}
              </p>
              <p className="text-[11px] font-mono font-semibold text-slate-500 tracking-wide pt-0.5">
                {SAKIB_CHARTER.companyLine}
              </p>
            </div>
          </div>

          <div className="space-y-2.5 text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
              <Building2 className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
              <span>প্রস্তাবিত দায়িত্ব ও সুশাসন কাঠামো</span>
            </div>
            <p>{SAKIB_CHARTER.governanceNote}</p>
          </div>

          <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1">
            <div>
              Qualification:{' '}
              <span className="font-semibold text-slate-900">
                {SAKIB_CHARTER.qualification}
              </span>
            </div>
            <div>
              Reporting:{' '}
              <span className="font-medium text-slate-800">
                {SAKIB_CHARTER.reportingLine}
              </span>
            </div>
            <div className="font-mono tabular-nums text-slate-800 font-medium pt-0.5">
              Initial Salary: {formatBDT(SAKIB_CHARTER.startingSalaryBdt)}/mo · Written DOA
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-8 space-y-5">
          <div className="space-y-1">
            <div className="text-xs font-medium text-amber-700">
              Part 01 · Executive Summary &amp; Strategic Positioning
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              ০১. এক্সিকিউটিভ সামারি ও ১২ মাসের কৌশলগত লক্ষ্যমাত্রা
            </h2>
          </div>

          <div className="space-y-3 text-[15px] text-slate-700 leading-relaxed">
            <p>
              <strong>বাবুল ইঞ্জিনিয়ারিং (প্রতিষ্ঠিত ২০০৭)</strong>-কে কেবল একটি সাধারণ
              কনস্ট্রাকশন সার্ভিস প্রতিষ্ঠান নয়, বরং একটি পূর্ণাঙ্গ{' '}
              <strong>Engineering, Construction, Interior &amp; Supply Management Company</strong>{' '}
              হিসেবে গড়ে তোলার জন্য এই মাস্টার প্রপোজালটি প্রস্তুত করা হয়েছে।
            </p>
            <p>
              এই কাঠামোর মাধ্যমে <strong>ফাউন্ডার ও সিইও জনাব বাবুল সাহেব</strong>-এর পূর্ণ মালিকানা
              ও চূড়ান্ত সিদ্ধান্তের অধীনে এবং <strong>চেয়ারম্যান (ম্যাডাম)</strong>-এর মাসিক
              অভিভাবকসুলভ পর্যবেক্ষণে এস্টিমেশন, ডিজাইন, সাইট সুপারভিশন, প্রকিউরমেন্ট, মিস্ত্রী
              রোস্টার এবং ডকুমেন্টেশনকে একটি স্বচ্ছ ও জবাবদিহিমূলক সিস্টেমে নিয়ে আসা হবে—যাতে
              আমাদের যৌথ পরিকল্পনা ও স্বপ্ন বাস্তবে রূপ নেয়।
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-800 leading-relaxed">
            <span className="font-semibold text-slate-900">কাজের সমন্বয় নীতি: </span>
            {SAKIB_CHARTER.approvalRule}
          </div>
        </div>
      </section>

      {/* 12-Month Goals Table */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="text-xs font-medium text-amber-700">12-Month Institutional Objectives</div>
            <h2 className="text-2xl font-bold text-slate-900">
              ১২ মাসের প্রাতিষ্ঠানিক লক্ষ্যমাত্রা (১২টি মূল ক্ষেত্র)
            </h2>
          </div>
          <span className="text-xs text-slate-500">Service Area: {COMPANY_PROFILE.serviceArea}</span>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4 w-16">ক্রমিক</th>
                <th className="py-3 px-4">ক্ষেত্র (Area)</th>
                <th className="py-3 px-4">১২ মাসের সুনির্দিষ্ট লক্ষ্য (Target Outcome)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {TWELVE_MONTH_GOALS.map((g) => (
                <tr key={g.no} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-mono font-semibold text-amber-800">{g.no}</td>
                  <td className="py-3 px-4 font-semibold text-slate-900">
                    {g.areaBn}{' '}
                    <span className="font-normal text-xs text-slate-500">({g.area})</span>
                  </td>
                  <td className="py-3 px-4 text-slate-700">{g.goal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Part 03 · Organizational Chart & 6 Departments */}
      <section className="space-y-6">
        <div>
          <div className="text-xs font-medium text-amber-700">Part 03 · Organizational Structure</div>
          <h2 className="text-2xl font-bold text-slate-900">
            ০২. প্রস্তাবিত সাংগঠনিক কাঠামো (Organogram ও ৬টি বিভাগ)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            কাজ ও প্রজেক্ট বাড়ার সাথে সাথে ধাপে ধাপে এই ৬টি বিভাগের মাধ্যমে অপারেশন বিস্তৃত হবে।
          </p>
        </div>

        {/* Clean Structural Hierarchy Diagram */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl">
              <div className="border border-slate-900 bg-slate-900 text-white rounded-lg p-4 text-left">
                <div className="text-xs text-amber-300 font-medium">
                  01 · Ownership &amp; Final Decision Authority
                </div>
                <div className="text-base font-bold mt-0.5">Founder &amp; CEO — জনাব বাবুল সাহেব</div>
                <div className="text-xs text-slate-300 mt-1 leading-relaxed">
                  কোম্পানির মালিক · টাকা, চুক্তি, বড় কাজ ও নতুন পার্টনারশিপ তাঁর অনুমোদন ছাড়া হবে না।
                </div>
              </div>

              <div className="border border-amber-700/50 bg-slate-50 text-slate-900 rounded-lg p-4 text-left">
                <div className="text-xs text-amber-800 font-medium">
                  02 · Guardian &amp; Monthly Board Oversight
                </div>
                <div className="text-base font-bold mt-0.5">Chairman — ম্যাডাম</div>
                <div className="text-xs text-slate-700 mt-1 leading-relaxed">
                  কোম্পানির অভিভাবক · মাসে একবার রিপোর্ট ও হিসাব দেখা; বড় জমি, বড় বিনিয়োগ ও বড় পার্টনারশিপে সম্মতি।
                </div>
              </div>
            </div>

            <div className="w-px h-5 bg-slate-300" aria-hidden="true" />

            <div className="w-full max-w-lg border border-amber-700 bg-amber-50/60 rounded-lg p-4">
              <div className="text-xs text-amber-800 font-semibold">
                {SAKIB_CHARTER.companyLine} · Direct Reporting under Written DOA
              </div>
              <div className="text-base font-bold text-slate-900 mt-0.5">
                {SAKIB_CHARTER.titleLine1}
              </div>
              <div className="text-xs font-semibold text-slate-800">
                {SAKIB_CHARTER.titleLine2} · {SAKIB_CHARTER.titleLine3}
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                {SAKIB_CHARTER.qualification} · Estimation, BOQ, Site Supervision &amp; Monthly Reporting
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-3 border-t border-slate-100">
            {ORG_DEPARTMENTS.map((dept) => (
              <div
                key={dept.id}
                className="border border-slate-200 rounded-lg p-4 bg-slate-50/50 space-y-2"
              >
                <div className="text-xs font-mono font-semibold text-amber-800">{dept.title}</div>
                <div className="text-sm font-bold text-slate-900">{dept.titleBn}</div>
                <div className="text-xs text-slate-600">{dept.lead}</div>
                <ul className="space-y-1 text-xs text-slate-700 pt-1">
                  {dept.scope.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <span className="text-amber-700 font-bold">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Part 04 · 3-Level Decision Architecture, Approval Matrix, DOA & 3-Tier RBAC */}
      <section className="space-y-6">
        <div>
          <div className="text-xs font-medium text-amber-700">
            Part 04 · Governance, Delegation of Authority &amp; RBAC
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            ০৩. সিদ্ধান্ত গ্রহণ কাঠামো, অনুমোদন ম্যাট্রিক্স (DOA) ও তথ্য সুরক্ষা (RBAC)
          </h2>
        </div>

        {/* 3 Decision Levels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DECISION_LEVELS.map((lvl) => (
            <div key={lvl.level} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <div className="text-xs font-mono font-semibold text-amber-800">{lvl.level}</div>
              <div className="text-base font-bold text-slate-900">{lvl.owner}</div>
              <p className="text-xs text-slate-700 leading-relaxed">{lvl.scope}</p>
            </div>
          ))}
        </div>

        {/* 12-Item Approval Matrix Table */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">কাজের ক্ষেত্র (Work Area)</th>
                <th className="py-3 px-4">অপারেশনস লিডের ভূমিকা (MD Sakib Miah)</th>
                <th className="py-3 px-4">চূড়ান্ত অনুমোদন (Final Authority)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {APPROVAL_MATRIX.map((row) => (
                <tr key={row.workArea} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-semibold text-slate-900">{row.workArea}</td>
                  <td className="py-3 px-4 text-slate-700">{row.sakibRole}</td>
                  <td className="py-3 px-4 font-medium text-amber-900">{row.finalApproval}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Written DOA Clauses + 3-Tier RBAC */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-amber-700" aria-hidden="true" />
              <h3 className="text-base font-bold text-slate-900">
                লিখিত Delegation of Authority (DOA) পরিধি
              </h3>
            </div>
            <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
              {DOA_CLAUSES.map((clause) => (
                <li key={clause} className="pb-2 border-b border-slate-100 last:border-b-0 last:pb-0">
                  {clause}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-amber-700" aria-hidden="true" />
              <h3 className="text-base font-bold text-slate-900">
                ৩-স্তরের তথ্য শ্রেণিবিন্যাস ও অ্যাক্সেস নিয়ন্ত্রণ (RBAC Governance)
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {RBAC_TIERS.map((tier) => (
                <div
                  key={tier.level}
                  className="border border-slate-200 rounded-lg p-4 bg-slate-50/60 space-y-2"
                >
                  <div className="text-xs font-mono font-semibold text-amber-800">{tier.level}</div>
                  <div className="text-sm font-bold text-slate-900">{tier.labelBn}</div>
                  <div className="text-[11px] text-slate-500">Access: {tier.audience}</div>
                  <ul className="space-y-1 text-xs text-slate-700 pt-1">
                    {tier.items.map((it) => (
                      <li key={it}>· {it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Part 07 & 15 · 90-Day Roadmap, Visual 12-Week Gantt & First 30 Days */}
      <section className="space-y-6">
        <div>
          <div className="text-xs font-medium text-amber-700">
            Part 07 &amp; 15 · Execution Plan &amp; Schedule
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            ০৪. ৯০-দিনের রোডম্যাপ ও ১২-সপ্তাহের গ্যান্ট চার্ট (Gantt Execution Schedule)
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {ROADMAP_PHASES.map((phase) => (
            <div
              key={phase.phase}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-amber-800">{phase.phase}</span>
                  <span className="text-slate-500">{phase.timeframe}</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{phase.titleBn}</h3>
                  <p className="text-xs text-slate-500">{phase.title}</p>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {phase.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-amber-700 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-3 border-t border-slate-100 space-y-1 text-xs">
                <div className="font-semibold text-slate-900">{phase.revenueTarget}</div>
                <div className="text-slate-500">Deliverables: {phase.deliverables.join(' · ')}</div>
              </div>
            </div>
          ))}
        </div>

        {/* 12-Week Visual Gantt Chart */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 overflow-x-auto">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-base font-bold text-slate-900">
              12-Week Execution Timeline (W1 – W12)
            </h3>
            <span className="text-xs text-slate-500">Phase 01 (W1–4) · Phase 02 (W5–8) · Phase 03 (W9–12)</span>
          </div>

          <div className="min-w-[680px]">
            <div className="grid grid-cols-12 gap-2 text-[11px] font-mono text-slate-500 border-b border-slate-200 pb-2">
              <div className="col-span-5 font-sans font-semibold text-slate-700">Milestone Activity</div>
              <div className="col-span-7 grid grid-cols-12 text-center">
                {Array.from({ length: 12 }, (_, idx) => (
                  <span key={idx}>W{idx + 1}</span>
                ))}
              </div>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              {TWELVE_WEEK_GANTT.map((track) => (
                <div key={track.activity} className="grid grid-cols-12 gap-2 py-2.5 items-center">
                  <div className="col-span-5 pr-2">
                    <div className="font-semibold text-slate-900">{track.activityBn}</div>
                    <div className="text-[11px] text-slate-500">{track.owner}</div>
                  </div>
                  <div className="col-span-7 grid grid-cols-12 gap-1 items-center">
                    {Array.from({ length: 12 }, (_, idx) => {
                      const weekNum = idx + 1;
                      const active = weekNum >= track.startWeek && weekNum <= track.endWeek;
                      return (
                        <div
                          key={weekNum}
                          className={`h-3 rounded-sm ${
                            active
                              ? track.phase === 'Phase 01'
                                ? 'bg-slate-800'
                                : track.phase === 'Phase 02'
                                  ? 'bg-amber-700'
                                  : 'bg-emerald-700'
                              : 'bg-slate-100'
                          }`}
                          title={`${track.activity} · Week ${weekNum}`}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* First 30 Days Week-by-Week */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FIRST_30_DAYS_PLAN.map((w) => (
            <div key={w.week} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
              <div className="text-xs font-mono font-semibold text-amber-800">{w.week}</div>
              <h3 className="text-sm font-bold text-slate-900">{w.titleBn}</h3>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {w.tasks.map((t) => (
                  <li key={t}>· {t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Part 11 · Risk Management Register + Live Risk Scorer */}
      <section className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-amber-700">
              Part 11 · Risk Management &amp; Internal Control
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              ০৫. ১২-পয়েন্ট রিস্ক রেজিস্টার ও স্কোরিং সিস্টেম (Probability × Impact)
            </h2>
          </div>

          {/* Interactive Risk Score Calculator */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center gap-4 text-xs no-print">
            <div>
              <label htmlFor="risk-prob" className="block text-slate-600 font-medium mb-1">
                Probability (1–5)
              </label>
              <input
                id="risk-prob"
                type="number"
                min={1}
                max={5}
                value={simProb}
                onChange={(e) => setSimProb(Number(e.target.value) || 1)}
                className="w-16 px-2 py-1 rounded border border-slate-300 font-mono tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="risk-impact" className="block text-slate-600 font-medium mb-1">
                Impact (1–5)
              </label>
              <input
                id="risk-impact"
                type="number"
                min={1}
                max={5}
                value={simImpact}
                onChange={(e) => setSimImpact(Number(e.target.value) || 1)}
                className="w-16 px-2 py-1 rounded border border-slate-300 font-mono tabular-nums"
              />
            </div>
            <div className="pl-3 border-l border-slate-200">
              <div className="text-slate-500">Risk Rating</div>
              <div
                data-testid="risk-score-output"
                className={`font-mono font-bold tabular-nums ${
                  simulatedRisk.level === 'Critical'
                    ? 'text-red-700'
                    : simulatedRisk.level === 'High'
                      ? 'text-amber-700'
                      : 'text-slate-900'
                }`}
              >
                Score {simulatedRisk.score}/25 · {simulatedRisk.levelBn}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Risk Area</th>
                <th className="py-3 px-4">Score (P×I)</th>
                <th className="py-3 px-4">Mitigation &amp; Control Action</th>
                <th className="py-3 px-4">Owner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {RISK_REGISTER.map((r) => {
                const evalRes = calculateRiskScore(r.probability, r.impact);
                return (
                  <tr key={r.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 align-top">
                      <div className="font-semibold text-slate-900">{r.riskBn}</div>
                      <div className="text-xs text-slate-500">
                        {r.category} · {r.risk}
                      </div>
                    </td>
                    <td className="py-3 px-4 align-top whitespace-nowrap font-mono text-xs tabular-nums">
                      <span
                        className={
                          evalRes.level === 'Critical'
                            ? 'font-bold text-red-700'
                            : evalRes.level === 'High'
                              ? 'font-semibold text-amber-800'
                              : 'text-slate-700'
                        }
                      >
                        {evalRes.score} ({evalRes.level})
                      </span>
                    </td>
                    <td className="py-3 px-4 align-top text-slate-700 leading-relaxed max-w-xl">
                      {r.mitigation}
                    </td>
                    <td className="py-3 px-4 align-top whitespace-nowrap text-xs font-medium text-slate-800">
                      {r.owner}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Part 12 & 14 · Reporting System + Legal & Regulatory Compliance */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-4">
          <div>
            <div className="text-xs font-medium text-amber-700">
              Part 12 · Management Reporting System
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              ০৬. দৈনিক, সাপ্তাহিক ও মাসিক রিপোর্টিং কাঠামো
            </h2>
          </div>

          <div className="space-y-3">
            {REPORTING_CADENCES.map((rep) => (
              <div
                key={rep.cadence}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-amber-800">{rep.cadence}</span>
                  <span className="text-slate-500">{rep.owner}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{rep.titleBn}</h3>
                <ul className="space-y-1 text-xs text-slate-700">
                  {rep.items.map((it) => (
                    <li key={it}>· {it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div>
            <div className="text-xs font-medium text-amber-700">
              Part 14 · Legal, Tax &amp; RAJUK ECPS Compliance
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              ০৭. আইনি, কর ও প্রকৌশল কমপ্লায়েন্স চেকলিস্ট
            </h2>
          </div>

          <div className="space-y-3">
            {COMPLIANCE_CHECKLIST.map((comp) => (
              <div
                key={comp.code}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-amber-800">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {comp.code}. {comp.title}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{comp.titleBn}</h3>
                <p className="text-xs text-slate-700 leading-relaxed">{comp.requirement}</p>
                <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                  নোট: {comp.verificationNote}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Part 16 & 18 · Strategic Recommendations + 10-Point Resolution */}
      <section className="space-y-6">
        <div>
          <div className="text-xs font-medium text-amber-700">
            Part 16 &amp; 18 · Final Recommendations &amp; Board Resolution
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            ০৮. ৬টি কৌশলগত সুপারিশ ও ১০-দফা ব্যবস্থাপনা প্রস্তাবনা
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {STRATEGIC_RECOMMENDATIONS.map((rec) => (
            <div key={rec.no} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <div className="text-xs font-mono font-semibold text-amber-800">
                Recommendation {rec.no}
              </div>
              <h3 className="text-base font-bold text-slate-900">{rec.title}</h3>
              <p className="text-xs text-slate-700 leading-relaxed">{rec.detail}</p>
            </div>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-amber-700" aria-hidden="true" />
            <h3 className="text-base font-bold text-slate-900">
              Management Resolution Summary (১০-দফা সিদ্ধান্ত সারাংশ)
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700">
            {TEN_POINT_RESOLUTION.map((point) => (
              <div key={point} className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Part 20 · Interactive Management Decision Tracker (Boss Meeting Alignment) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-medium text-amber-700">
              <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
              <span>Part 20 · Alignment Meeting Tracker</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              বোর্ড মিটিং সিদ্ধান্ত ট্র্যাকার ({approvedCount}/{DECISION_TRACKER_DEFAULTS.length} Approved)
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            Auto-saved locally for Founder &amp; CEO and Chairman review session
          </span>
        </div>

        <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
          {DECISION_TRACKER_DEFAULTS.map((item) => {
            const currentStatus = decisionState.statuses[item.id] ?? item.defaultStatus;
            return (
              <div
                key={item.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="font-semibold text-sm text-slate-900">{item.titleBn}</div>
                  <div className="text-xs text-slate-500">{item.title}</div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {(['Pending Review', 'Approved', 'Deferred'] as const).map((statusOption) => (
                    <button
                      key={statusOption}
                      type="button"
                      onClick={() => handleDecisionChange(item.id, statusOption)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                        currentStatus === statusOption
                          ? statusOption === 'Approved'
                            ? 'bg-emerald-700 text-white border-emerald-700'
                            : statusOption === 'Deferred'
                              ? 'bg-slate-700 text-white border-slate-700'
                              : 'bg-amber-700 text-white border-amber-700'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {statusOption}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label htmlFor="tracker-investment" className="block font-semibold text-slate-700 mb-1">
              Initial Investment Capacity Note
            </label>
            <input
              id="tracker-investment"
              type="text"
              value={decisionState.initialInvestmentNote}
              onChange={(e) =>
                onUpdateDecisionState({
                  ...decisionState,
                  initialInvestmentNote: e.target.value,
                })
              }
              placeholder="e.g., ৳1,30,000 in 2 phases"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label htmlFor="tracker-staff" className="block font-semibold text-slate-700 mb-1">
              Current Office / Site Staff Count
            </label>
            <input
              id="tracker-staff"
              type="text"
              value={decisionState.currentStaffCount}
              onChange={(e) =>
                onUpdateDecisionState({
                  ...decisionState,
                  currentStaffCount: e.target.value,
                })
              }
              placeholder="e.g., Founder & CEO + Chairman + MD Sakib Miah + Crew"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label htmlFor="tracker-legal" className="block font-semibold text-slate-700 mb-1">
              Existing Trade License / TIN Status
            </label>
            <input
              id="tracker-legal"
              type="text"
              value={decisionState.legalDocsStatus}
              onChange={(e) =>
                onUpdateDecisionState({
                  ...decisionState,
                  legalDocsStatus: e.target.value,
                })
              }
              placeholder="e.g., Trade License active, TIN check"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
        </div>
      </section>

      {/* Part 19 · Printable Executive Approval & 3-Party Sign-Off Page */}
      <section className="bg-white border-2 border-slate-300 rounded-xl p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <div className="text-xs font-mono font-semibold text-slate-500">
              Part 19 · Formal Approval &amp; Governance Sign-Off Record
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              BABUL ENGINEERING — Executive Authorization &amp; Sign-Off Sheet
            </h2>
          </div>
          <span className="text-xs font-mono font-semibold text-amber-800">
            Status: Proposed — Effective Upon Founder &amp; CEO Approval
          </span>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">
          উপরোক্ত ২০-অধ্যায়ের বিজনেস ডেভেলপমেন্ট ও অপারেশনাল মাস্টার প্রপোজাল, লিন বাজেট, লিখিত
          Delegation of Authority (DOA), আমাদের ইতিবাচক কর্মদর্শন এবং যৌথ নেতৃত্ব কাঠামো
          ফাউন্ডার ও সিইও জনাব বাবুল সাহেবের চূড়ান্ত অনুমোদন এবং চেয়ারম্যান (ম্যাডাম)-এর
          অভিভাবকসুলভ সম্মতির জন্য বিনীতভাবে উপস্থাপন করা হলো।
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="border border-slate-200 rounded-lg p-5 flex flex-col justify-between space-y-8 bg-slate-50/40">
            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-500">Submitted By</div>
              <div className="space-y-0.5">
                <div className="text-base font-bold text-slate-900">{SAKIB_CHARTER.titleLine1}</div>
                <div className="text-xs font-semibold text-amber-800">{SAKIB_CHARTER.titleLine2}</div>
                <div className="text-xs font-semibold text-slate-800">{SAKIB_CHARTER.titleLine3}</div>
                <div className="text-[11px] font-mono text-slate-600 pt-0.5">
                  {SAKIB_CHARTER.companyLine}
                </div>
              </div>
            </div>
            <div className="pt-6 border-t border-slate-300 flex justify-between text-xs text-slate-500">
              <span>Signature</span>
              <span>Date: ____ / ____ / 2026</span>
            </div>
          </div>

          <div className="border border-slate-900/20 rounded-lg p-5 flex flex-col justify-between space-y-8 bg-white">
            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-500">
                Approved By (Final Authority)
              </div>
              <div className="space-y-1">
                <div className="text-base font-bold text-slate-900">
                  Founder &amp; CEO — জনাব বাবুল সাহেব
                </div>
                <div className="text-xs font-medium text-slate-700">
                  Proprietor &amp; Chief Executive Officer
                </div>
                <div className="text-xs text-slate-600">
                  {COMPANY_PROFILE.nameEn} ({COMPANY_PROFILE.since}) · চূড়ান্ত সিদ্ধান্ত: অর্থ, চুক্তি, বড় কাজ ও পার্টনারশিপ
                </div>
              </div>
            </div>
            <div className="pt-6 border-t border-slate-300 flex justify-between text-xs text-slate-500">
              <span>Founder &amp; CEO Seal</span>
              <span>Date: ____ / ____ / 2026</span>
            </div>
          </div>

          <div className="border border-amber-700/30 rounded-lg p-5 flex flex-col justify-between space-y-8 bg-amber-50/30">
            <div className="space-y-3">
              <div className="text-xs font-semibold text-amber-800">
                Guardian Concurrence
              </div>
              <div className="space-y-1">
                <div className="text-base font-bold text-slate-900">
                  Chairman — ম্যাডাম
                </div>
                <div className="text-xs font-medium text-slate-700">
                  Company Guardian &amp; Board Chair
                </div>
                <div className="text-xs text-slate-600">
                  মাসিক রিপোর্ট ও হিসাব পর্যবেক্ষণ; বড় জমি, বড় বিনিয়োগ ও বড় পার্টনারশিপে সম্মতি
                </div>
              </div>
            </div>
            <div className="pt-6 border-t border-slate-300 flex justify-between text-xs text-slate-500">
              <span>Chairman Signature</span>
              <span>Date: ____ / ____ / 2026</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
