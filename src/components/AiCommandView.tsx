import { useEffect, useState, type FormEvent } from 'react';
import {
  Briefcase,
  Calculator,
  ExternalLink,
  Globe,
  Loader2,
  Search,
  Users,
} from 'lucide-react';
import { SEARCH_CORPUS } from '../data/proposalData';
import {
  formatBDT,
  type BoqResult,
  type RankedSearchItem,
  type SearchableItem,
} from '../utils/engineeringLogic';

type DeskMode = 'strategy' | 'estimation' | 'market' | 'recruitment';

interface AiCommandViewProps {
  boqResult: BoqResult;
  initialPrompt?: string;
}

interface DeskResponseState {
  text: string;
  model: string;
  agentType: DeskMode;
  groundingSources: Array<{ uri: string; title: string }>;
}

const DESK_MODES: Array<{
  id: DeskMode;
  label: string;
  subtitle: string;
  presets: string[];
}> = [
  {
    id: 'strategy',
    label: 'Management & DOA Briefs',
    subtitle: 'Executive proposals, 30/60/90-day reviews, sales targets & risk governance',
    presets: [
      'ফাউন্ডার ও সিইও জনাব বাবুল সাহেব এবং চেয়ারম্যান (ম্যাডাম)-এর সামনে উপস্থাপনের জন্য ৳১৫,০০০ বেতন থেকে ৩০/৬০/৯০ দিনের পারফরম্যান্স ও বোনাস রিভিউ প্রস্তাবনাটি সংক্ষেপে গুছিয়ে দাও।',
      'উত্তরা ও গাজীপুরে প্রথম ৯০ দিনে ৪০টি লিড ও কমপক্ষে ২টি প্রজেক্ট ক্লোজ করার জন্য বাস্তবসম্মত সেলস ও ফলোআপ পরিকল্পনা তৈরি করো।',
    ],
  },
  {
    id: 'estimation',
    label: 'BOQ & Estimation Drafting',
    subtitle: 'Structured BDT unit rates, material quantities, wastage & client quotations',
    presets: [
      '২,০০০ বর্গফুট ফ্লোর টাইলস রিপেয়ার, গ্রাইন্ডিং এবং প্লাস্টিক পেইন্টিং কাজের বিস্তারিত BOQ ও আনুমানিক খরচ (BDT) তৈরি করো।',
      '৩ তলা আবাসিক ভবনের সিঁড়ির জন্য ৩০৪-গ্রেড এসএস রেলিং ও থাই অ্যালুমিনিয়াম উইন্ডোর এস্টিমেশন চেকলিস্ট দাও।',
    ],
  },
  {
    id: 'market',
    label: 'Live Market Rate Check',
    subtitle: 'Current Dhaka MS rod, cement, tiles & RAJUK ECPS regulatory updates',
    presets: [
      'What are the current market prices of 60-grade MS rod (per ton) and Portland cement (per bag) in Dhaka, Bangladesh?',
      'Latest RAJUK ECPS building plan approval requirements and timeline in Dhaka',
    ],
  },
  {
    id: 'recruitment',
    label: 'Staff & Trade Roster',
    subtitle: '11-trade work orders, site supervisor checklists & 3-tier RBAC confidentiality',
    presets: [
      'জুনিয়র সাইট সুপারভাইজার ও টাইলস মিস্ত্রী লিডের জন্য কাজের চুক্তিনামা এবং মেজারমেন্ট বুক (MB) অনুযায়ী বিল পাসের শর্ত তৈরি করো।',
      'উত্তরা সাইটের জন্য দৈনিক হাজিরা বনাম স্কয়ার-ফিট চুক্তিতে মিস্ত্রী নিয়োগের সুবিধা-অসুবিধা বিশ্লেষণ করো।',
    ],
  },
];

