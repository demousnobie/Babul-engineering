import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { COMPANY_INFO, type Lang } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onExploreEstimator: () => void;
  onExploreServices: () => void;
  onBookConsultation: () => void;
}

export function HeroSection({
  lang,
  onChangeLang,
  onExploreEstimator,
  onExploreServices,
  onBookConsultation,
}: HeroSectionProps) {
  const isBn = lang === 'bn';

  return (
    <section aria-labelledby="hero-heading" className="pt-8 pb-16">
      {/* Subtle utility strip below top bar (never inside top bar) */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
          <span className="text-slate-900 font-semibold">{COMPANY_INFO.since}</span>
          <span aria-hidden="true">·</span>
          <span>{isBn ? 'উত্তরা, ঢাকা-১২৩০' : 'Uttara, Dhaka-1230'}</span>
          <span aria-hidden="true">·</span>
          <span>{COMPANY_INFO.pillars}</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={`tel:${COMPANY_INFO.hotline.replace(/\s+/g, '')}`}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono tabular-nums text-slate-700 hover:text-amber-800 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{COMPANY_INFO.hotline}</span>
          </a>

          <div
            className="inline-flex items-center p-0.5 bg-slate-100 border border-slate-200 rounded-lg"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('bn')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'bn'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>
      </div>

      {/* Asymmetric 2-Column Hero Split with equal height stretch */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between py-2">
          <div>
            <p className="text-sm font-semibold text-amber-800 tracking-tight mb-3">
              {isBn
                ? 'বাবুল ইঞ্জিনিয়ারিং — আস্থা ও নির্মাণের ১৯ বছরের ঐতিহ্য'
                : 'Babul Engineering — Architectural Precision & Civil Execution'}
            </p>

            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-900 leading-[1.12] max-w-2xl"
            >
              {isBn
                ? 'আপনার বিল্ডিংয়ের সকল সমাধান, এক ঠিকানায়।'
                : 'Your Complete Building Partner, From Blueprint to Handover.'}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {isBn
                ? 'আর্কিটেকচারাল ডিজাইন ও রাজউক অনুমোদন থেকে শুরু করে টার্নকি ভবন নির্মাণ, প্রিমিয়াম ইন্টেরিয়র, অ্যালুমিনিয়াম-গ্লাস এবং এসএস/এমএস ফ্যাব্রিকেশন—প্রতিটি ধাপে নির্ভুল BOQ এবং সরাসরি ইঞ্জিনিয়ারিং তদারকি।'
                : 'We unite architectural design, RAJUK plan approval, structural construction, luxury interior fit-out, aluminum curtain glass, and steel fabrication under one accountable engineering team in Dhaka.'}
            </p>

            {/* Primary CTA + Secondary Text Link */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onExploreEstimator}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
              >
                <span>{isBn ? 'লাইভ প্রজেক্ট খরচ হিসাব করুন' : 'Calculate Project Cost'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-slate-800 hover:text-amber-800 border-b border-slate-300 hover:border-amber-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{isBn ? 'সকল ইঞ্জিনিয়ারিং সার্ভিস দেখুন' : 'Explore Engineering Divisions'}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Editorial Ethos Quote */}
          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {COMPANY_INFO.coreSloganBn}
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                {isBn
                  ? 'স্বচ্ছ মেজারমেন্ট বুক, নির্ভুল মাপ ও নির্ধারিত সময়ে কাজ হস্তান্তর'
                  : 'Itemized BOQ transparency, verified material grades, and scheduled handover.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onBookConsultation}
              className="text-xs font-semibold text-amber-800 hover:text-amber-900 underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer text-left"
            >
              {isBn ? 'ফ্রি সাইট ভিজিট বুক করুন →' : 'Schedule a Site Visit →'}
            </button>
          </div>
        </div>

        {/* Right Architectural Visual Frame */}
        <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[320px] lg:min-h-[460px]">
          <ResilientImage
            src={COMPANY_INFO.images.hero}
            alt="Modern residential and commercial architecture delivered by Babul Engineering in Dhaka"
            fallbackTitle="Babul Engineering Architecture"
            className="w-full h-full lg:h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div className="absolute bottom-0 inset-x-0 p-6 text-white">
            <div className="text-xs font-mono text-amber-300 tracking-wide">
              {isBn ? 'উত্তরা · বসুন্ধরা · মিরপুর · গাজীপুর' : 'Uttara · Bashundhara · Mirpur · Gazipur'}
            </div>
            <p className="mt-1.5 text-base font-semibold leading-snug text-white">
              {isBn
                ? 'আর্কিটেকচার, নির্মাণ ও ইন্টেরিয়রের সমন্বিত প্রকৌশল সেবা'
                : 'Integrated Civil Engineering, Interior Fit-Out & Fabrication'}
            </p>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Credibility Strip directly below Hero Split */}
      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
        <div className="bg-white p-6">
          <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900">
            19+ Yrs
          </div>
          <div className="mt-1 text-sm font-semibold text-slate-800">
            {isBn ? '২০০৭ সাল থেকে অভিজ্ঞতা' : 'Established Since 2007'}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {isBn ? 'ঢাকা ও গাজীপুরজুড়ে আস্থা' : 'Serving Uttara & Greater Dhaka'}
          </div>
        </div>

        <div className="bg-white p-6">
          <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900">
            06
          </div>
          <div className="mt-1 text-sm font-semibold text-slate-800">
            {isBn ? 'সমন্বিত টেকনিক্যাল বিভাগ' : 'Core Engineering Divisions'}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {isBn ? 'ডিজাইন থেকে চাবি হস্তান্তর' : 'Architecture to Turnkey Handover'}
          </div>
        </div>

        <div className="bg-white p-6">
          <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900">
            11 Trades
          </div>
          <div className="mt-1 text-sm font-semibold text-slate-800">
            {isBn ? 'দক্ষ নিজস্ব টেকনিক্যাল টিম' : 'Verified Specialist Crews'}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {isBn ? 'সিভিল, টাইলস, এমইপি ও স্টিল' : 'Masons, MEP, Interior & Steel'}
          </div>
        </div>

        <div className="bg-white p-6">
          <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900">
            100%
          </div>
          <div className="mt-1 text-sm font-semibold text-slate-800">
            {isBn ? 'আইটেমাইজড BOQ স্বচ্ছতা' : 'Itemized BOQ Transparency'}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {isBn ? 'মাইলস্টোন ও মেজারমেন্ট বিলিং' : 'Signed Specs & Zero Hidden Costs'}
          </div>
        </div>
      </div>
    </section>
  );
}
