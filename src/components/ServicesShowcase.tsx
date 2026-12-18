import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  ENGINEERING_SERVICES,
  SPECIALIZED_CAPABILITIES,
  type DisciplineCategory,
  type EngineeringService,
  type Lang,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ServicesShowcaseProps {
  lang: Lang;
  onEstimateService: (service: EngineeringService) => void;
}

const FILTER_OPTIONS: Array<{
  id: DisciplineCategory;
  labelEn: string;
  labelBn: string;
}> = [
  { id: 'all', labelEn: 'All Disciplines', labelBn: 'সকল বিভাগ' },
  { id: 'architecture', labelEn: 'Architecture & RAJUK', labelBn: 'আর্কিটেকচার' },
  { id: 'construction', labelEn: 'Construction & MEP', labelBn: 'নির্মাণ ও এমইপি' },
  { id: 'interior', labelEn: 'Interior & Finishing', labelBn: 'ইন্টেরিয়র ও টাইলস' },
  { id: 'fabrication', labelEn: 'Aluminum & Steel', labelBn: 'অ্যালুমিনিয়াম ও স্টিল' },
  { id: 'supply', labelEn: 'BOQ & Supply', labelBn: 'BOQ ও সাপ্লাই' },
];

export function ServicesShowcase({
  lang,
  onEstimateService,
}: ServicesShowcaseProps) {
  const [filter, setFilter] = useState<DisciplineCategory>('all');
  const isBn = lang === 'bn';

  const visibleServices =
    filter === 'all'
      ? ENGINEERING_SERVICES
      : ENGINEERING_SERVICES.filter((s) => s.category === filter);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 border-t border-slate-200"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-amber-800 tracking-wide">
            {isBn ? '০১. ইঞ্জিনিয়ারিং ও নির্মাণ সক্ষমতা' : '01. Engineering & Execution Capabilities'}
          </p>
          <h2
            id="services-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
          >
            {isBn
              ? 'ডিজাইন থেকে টার্নকি হস্তান্তর — ছয়টি বিশেষায়িত বিভাগ'
              : 'Six Specialized Divisions Engineered for Zero-Gap Delivery'}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {isBn
              ? 'আলাদা আলাদা ঠিকাদার খোঁজার ঝামেলা ছাড়াই সিভিল, আর্কিটেকচার, ইন্টেরিয়র, থাই-গ্লাস এবং স্টিল ফ্যাব্রিকেশনের প্রতিটি কাজ সম্পন্ন হয় একটি সমন্বিত ইঞ্জিনিয়ারিং টিমের অধীনে।'
              : 'Eliminate multi-contractor friction. Every structural, interior, MEP, and architectural glass discipline operates under one BOQ, one schedule, and one accountable engineer.'}
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start lg:self-end"
          role="tablist"
          aria-label="Filter engineering divisions"
        >
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={filter === opt.id}
              onClick={() => setFilter(opt.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === opt.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isBn ? opt.labelBn : opt.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleServices.map((svc, idx) => {
          const isWide = filter === 'all' && (idx === 0 || idx === 3);
          const deliverables = isBn ? svc.deliverablesBn : svc.deliverablesEn;

          return (
            <article
              key={svc.id}
              className={`bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300 ${
                isWide ? 'lg:col-span-2' : 'lg:col-span-1'
              }`}
            >
              <div className={`flex flex-col ${isWide && svc.image ? 'lg:flex-row' : ''} h-full`}>
                {svc.image && (
                  <div
                    className={`bg-slate-100 overflow-hidden shrink-0 ${
                      isWide
                        ? 'lg:w-5/12 h-56 lg:h-auto'
                        : 'w-full h-48 border-b border-slate-200'
                    }`}
                  >
                    <ResilientImage
                      src={svc.image}
                      alt={isBn ? svc.titleBn : svc.titleEn}
                      fallbackTitle={svc.titleEn}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-amber-800">
                        {svc.code}. {isBn ? svc.subtitleBn : svc.subtitleEn}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-xl font-bold tracking-tight text-slate-900">
                      {isBn ? svc.titleBn : svc.titleEn}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {isBn ? svc.descriptionBn : svc.descriptionEn}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                        >
                          <Check
                            className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-slate-600">
                      <span className="font-mono font-semibold tabular-nums text-slate-900">
                        {svc.rateRange}
                      </span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{svc.timeline}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onEstimateService(svc)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:text-amber-900 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{isBn ? 'খরচ হিসাব করুন' : 'Estimate Scope'}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Specialized Technical & Maintenance Services Directory */}
      <div className="mt-14 pt-10 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-slate-900">
              {isBn
                ? 'বিশেষায়িত কারিগরি ও রক্ষণাবেক্ষণ সেবা'
                : 'Specialized Technical, Audit & Maintenance Solutions'}
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {isBn
                ? 'স্বতন্ত্র সার্ভিস অথবা বড় প্রজেক্টের অংশ হিসেবে গ্রহণযোগ্য।'
                : 'Available as standalone technical contracts or bundled into turnkey builds.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {SPECIALIZED_CAPABILITIES.map((cap) => (
            <div
              key={cap.no}
              className="py-4 border-b border-slate-200 flex items-start gap-4"
            >
              <span className="font-mono text-sm font-semibold text-amber-800 tabular-nums shrink-0">
                {cap.no}.
              </span>
              <div>
                <h4 className="text-sm font-semibold text-slate-900">
                  {isBn ? cap.titleBn : cap.titleEn}
                </h4>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {isBn ? cap.specBn : cap.specEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