export function AiCommandView({ boqResult, initialPrompt = '' }: AiCommandViewProps) {
  // Semantic Search & Match state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<
    RankedSearchItem<SearchableItem>[]
  >([]);

  // Operations Desk state
  const [agentType, setAgentType] = useState<DeskMode>('strategy');
  const [prompt, setPrompt] = useState(initialPrompt);
  const [includeBoqContext, setIncludeBoqContext] = useState(true);
  const [agentLoading, setAgentLoading] = useState(false);
  const [agentError, setAgentError] = useState<string | null>(null);
  const [agentResult, setAgentResult] = useState<DeskResponseState | null>(null);

  useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
    }
  }, [initialPrompt]);

  const activeModeMeta = DESK_MODES.find((m) => m.id === agentType) ?? DESK_MODES[0];

  const runSemanticSearch = async (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed) {
      setSearchError('Enter a service, division, workflow step, or Bengali keyword to search.');
      return;
    }
    setSearchLoading(true);
    setSearchError(null);

    try {
      const res = await fetch('/api/ai/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: trimmed,
          items: SEARCH_CORPUS,
          topK: 5,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Document search failed.');
      }
      setSearchResults(data.results ?? []);
    } catch (err: unknown) {
      setSearchError(
        err instanceof Error ? err.message : 'Unable to execute proposal search.'
      );
    } finally {
      setSearchLoading(false);
    }
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    runSemanticSearch(searchQuery);
  };

  const handleRunDesk = async (e: FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setAgentError('Enter a topic, costing request, or management brief to draft.');
      return;
    }

    setAgentLoading(true);
    setAgentError(null);

    const contextSummary = includeBoqContext
      ? `Active BOQ Snapshot: ${boqResult.totalAreaSqft} sqft, Client Quote ${formatBDT(boqResult.clientTotalQuoteBdt)}, Gross Margin ${formatBDT(boqResult.companyMarginBdt)}, Performance Share ${formatBDT(boqResult.sakibBonusBdt)}.`
      : '';

    try {
      const res = await fetch('/api/ai/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentType,
          prompt: prompt.trim(),
          context: contextSummary,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Operations desk request failed.');
      }
      setAgentResult(data);
    } catch (err: unknown) {
      setAgentError(
        err instanceof Error ? err.message : 'Unable to reach operations server.'
      );
    } finally {
      setAgentLoading(false);
    }
  };

  const renderModeIcon = (id: DeskMode) => {
    switch (id) {
      case 'market':
        return <Globe className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />;
      case 'estimation':
        return <Calculator className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />;
      case 'recruitment':
        return <Users className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />;
      default:
        return <Briefcase className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <div className="space-y-12">
      <header className="space-y-2">
        <div className="text-xs font-medium text-amber-700">
          Part 08 · Digital Operations, Proposal Search &amp; Estimation Support Desk
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          ডিজিটাল অপারেশনস ডেস্ক ও স্মার্ট প্রপোজাল সার্চ
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          ৫টি ডিভিশন, ২০টি সার্ভিস, ১২-ধাপের ওয়ার্কফ্লো ও রিস্ক রেজিস্টার থেকে দ্রুত তথ্য খুঁজুন
          এবং কোটেশন, বাজারদর ও ম্যানেজমেন্ট ব্রিফের খসড়া তৈরি করুন (চূড়ান্ত অনুমোদন সর্বদা
          মানবীয় পর্যালোচনার অধীন)।
        </p>
      </header>

      {/* Semantic Smart Search & Match (gemini-embedding-2) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-amber-700" aria-hidden="true" />
            <h2 className="text-lg font-bold text-slate-900">
              Proposal &amp; SOP Quick Match
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            Indexes 5 Divisions, 23 Services, 12 Workflow Steps, Risks &amp; Compliance
          </span>
        </div>

        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
          <label htmlFor="semantic-search-input" className="sr-only">
            Search services, workflows, or compliance rules
          </label>
          <input
            id="semantic-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search in Bengali or English (e.g., সিঁড়ির এসএস রেলিং, ফ্লোর গ্রাইন্ডিং, RAJUK ECPS)..."
            className="flex-1 px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
          />
          <button
            type="submit"
            disabled={searchLoading}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {searchLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Searching...</span>
              </>
            ) : (
              <span>Search Proposal</span>
            )}
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500">Quick lookups:</span>
          {[
            'সিঁড়ির এসএস রেলিং ও ফ্লোর গ্রাইন্ডিং',
            'RAJUK ECPS approval and soil test',
            'মাইলস্টোন পেমেন্ট ও রিস্ক কন্ট্রোল',
          ].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setSearchQuery(preset);
                runSemanticSearch(preset);
              }}
              className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
            >
              {preset}
            </button>
          ))}
        </div>

        {searchError && (
          <div
            role="alert"
            className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
          >
            {searchError}
          </div>
        )}

        {searchResults.length > 0 && (
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
            {searchResults.map(({ item, score }) => (
              <div key={item.id} className="p-4 space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-amber-800">{item.category}</span>
                  <span className="font-mono text-slate-600 tabular-nums">
                    Relevance {(score * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="font-bold text-slate-900 text-sm">{item.title}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{item.summary}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4-Module Operations Support Desk */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-amber-700" aria-hidden="true" />
            <h2 className="text-lg font-bold text-slate-900">Select Support Desk Module</h2>
          </div>

          <div className="space-y-2" role="radiogroup" aria-label="Support Desk Module">
            {DESK_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setAgentType(mode.id)}
                className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                  agentType === mode.id
                    ? 'border-amber-700 bg-amber-50/50'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">{mode.label}</span>
                  {renderModeIcon(mode.id)}
                </div>
                <div className="text-xs text-slate-600 mt-1">{mode.subtitle}</div>
              </button>
            ))}
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="text-xs font-semibold text-slate-700">Suggested Briefs</div>
            <div className="space-y-2">
              {activeModeMeta.presets.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPrompt(p)}
                  className="w-full text-left p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs text-slate-700 leading-relaxed cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <form onSubmit={handleRunDesk} className="space-y-4">
            <div>
              <label
                htmlFor="agent-prompt"
                className="block text-sm font-bold text-slate-900 mb-1.5"
              >
                Working Brief — {activeModeMeta.label}
              </label>
              <textarea
                id="agent-prompt"
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Write a costing request, management memo, or market rate question in Bengali or English..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeBoqContext}
                  onChange={(e) => setIncludeBoqContext(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 accent-amber-700"
                />
                <span>Attach active BOQ quote ({formatBDT(boqResult.clientTotalQuoteBdt)})</span>
              </label>

              <button
                type="submit"
                disabled={agentLoading}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 disabled:opacity-60 cursor-pointer"
              >
                {agentLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Preparing Draft...</span>
                  </>
                ) : (
                  <span>Generate Draft Brief</span>
                )}
              </button>
            </div>
          </form>

          {agentError && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
            >
              {agentError}
            </div>
          )}

          {agentResult ? (
            <div className="border-t border-slate-200 pt-5 space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Draft Output · {agentResult.agentType}</span>
                <span>Requires Founder &amp; CEO / Lead Verification Before External Use</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                {agentResult.text}
              </div>

              {agentResult.groundingSources.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-700">
                    Reference Web Sources
                  </div>
                  <ul className="space-y-1.5 text-xs">
                    {agentResult.groundingSources.map((src) => (
                      <li key={src.uri}>
                        <a
                          href={src.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-blue-700 hover:underline"
                        >
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{src.title || src.uri}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="border-t border-slate-100 pt-5 text-xs text-slate-500">
              Select a support module on the left or choose a suggested brief to prepare a structured
              Bengali/English engineering or operational draft.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
