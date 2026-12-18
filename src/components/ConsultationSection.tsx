import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Trash2 } from 'lucide-react';
import { COMPANY_INFO, type Lang } from '../data/siteData';
import { formatBDT, type BoqInput, type BoqResult } from '../utils/engineeringLogic';

export interface ConsultationRequest {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  location: string;
  serviceType: string;
  notes: string;
  attachedBoqSummary: string;
  submittedAt: string;
}

interface ConsultationSectionProps {
  lang: Lang;
  boqInput: BoqInput;
  boqResult: BoqResult;
  boqAttachedSignal: number;
}

const STORAGE_KEY = 'babul_eng_public_inquiries_v1';

const SERVICE_OPTIONS = [
  { value: 'turnkey-construction', en: 'Turnkey Building Construction', bn: 'টার্নকি ভবন নির্মাণ' },
  { value: 'architecture-rajuk', en: 'Architecture Design & RAJUK Approval', bn: 'আর্কিটেকচার ডিজাইন ও রাজউক অনুমোদন' },
  { value: 'interior-renovation', en: 'Interior Fit-Out, Tiles & Paint', bn: 'ইন্টেরিয়র, টাইলস ও পেইন্ট' },
  { value: 'aluminum-steel', en: 'Aluminum, Curtain Glass & SS/MS Steel', bn: 'অ্যালুমিনিয়াম, গ্লাস ও স্টিল' },
  { value: 'soil-survey-boq', en: 'Land Survey, Soil Test & BOQ Estimation', bn: 'ল্যান্ড সার্ভে, সয়েল টেস্ট ও BOQ' },
  { value: 'amc-waterproofing', en: 'Waterproofing & Annual Maintenance (AMC)', bn: 'ওয়াটারপ্রুফিং ও মেইনটেন্যান্স (AMC)' },
];

