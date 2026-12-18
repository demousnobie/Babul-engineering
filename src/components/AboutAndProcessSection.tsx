import {
  COMPANY_INFO,
  DELIVERY_PROCESS,
  LEADERSHIP_PROFILES,
  type Lang,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface AboutAndProcessSectionProps {
  lang: Lang;
}

export function AboutAndProcessSection({ lang }: AboutAndProcessSectionProps) {
  const isBn = lang === 'bn';

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 border-t border-slate-200"
    >
      {/* Part A: 4-Step Delivery Process */}
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-amber-800 tracking-wide">
          {isBn ? '০৪. আমাদের কাজের প্রক্রিয়া ও ঐতিহ্য' : '04. Delivery Methodology & Heritage'}
        </p>
        <h2
          id="about-heading"
          className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
        >
          {isBn
            ? '২০০৭ সাল থেকে সুশৃঙ্খল ও স্বচ্ছ প্রকৌশল চর্চা'
            : 'Four Measured Phases From First Plot Survey to Key Handover'}
        </h2>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          {isBn
            ? 'আমরা প্রতিটি প্রজেক্ট শুরু করি পরিষ্কার ড্রয়িং, নির্ভুল BOQ এবং লিখিত সময়সূচির মাধ্যমে—যাতে কাজ চলাকালীন বাজেট বা মান নিয়ে কোনো অনিশ্চয়তা না থাকে।'
            : 'Every build follows a documented four-stage engineering discipline so property owners know exact costs, material brands, and progress milestones at every step.'}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {DELIVERY_PROCESS.map((item) => (
          <div
            key={item.step}
            className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono font-bold text-amber-800 tabular-nums">
                  {item.step}.
                </span>
                <span className="font-mono text-slate-500 tabular-nums">
                  {isBn ? item.durationBn : item.durationEn}
                </span>
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900">
                {isBn ? item.titleBn : item.titleEn}
              </h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                {isBn ? item.detailBn : item.detailEn}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Part B: Corporate Ethos & Leadership */}
      <div className="mt-14 pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-xs font-semibold text-amber-800 tracking-wide">
            {isBn ? 'আমাদের মূল দর্শন' : 'Our Operating Philosophy'}
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {COMPANY_INFO.coreSloganBn}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {isBn
              ? '২০০৭ সালে প্রতিষ্ঠার পর থেকে বাবুল ইঞ্জিনিয়ারিং কথায় নয়, বরং নিখুঁত ড্রয়িং, যাচাইকৃত রড-সিমেন্ট ও দক্ষ মিস্ত্রী টিমের বাস্তব কাজের মাধ্যমে ঢাকায় ক্লায়েন্টদের আস্থা অর্জন করে এসেছে।'
              : 'Since 2007, Babul Engineering has built lasting relationships across Uttara and Dhaka by pairing honest material procurement with disciplined site engineering.'}
          </p>

          <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-4 text-xs">
            <div>
              <div className="text-slate-500">{isBn ? 'কর্মক্ষেত্র' : 'Primary Coverage'}</div>
              <div className="mt-1 font-semibold text-slate-900">
                {isBn ? 'উত্তরা, বসুন্ধরা, মিরপুর ও গাজীপুর' : 'Uttara, Bashundhara, Mirpur & Gazipur'}
              </div>
            </div>
            <div>
              <div className="text-slate-500">{isBn ? 'অফিস সময়' : 'Office Hours'}</div>
              <div className="mt-1 font-semibold text-slate-900">
                {isBn ? 'শনি – বৃহস্পতি · ৯:৩০ – ৭:০০' : 'Sat – Thu · 9:30 AM – 7:00 PM'}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {LEADERSHIP_PROFILES.map((leader) => (
            <div
              key={leader.nameEn}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                {leader.image ? (
                  <div className="w-16 h-16 rounded-lg overflow-hidden border border-slate-200 mb-4 bg-slate-100">
                    <ResilientImage
                      src={leader.image}
                      alt={isBn ? leader.nameBn : leader.nameEn}
                      fallbackTitle={leader.nameEn}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-slate-900 text-amber-300 flex items-center justify-center font-bold text-lg mb-4">
                    BE
                  </div>
                )}

                <h4 className="text-lg font-bold text-slate-900">
                  {isBn ? leader.nameBn : leader.nameEn}
                </h4>
                <div className="text-xs font-semibold text-amber-800 mt-0.5">
                  {isBn ? leader.roleBn : leader.roleEn}
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {leader.credentials}
                </div>
                <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                  {isBn ? leader.bioBn : leader.bioEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
