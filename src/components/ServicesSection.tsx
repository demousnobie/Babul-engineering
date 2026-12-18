import { useState } from 'react';
import { ArrowRight, Check, FolderCheck, Handshake, Truck, Users } from 'lucide-react';
import {
  BUSINESS_DIVISIONS,
  COMPANY_PROFILE,
  ELEVEN_LABOR_TRADES,
  NEW_SERVICES_EXPANSION,
  PARTNERSHIP_MODELS,
  SERVICES_CATALOG,
  STANDARD_DOCUMENTS_GROUPS,
  SUPPLIER_CATEGORIES,
  TWELVE_STEP_WORKFLOW,
  type DivisionCode,
  type ServiceItem,
} from '../data/proposalData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onEstimateService: (service: ServiceItem) => void;
}

type DivisionFilter = 'All' | DivisionCode;

export function ServicesSection({ onEstimateService }: ServicesSectionProps) {
  const [filter, setFilter] = useState<DivisionFilter>('All');

  const filtered =
    filter === 'All'
      ? SERVICES_CATALOG
      : SERVICES_CATALOG.filter((s) => s.divisionCode === filter);

  return (
    <div className="space-y-14">
      <header className="space-y-4">
        <div className="space-y-2 max-w-3xl">
          <div className="text-xs font-medium text-amber-700">
            Part 02, 05 &amp; 10 · Five Divisions · 12-Step SOP · Procurement &amp; Trades
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            ৫টি বিজনেস ডিভিশন, ২০টি সার্ভিস ও ১২-ধাপের প্রজেক্ট ওয়ার্কফ্লো
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            মূল ৮টি ইঞ্জিনিয়ারিং সার্ভিস, ৩টি সাপ্লাই-লেবার-পার্টনারশিপ লাইন এবং ১২টি নতুন সম্প্রসারিত
            সার্ভিসকে ৫টি সুশৃঙ্খল ডিভিশনে সাজানো হয়েছে, যাতে প্রতিটি কাজ নির্দিষ্ট SOP ও চেকলিস্টের
            মাধ্যমে সম্পন্ন হয়।
          </p>
        </div>

        {/* 5 Business Divisions Filter Cards */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3"
          role="tablist"
          aria-label="Filter services by business division"
        >
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'All'}
            onClick={() => setFilter('All')}
            className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
              filter === 'All'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <div className="text-[11px] font-mono opacity-80">All Divisions</div>
            <div className="text-sm font-bold mt-0.5">সকল সার্ভিস ({SERVICES_CATALOG.length})</div>
          </button>

          {BUSINESS_DIVISIONS.map((div) => (
            <button
              key={div.code}
              type="button"
              role="tab"
              aria-selected={filter === div.code}
              onClick={() => setFilter(div.code)}
              className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                filter === div.code
                  ? 'bg-amber-700 text-white border-amber-700'
                  : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="text-[11px] font-mono opacity-80">Division {div.code}</div>
              <div className="text-xs font-bold mt-0.5 leading-snug">{div.nameBn}</div>
            </button>
          ))}
        </div>
      </header>

      {/* Featured Visual Showcase for Finishing & Fabrication */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-5 items-stretch">
          <div className="sm:col-span-2 min-h-[180px]">
            <ResilientImage
              src={COMPANY_PROFILE.interiorImage}
              alt="Marble and porcelain floor tiles, interior lighting, and plaster finishing"
              fallbackTitle="Tiles, Paint & Interior"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="sm:col-span-3 p-5 flex flex-col justify-between space-y-3">
            <div className="space-y-1">
              <div className="text-xs font-medium text-amber-700">
                Division 03 · Fast-Turnaround Cashflow
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                Tiles, Floor Grinding, Plaster, Paint &amp; Interior
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                ফ্লোর রিপেয়ার, গ্রাইন্ডিং, প্লাস্টার, মার্বেল-গ্রানাইট ও পেইন্টিংয়ের কাজ ১৫–৪৫
                দিনের দ্রুত সাইকেলে সম্পন্ন করে নিয়মিত ক্যাশফ্লো আনা যায়।
              </p>
            </div>
            <div className="text-xs font-mono text-slate-700 tabular-nums">
              Typical Cycle: 15–45 Days · Rate: ৳420–৳1,150/sqft
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-5 items-stretch">
          <div className="sm:col-span-2 min-h-[180px]">
            <ResilientImage
              src={COMPANY_PROFILE.steelImage}
              alt="Anodized aluminum glass facade and stainless steel staircase railing"
              fallbackTitle="Aluminium, Glass & SS Railing"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="sm:col-span-3 p-5 flex flex-col justify-between space-y-3">
            <div className="space-y-1">
              <div className="text-xs font-medium text-amber-700">
                Division 04 · Fabrication Precision
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                Aluminium Curtain Glass &amp; SS Staircase Railing
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                টেম্পার্ড সেফটি গ্লাস, অ্যালুমিনিয়াম ফাসাদ, সিঁড়ির এসএস/এমএস রেলিং ও জং
                প্রতিরোধী স্টিলের কাজে নিখুঁত গেজ ও পরিমাপ তদারকি।
              </p>
            </div>
            <div className="text-xs font-mono text-slate-700 tabular-nums">
              304-Grade Verification · Measurement Book (MB) Audit
            </div>
          </div>
        </div>
      </div>

      {/* Filtered Core + Supply Services Grid */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">
          সার্ভিস ক্যাটালগ ({filtered.length}টি সার্ভিস প্রদর্শিত)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((svc) => (
            <article
              key={svc.code}
              className={`bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4 ${
                svc.code === '০৮' ? 'ring-1 ring-amber-600/30 bg-amber-50/20' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    {svc.code}. {svc.divisionLabel}
                  </span>
                  <span className="font-mono text-slate-700 tabular-nums">{svc.rateGuide}</span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">{svc.title}</h3>
                  <p className="text-sm font-medium text-amber-800 mt-0.5">{svc.titleBn}</p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">{svc.summary}</p>

                <ul className="space-y-1.5 text-xs text-slate-700 pt-1">
                  {svc.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <Check
                        className="w-3.5 h-3.5 text-amber-700 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-900">লিড দায়িত্ব: </span>
                  {svc.sakibRole}
                </div>
                <button
                  type="button"
                  onClick={() => onEstimateService(svc)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-amber-800 transition-colors cursor-pointer"
                >
                  <span>Open in BOQ &amp; Estimation Calculator</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Part 02 · 12 New Business Services Table */}
      <section className="space-y-4">
        <div>
          <div className="text-xs font-medium text-amber-700">
            Part 02 · High-Margin Expansion Lines
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            নতুন যুক্ত ১২টি বিজনেস সার্ভিস ও আয়ের ধরন
          </h2>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4 w-14">ক্রমিক</th>
                <th className="py-3 px-4">সার্ভিসের নাম</th>
                <th className="py-3 px-4">বাস্তবায়ন মডেল</th>
                <th className="py-3 px-4">লক্ষ্যমাত্রা সেগমেন্ট</th>
                <th className="py-3 px-4">আয়ের ধরন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {NEW_SERVICES_EXPANSION.map((ns) => (
                <tr key={ns.no} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-mono font-semibold text-amber-800">{ns.no}</td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-900">{ns.titleBn}</div>
                    <div className="text-xs text-slate-500">{ns.title}</div>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-700">{ns.executionModel}</td>
                  <td className="py-3 px-4 text-xs text-slate-700">{ns.targetSegment}</td>
                  <td className="py-3 px-4 text-xs font-medium text-slate-900">{ns.revenueType}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Part 05 · 12-Step Client-to-Project Workflow + 6-Category Standard Documents */}
      <section className="space-y-6">
        <div>
          <div className="text-xs font-medium text-amber-700">
            Part 05 · Standard Operating Procedures (SOP)
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            ১২-ধাপের ক্লায়েন্ট-টু-প্রজেক্ট ওয়ার্কফ্লো ও ৬টি ডকুমেন্ট ক্যাটাগরি
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TWELVE_STEP_WORKFLOW.map((w) => (
            <div
              key={w.step}
              className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-amber-800">Step {w.step}</span>
                  <span className="text-slate-500">{w.owner}</span>
                </div>
                <div className="font-bold text-sm text-slate-900">{w.titleBn}</div>
                <div className="text-xs text-slate-500">{w.title}</div>
              </div>
              <div className="pt-2 border-t border-slate-100 text-[11px] font-mono text-slate-700">
                Output: {w.deliverable}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {STANDARD_DOCUMENTS_GROUPS.map((grp) => (
            <div key={grp.code} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-amber-800">
                <FolderCheck className="w-4 h-4" aria-hidden="true" />
                <span>
                  Category {grp.code} · {grp.category}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900">{grp.categoryBn}</h3>
              <ul className="space-y-1 text-xs text-slate-700">
                {grp.documents.map((doc) => (
                  <li key={doc}>· {doc}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Part 10 · Procurement Network, 11 Labour Trades & 3 Partnership Models */}
      <section className="space-y-6">
        <div>
          <div className="text-xs font-medium text-amber-700">
            Part 10 · Procurement, Labour Roster &amp; B2B Partnerships
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            সাপ্লায়ার নেটওয়ার্ক, ১১টি ট্রেড মিস্ত্রী ও পার্টনারশিপ মডেল
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Truck className="w-4 h-4 text-amber-700" aria-hidden="true" />
              <span>৫টি ভেন্ডর ও মালামাল ক্যাটাগরি</span>
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              {SUPPLIER_CATEGORIES.map((sc) => (
                <div key={sc.code} className="py-3 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900">
                      {sc.code}. {sc.categoryBn}
                    </span>
                    <span className="text-amber-800 font-medium">{sc.procurementNote}</span>
                  </div>
                  <p className="text-slate-600">{sc.items}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Users className="w-4 h-4 text-amber-700" aria-hidden="true" />
              <span>১১টি দক্ষ ট্রেড ও মিস্ত্রী তালিকা</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
              {ELEVEN_LABOR_TRADES.map((trade) => (
                <li
                  key={trade}
                  className="p-2 rounded-lg bg-slate-50 border border-slate-100 font-medium"
                >
                  {trade}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PARTNERSHIP_MODELS.map((pm) => (
            <div key={pm.code} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-amber-800">
                <Handshake className="w-4 h-4" aria-hidden="true" />
                <span>
                  Model {pm.code} · {pm.title}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900">{pm.titleBn}</h3>
              <p className="text-xs text-slate-700 leading-relaxed">{pm.description}</p>
              <div className="pt-2 border-t border-slate-100 text-xs font-medium text-slate-800">
                Benefit: {pm.benefit}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