export function ConsultationSection({
  lang,
  boqInput,
  boqResult,
  boqAttachedSignal,
}: ConsultationSectionProps) {
  const isBn = lang === 'bn';

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Uttara, Dhaka');
  const [serviceType, setServiceType] = useState('turnkey-construction');
  const [includeBoq, setIncludeBoq] = useState(false);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState<ConsultationRequest | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [savedRequests, setSavedRequests] = useState<ConsultationRequest[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedRequests));
    } catch {
      // ignore storage errors
    }
  }, [savedRequests]);

  useEffect(() => {
    if (boqAttachedSignal > 0) {
      setIncludeBoq(true);
    }
  }, [boqAttachedSignal]);

  const boqSummaryString = `${boqInput.floors} Floor(s) · ${boqResult.totalAreaSqft.toLocaleString('en-US')} sqft · ${boqInput.tier.toUpperCase()} Grade · Est. ${formatBDT(boqResult.clientTotalQuoteBdt)}`;

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.hotline);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setFormError(isBn ? 'অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।' : 'Please enter your full name.');
      return;
    }

    const phoneDigits = cleanPhone.replace(/[\s\-+()]/g, '');
    if (phoneDigits.length < 10 || !/^\d+$/.test(phoneDigits)) {
      setFormError(
        isBn
          ? 'অনুগ্রহ করে একটি সঠিক মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।'
          : 'Please enter a valid contact phone number (at least 10 digits).'
      );
      return;
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError(
        isBn ? 'অনুগ্রহ করে সঠিক ইমেইল ঠিকানা লিখুন।' : 'Please enter a valid email address.'
      );
      return;
    }

    const selectedService = SERVICE_OPTIONS.find((s) => s.value === serviceType);
    const refId = `BE-${new Date().getFullYear().toString().slice(-2)}${Math.floor(1000 + Math.random() * 9000)}`;

    const record: ConsultationRequest = {
      id: refId,
      fullName: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      location: location.trim() || 'Dhaka',
      serviceType: isBn
        ? selectedService?.bn || serviceType
        : selectedService?.en || serviceType,
      notes: notes.trim(),
      attachedBoqSummary: includeBoq ? boqSummaryString : '',
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    setSavedRequests((prev) => [record, ...prev]);
    setLastSubmitted(record);
    setFullName('');
    setPhone('');
    setEmail('');
    setNotes('');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 border-t border-slate-200"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Office & Direct Channels */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <p className="text-xs font-semibold text-amber-800 tracking-wide">
              {isBn ? '০৫. যোগাযোগ ও সাইট ভিজিট বুকিং' : '05. Book a Site Visit & Quotation'}
            </p>
            <h2
              id="contact-heading"
              className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
            >
              {isBn
                ? 'আপনার প্রজেক্ট নিয়ে সরাসরি কথা বলুন আমাদের ইঞ্জিনিয়ারের সাথে'
                : 'Schedule an On-Site Engineering Assessment in Dhaka'}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {isBn
                ? 'নতুন ভবন নির্মাণ, ইন্টেরিয়র, রেনোভেশন কিংবা কেবল প্ল্যান-BOQ পরামর্শের জন্য আজই অ্যাপয়েন্টমেন্ট নিন।'
                : 'Share your plot location and scope. Our engineering desk responds with a site inspection slot and preliminary BOQ schedule.'}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            <div className="p-5 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-amber-700 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-500">
                    {isBn ? 'সরাসরি হটলাইন' : 'Direct Engineering Hotline'}
                  </div>
                  <a
                    href={`tel:${COMPANY_INFO.hotline.replace(/\s+/g, '')}`}
                    className="mt-0.5 block text-base font-bold font-mono tabular-nums text-slate-900 hover:text-amber-800"
                  >
                    {COMPANY_INFO.hotline}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 cursor-pointer shrink-0"
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span>{isBn ? 'কপি হয়েছে' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isBn ? 'কপি' : 'Copy'}</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-5 flex items-start gap-3">
              <Mail className="w-4 h-4 text-amber-700 shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="text-xs text-slate-500">
                  {isBn ? 'অফিশিয়াল ইমেইল' : 'Official Email'}
                </div>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="mt-0.5 block text-sm font-semibold font-mono text-slate-900 hover:text-amber-800 break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <div className="p-5 flex items-start gap-3">
              <MapPin className="w-4 h-4 text-amber-700 shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="text-xs text-slate-500">
                  {isBn ? 'কর্পোরেট অফিস' : 'Uttara Corporate Office'}
                </div>
                <p className="mt-0.5 text-sm text-slate-800 leading-relaxed">
                  {isBn ? COMPANY_INFO.officeBn : COMPANY_INFO.officeEn}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  {isBn ? COMPANY_INFO.hoursBn : COMPANY_INFO.hoursEn}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive Consultation Form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            {lastSubmitted ? (
              <div className="py-4 space-y-5">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-lg">
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isBn
                      ? 'আপনার সাইট ভিজিট অনুরোধ সফলভাবে সংরক্ষিত হয়েছে'
                      : 'Consultation & Site Visit Request Recorded'}
                  </span>
                </div>

                <div>
                  <div className="text-xs text-slate-500">
                    {isBn ? 'রেফারেন্স নম্বর' : 'Inquiry Reference'}
                  </div>
                  <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-0.5">
                    {lastSubmitted.id}
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 space-y-1.5">
                  <div>
                    <span className="font-semibold text-slate-900">{lastSubmitted.fullName}</span>{' '}
                    · <span className="font-mono">{lastSubmitted.phone}</span>
                  </div>
                  <div>
                    {lastSubmitted.serviceType} · {lastSubmitted.location}
                  </div>
                  {lastSubmitted.attachedBoqSummary && (
                    <div className="font-mono text-amber-800 pt-1">
                      {lastSubmitted.attachedBoqSummary}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setLastSubmitted(null)}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer"
                  >
                    {isBn ? 'নতুন অনুরোধ পাঠান' : 'Submit Another Inquiry'}
                  </button>
                  <a
                    href={`tel:${COMPANY_INFO.hotline.replace(/\s+/g, '')}`}
                    className="text-xs font-semibold text-amber-800 hover:underline"
                  >
                    {isBn
                      ? `জরুরি প্রয়োজনে কল করুন: ${COMPANY_INFO.hotline}`
                      : `Urgent Inquiry? Call ${COMPANY_INFO.hotline}`}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {isBn ? 'আপনার নাম *' : 'Full Name *'}
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={isBn ? 'যেমন: মো. রফিকুল ইসলাম' : 'e.g. Rafiqul Islam'}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-2 focus:outline-amber-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="client-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {isBn ? 'মোবাইল নম্বর *' : 'Phone Number *'}
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="017XX XXX XXX"
                      className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-2 focus:outline-amber-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="client-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {isBn ? 'ইমেইল (ঐচ্ছিক)' : 'Email Address (Optional)'}
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-2 focus:outline-amber-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="project-location"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {isBn ? 'প্রজেক্টের এলাকা' : 'Project Location'}
                    </label>
                    <input
                      id="project-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Uttara / Bashundhara / Gazipur"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-2 focus:outline-amber-700"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service-type"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {isBn ? 'প্রয়োজনীয় সার্ভিস' : 'Required Engineering Scope'}
                  </label>
                  <select
                    id="service-type"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-2 focus:outline-amber-700"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {isBn ? opt.bn : opt.en}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Attach Live BOQ Toggle */}
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-3">
                  <input
                    id="attach-boq"
                    type="checkbox"
                    checked={includeBoq}
                    onChange={(e) => setIncludeBoq(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-amber-700 cursor-pointer"
                  />
                  <label htmlFor="attach-boq" className="text-xs text-slate-700 cursor-pointer">
                    <span className="font-semibold text-slate-900 block">
                      {isBn
                        ? 'আমার বর্তমান BOQ ক্যালকুলেটর হিসাব সংযুক্ত করুন'
                        : 'Attach my current BOQ Estimator summary'}
                    </span>
                    <span className="font-mono text-slate-600 mt-0.5 block">
                      {boqSummaryString}
                    </span>
                  </label>
                </div>

                <div>
                  <label
                    htmlFor="project-notes"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {isBn ? 'প্লট বা কাজের সংক্ষিপ্ত বিবরণ' : 'Project Brief or Plot Details'}
                  </label>
                  <textarea
                    id="project-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      isBn
                        ? 'জমির কাঠা/বর্গফুট, সম্ভাব্য শুরুর সময় বা বিশেষ কোনো চাহিদা লিখুন...'
                        : 'Plot size (katha/sqft), target start month, or specific architectural requirements...'
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-2 focus:outline-amber-700"
                  />
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="p-3 text-xs font-medium text-rose-800 bg-rose-50 border border-rose-200 rounded-lg"
                  >
                    {formError}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {isBn ? 'সাইট ভিজিট ও কোটেশন অনুরোধ পাঠান' : 'Request Site Visit & Quotation'}
                </button>
              </form>
            )}
          </div>

          {/* Saved Inquiries Log */}
          {savedRequests.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100">
                <h3 className="text-xs font-semibold text-slate-900">
                  {isBn
                    ? `সংরক্ষিত সাইট ভিজিট অনুরোধ (${savedRequests.length})`
                    : `Your Recent Consultation Requests (${savedRequests.length})`}
                </h3>
              </div>
              <div className="divide-y divide-slate-100">
                {savedRequests.slice(0, 3).map((req) => (
                  <div
                    key={req.id}
                    className="py-3 flex items-start justify-between gap-4 text-xs"
                  >
                    <div>
                      <div className="font-semibold text-slate-900">
                        <span className="font-mono text-amber-800">{req.id}</span> ·{' '}
                        {req.serviceType}
                      </div>
                      <div className="text-slate-600 mt-0.5">
                        {req.location} · {req.submittedAt}
                      </div>
                      {req.attachedBoqSummary && (
                        <div className="font-mono text-slate-500 mt-0.5">
                          {req.attachedBoqSummary}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setSavedRequests((prev) => prev.filter((item) => item.id !== req.id))
                      }
                      aria-label={`Remove inquiry ${req.id}`}
                      className="p-1.5 text-slate-400 hover:text-rose-700 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
